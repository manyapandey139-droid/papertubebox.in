import { promises as fs } from 'fs';
import path from 'path';

function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/$/, ''), token };
}

export async function readJsonStore<T>(key: string, localFilename: string): Promise<T | null> {
  // 1. Try Upstash / Vercel KV REST if configured (works across all serverless instances & devices)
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
): Promise<boolean> {
  let savedRemotely = false;

  // 1. Try Upstash / Vercel KV REST if configured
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
      if (res.ok) savedRemotely = true;
    } catch {
      // ignore
    }
  }

  // 2. Local JSON file store
  try {
    const filePath = path.join(process.cwd(), 'data', localFilename);
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, JSON.stringify(value, null, 2), 'utf-8');
    return true;
  } catch {
    return savedRemotely;
  }
}
