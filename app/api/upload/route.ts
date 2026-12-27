import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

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

    // 1. Try Vercel Blob REST API if BLOB_READ_WRITE_TOKEN is configured (works cross-device on Vercel)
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
            });
          }
        }
      } catch {
        // fallback to disk / client
      }
    }

    // 2. Try writable local filesystem (Node/VPS/localhost)
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    try {
      await fs.mkdir(uploadDir, { recursive: true });
      await fs.writeFile(path.join(uploadDir, fileName), buffer);
      return NextResponse.json({
        ok: true,
        url: `/uploads/${fileName}`,
        isVideo: file.type.startsWith('video/'),
      });
    } catch {
      // Read-only filesystem (e.g. Vercel serverless without Blob token) — client falls back cleanly
      return NextResponse.json({ ok: false, readOnly: true });
    }
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Upload failed' },
      { status: 500 }
    );
  }
}
