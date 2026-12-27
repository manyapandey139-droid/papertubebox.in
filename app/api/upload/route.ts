import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { getGitHubConfig, syncFileToGitHub } from '@/lib/serverStore';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file');
    if (!file || !(file instanceof File)) {
      return NextResponse.json({ ok: false, error: 'No file provided' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const extMatch = file.name.match(/\.[a-zA-Z0-9]+$/);
    const ext = extMatch ? extMatch[0].toLowerCase() : file.type.startsWith('video/') ? '.mp4' : '.jpg';
    const baseName = file.name
      .replace(/\.[^.]+$/, '')
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')
      .slice(0, 40);

    const fileName = `ptb-${baseName || 'media'}-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 6)}${ext}`;

    // 1. Vercel Blob CDN if BLOB_READ_WRITE_TOKEN is configured
    const blobToken = process.env.BLOB_READ_WRITE_TOKEN;
    if (blobToken) {
      try {
        const blobRes = await fetch(
          `https://blob.vercel-storage.com/products/${encodeURIComponent(fileName)}`,
          {
            method: 'PUT',
            headers: {
              Authorization: `Bearer ${blobToken}`,
              'x-api-version': '7',
              'x-content-type': file.type || 'application/octet-stream',
            },
            body: buffer,
          }
        );
        if (blobRes.ok) {
          const blobData = await blobRes.json();
          if (blobData?.url) {
            return NextResponse.json({
              ok: true,
              url: String(blobData.url),
              isVideo: file.type.startsWith('video/'),
              storage: 'vercel-blob',
            });
          }
        }
      } catch {
        // fallback below
      }
    }

    // 2. Local filesystem (writes directly into repo public/uploads/ for git + immediate local serving)
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    let savedToDisk = false;
    try {
      await fs.mkdir(uploadDir, { recursive: true });
      await fs.writeFile(path.join(uploadDir, fileName), buffer);
      savedToDisk = true;
    } catch {
      savedToDisk = false;
    }

    // 3. GitHub Repo Sync if GITHUB_TOKEN + GITHUB_REPO are set (auto-adds media into code repo!)
    const gh = getGitHubConfig();
    if (gh) {
      const committed = await syncFileToGitHub(
        `public/uploads/${fileName}`,
        buffer.toString('base64'),
        `chore(media): upload product media ${fileName}`
      );
      if (committed) {
        const cdnUrl = `https://cdn.jsdelivr.net/gh/${gh.repo}@${gh.branch}/public/uploads/${fileName}`;
        return NextResponse.json({
          ok: true,
          url: savedToDisk ? `/uploads/${fileName}` : cdnUrl,
          isVideo: file.type.startsWith('video/'),
          storage: 'github',
        });
      }
    }

    if (savedToDisk) {
      return NextResponse.json({
        ok: true,
        url: `/uploads/${fileName}`,
        isVideo: file.type.startsWith('video/'),
        storage: 'local-code',
      });
    }

    // Read-only serverless without Blob/GitHub token — client falls back cleanly with portable thumbnail
    return NextResponse.json({ ok: false, readOnly: true });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Upload failed' },
      { status: 500 }
    );
  }
}
