import { promises as fs } from 'fs';
import path from 'path';

function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/$/, ''), token };
}

export function getGitHubConfig() {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO; // format: owner/repo-name
  const branch = process.env.GITHUB_BRANCH || 'main';
  if (!token || !repo || !repo.includes('/')) return null;
  return { token, repo: repo.trim(), branch };
}

export async function syncFileToGitHub(
  repoFilePath: string,
  base64Content: string,
  commitMessage: string
): Promise<boolean> {
  const gh = getGitHubConfig();
  if (!gh) return false;

  const cleanPath = repoFilePath.replace(/^\/+/, '');
  const apiUrl = `https://api.github.com/repos/${gh.repo}/contents/${cleanPath}`;
  const headers = {
    Authorization: `Bearer ${gh.token}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json',
    'User-Agent': 'papertubeboxes-admin-sync',
  };

  try {
    // Check existing file SHA if updating
    let sha: string | undefined;
    const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(gh.branch)}`, {
      headers,
      cache: 'no-store',
    });
    if (getRes.ok) {
      const existing = await getRes.json();
      sha = existing?.sha;
    }

    const putRes = await fetch(apiUrl, {
      method: 'PUT',
      headers,
      body: JSON.stringify({
        message: commitMessage,
        content: base64Content,
        branch: gh.branch,
        ...(sha ? { sha } : {}),
      }),
    });

    return putRes.ok;
  } catch {
    return false;
  }
}

export async function readJsonStore<T>(key: string, localFilename: string): Promise<T | null> {
  // 1. Try Upstash / Vercel KV REST if configured
  const redis = getRedisConfig();
  if (redis) {
    try {
      const res = await fetch(`${redis.url}/get/${encodeURIComponent(key)}`, {
        headers: { Authorization: `Bearer ${redis.token}` },
        cache: 'no-store',
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.result) {
          return typeof data.result === 'string'
            ? (JSON.parse(data.result) as T)
            : (data.result as T);
        }
      }
    } catch {
      // fallback to local file
    }
  }

  // 2. Local JSON file store
  try {
    const filePath = path.join(process.cwd(), 'data', localFilename);
    const raw = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function writeJsonStore<T>(
  key: string,
  localFilename: string,
  value: T
): Promise<{ savedDisk: boolean; savedRedis: boolean }> {
  let savedRedis = false;
  let savedDisk = false;

  const redis = getRedisConfig();
  if (redis) {
    try {
      const res = await fetch(`${redis.url}/set/${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${redis.token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(JSON.stringify(value)),
      });
      if (res.ok) savedRedis = true;
    } catch {
      // ignore
    }
  }

  try {
    const filePath = path.join(process.cwd(), 'data', localFilename);
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, JSON.stringify(value, null, 2), 'utf-8');
    savedDisk = true;
  } catch {
    // ignore on read-only serverless filesystems
  }

  return { savedDisk, savedRedis };
}

export async function writeTrackedSeedFile<T>(
  seedFilename: string,
  value: T,
  commitMessage: string
): Promise<{ savedSeedDisk: boolean; savedGitHub: boolean }> {
  const jsonText = JSON.stringify(value, null, 2) + '\n';
  let savedSeedDisk = false;
  let savedGitHub = false;

  // Write to tracked data/<seedFilename> on local workspace
  try {
    const seedPath = path.join(process.cwd(), 'data', seedFilename);
    await fs.mkdir(path.dirname(seedPath), { recursive: true });
    await fs.writeFile(seedPath, jsonText, 'utf-8');
    savedSeedDisk = true;
  } catch {
    // read-only serverless host (e.g. Vercel)
  }

  // Also commit directly to GitHub repo if GITHUB_TOKEN + GITHUB_REPO are configured
  if (getGitHubConfig()) {
    const b64 = Buffer.from(jsonText, 'utf-8').toString('base64');
    savedGitHub = await syncFileToGitHub(`data/${seedFilename}`, b64, commitMessage);
  }

  return { savedSeedDisk, savedGitHub };
}

export function getSyncCapabilities() {
  const isVercel = Boolean(process.env.VERCEL);
  const hasRedis = Boolean(getRedisConfig());
  const hasBlob = Boolean(process.env.BLOB_READ_WRITE_TOKEN);
  const hasGitHub = Boolean(getGitHubConfig());
  return {
    environment: isVercel ? 'vercel' : 'local',
    hasRedis,
    hasBlob,
    hasGitHub,
    canWriteLocalCode: !isVercel,
  };
}
