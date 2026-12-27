import { ShopProduct } from '@/types';

const FALLBACK_IMAGE = '/images/spec-100g-powder-box.jpg';

function isPortableImageUrl(src?: string): boolean {
  if (!src) return false;
  if (src.startsWith('/images/') || src.startsWith('/uploads/')) return true;
  if (/^https?:\/\//i.test(src)) return true;
  return src.startsWith('data:image/') && src.length <= 4800;
}

function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(encoded: string): string {
  const padLen = (4 - (encoded.length % 4)) % 4;
  const base64 = encoded.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat(padLen);
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeProductShareParam(product: ShopProduct): string {
  const portableImage = isPortableImageUrl(product.image)
    ? product.image
    : isPortableImageUrl(product.shareThumb)
    ? String(product.shareThumb)
    : FALLBACK_IMAGE;

  const portableGallery = (product.gallery || [])
    .filter((g) => isPortableImageUrl(g))
    .slice(0, 5);

  const compact = {
    i: product.id,
    s: product.slug,
    n: product.name,
    c: product.category,
    t: product.tagline,
    d: (product.description || '').slice(0, 240),
    img: portableImage,
    g: portableGallery.length > 0 ? portableGallery : [portableImage],
    dp: product.domesticPrice,
    wdp: product.withBrandingDomesticPrice,
    ep: product.exportPrice,
    wep: product.withBrandingExportPrice,
    cp: product.comparePrice,
    m: product.moq,
    dia: product.diameter,
    h: product.height,
    wt: product.wallThickness,
    l: product.lid,
    fg: product.foodGrade ? 1 : 0,
    st: product.inStock !== false ? 1 : 0,
    b: product.badge || '',
  };

  try {
    return toBase64Url(JSON.stringify(compact));
  } catch {
    return '';
  }
}

export function decodeProductShareParam(encoded: string | null): ShopProduct | null {
  if (!encoded) return null;
  try {
    const raw = fromBase64Url(encoded);
    const p = JSON.parse(raw);
    if (!p || typeof p !== 'object' || !p.n) return null;

    const img = typeof p.img === 'string' && p.img ? p.img : FALLBACK_IMAGE;
    const gallery = Array.isArray(p.g) && p.g.length > 0 ? p.g.map(String) : [img];

    return {
      id: String(p.i || `shared-${Date.now()}`),
      slug: String(p.s || 'shared-box'),
      name: String(p.n),
      category: String(p.c || 'Paper Tube Packaging'),
      tagline: String(p.t || ''),
      description: String(p.d || ''),
      image: img,
      gallery,
      domesticPrice: Number(p.dp) || 15,
      withBrandingDomesticPrice: p.wdp !== undefined ? Number(p.wdp) : undefined,
      exportPrice: Number(p.ep) || 25,
      withBrandingExportPrice: p.wep !== undefined ? Number(p.wep) : undefined,
      comparePrice: p.cp !== undefined ? Number(p.cp) : undefined,
      moq: Math.max(1, Number(p.m) || 500),
      diameter: String(p.dia || '65 mm'),
      height: String(p.h || '120 mm'),
      wallThickness: String(p.wt || '1.5 - 2.0 mm'),
      lid: String(p.l || 'Metal (Tin) Lid & Base'),
      foodGrade: p.fg !== 0,
      inStock: p.st !== 0,
      badge: p.b ? String(p.b) : undefined,
    };
  } catch {
    return null;
  }
}
