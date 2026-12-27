'use client';

const DB_NAME = 'ptb_store_db_v1';
const DB_VERSION = 1;
const KV_STORE = 'kv';
const MEDIA_STORE = 'media';

const objectUrlCache = new Map<string, string>();

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(KV_STORE)) {
        db.createObjectStore(KV_STORE);
      }
      if (!db.objectStoreNames.contains(MEDIA_STORE)) {
        db.createObjectStore(MEDIA_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Failed to open IndexedDB'));
  });
}

export async function idbGet<T>(key: string): Promise<T | null> {
  try {
    const db = await openDb();
    return await new Promise<T | null>((resolve) => {
      const tx = db.transaction(KV_STORE, 'readonly');
      const store = tx.objectStore(KV_STORE);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as T) ?? null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function idbSet<T>(key: string, value: T): Promise<boolean> {
  try {
    const db = await openDb();
    return await new Promise<boolean>((resolve) => {
      const tx = db.transaction(KV_STORE, 'readwrite');
      const store = tx.objectStore(KV_STORE);
      const req = store.put(value, key);
      req.onsuccess = () => resolve(true);
      req.onerror = () => resolve(false);
    });
  } catch {
    return false;
  }
}

export async function idbSaveMediaBlob(blob: Blob, isVideo: boolean): Promise<string> {
  const id = `m_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const key = isVideo ? `idb-media://${id}#video` : `idb-media://${id}`;
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(MEDIA_STORE, 'readwrite');
      tx.objectStore(MEDIA_STORE).put(blob, id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    objectUrlCache.set(key, URL.createObjectURL(blob));
    return key;
  } catch {
    // Fallback to DataURL if IndexedDB fails
    return await blobToDataUrl(blob);
  }
}

export async function idbResolveMediaUrl(src: string): Promise<string> {
  if (!src || !src.startsWith('idb-media://')) return src;
  const cached = objectUrlCache.get(src);
  if (cached) return cached;

  const cleanId = src.replace('idb-media://', '').split('#')[0];
  try {
    const db = await openDb();
    const blob = await new Promise<Blob | null>((resolve) => {
      const tx = db.transaction(MEDIA_STORE, 'readonly');
      const req = tx.objectStore(MEDIA_STORE).get(cleanId);
      req.onsuccess = () => resolve((req.result as Blob) ?? null);
      req.onerror = () => resolve(null);
    });
    if (blob) {
      const url = URL.createObjectURL(blob);
      objectUrlCache.set(src, url);
      return url;
    }
  } catch {
    // ignore
  }
  return '/images/spec-100g-powder-box.jpg';
}

export function isVideoUrl(src?: string): boolean {
  if (!src) return false;
  const lower = src.toLowerCase();
  return (
    lower.includes('#video') ||
    lower.startsWith('data:video/') ||
    /\.(mp4|webm|mov|m4v|ogg)(\?|#|$)/i.test(lower)
  );
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(blob);
  });
}

export async function compressImageFile(file: File, maxDimension = 1280, quality = 0.82): Promise<Blob> {
  if (!file.type.startsWith('image/') || file.type === 'image/svg+xml' || file.type === 'image/gif') {
    return file;
  }

  return new Promise((resolve) => {
    const img = new window.Image();
    const tempUrl = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(tempUrl);
      let { width, height } = img;
      if (width > maxDimension || height > maxDimension) {
        if (width >= height) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }
      }
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, width);
      canvas.height = Math.max(1, height);
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(file);
        return;
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(
        (blob) => {
          resolve(blob || file);
        },
        'image/jpeg',
        quality
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(tempUrl);
      resolve(file);
    };
    img.src = tempUrl;
  });
}

export async function createTinyShareThumb(file: File, maxDimension = 220, quality = 0.5): Promise<string> {
  if (!file.type.startsWith('image/')) return '';
  try {
    const thumbBlob = await compressImageFile(file, maxDimension, quality);
    if (thumbBlob.size <= 3800) {
      return await blobToDataUrl(thumbBlob);
    }
    const smaller = await compressImageFile(file, 160, 0.42);
    return smaller.size <= 4200 ? await blobToDataUrl(smaller) : '';
  } catch {
    return '';
  }
}

export async function uploadOrStoreMediaWithThumb(file: File): Promise<{
  url: string;
  shareThumb?: string;
}> {
  const isVideo = file.type.startsWith('video/');
  const processedBlob = isVideo ? file : await compressImageFile(file);
  const uploadName = isVideo
    ? file.name
    : `${file.name.replace(/\.[^.]+$/, '') || 'product'}.jpg`;

  // 1. Try server-side / CDN upload (/api/upload: Vercel Blob, GitHub Repo, or local public/uploads)
  try {
    const form = new FormData();
    form.append('file', processedBlob, uploadName);
    const res = await fetch('/api/upload', { method: 'POST', body: form });
    if (res.ok) {
      const data = await res.json();
      if (data?.ok && data?.url) {
        const finalUrl = isVideo && !isVideoUrl(data.url) ? `${data.url}#video` : String(data.url);
        return { url: finalUrl };
      }
    }
  } catch {
    // Fallback below
  }

  // 2. Fallback (read-only Vercel without Blob/GitHub):
  // Generate tiny portable share thumbnail (~2-3KB) so shared WhatsApp links ALWAYS show the real uploaded image!
  const shareThumb = isVideo ? undefined : await createTinyShareThumb(file);
  const url =
    !isVideo && processedBlob.size <= 180 * 1024
      ? await blobToDataUrl(processedBlob)
      : await idbSaveMediaBlob(processedBlob, isVideo);

  return { url, shareThumb: shareThumb || undefined };
}

export async function uploadOrStoreMedia(file: File): Promise<string> {
  const res = await uploadOrStoreMediaWithThumb(file);
  return res.url;
}
