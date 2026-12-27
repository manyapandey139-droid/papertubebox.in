import { NextRequest, NextResponse } from 'next/server';
import { ShopProduct } from '@/types';
import { INITIAL_SHOP_PRODUCTS } from '@/data/products';
import { readJsonStore, writeJsonStore } from '@/lib/serverStore';

const PRODUCTS_KV_KEY = 'ptb:live-products';
const PRODUCTS_FILE = 'live-products.json';

interface StoredProductsPayload {
  products: ShopProduct[];
  updatedAt: number;
  hasPersisted: boolean;
}

async function readLocalProducts(): Promise<StoredProductsPayload> {
  const parsed = await readJsonStore<any>(PRODUCTS_KV_KEY, PRODUCTS_FILE);
  if (Array.isArray(parsed) && parsed.length > 0) {
    return { products: parsed, updatedAt: 1, hasPersisted: true };
  }
  if (parsed && Array.isArray(parsed.products) && parsed.products.length > 0) {
    return {
      products: parsed.products,
      updatedAt: Number(parsed.updatedAt || 1),
      hasPersisted: true,
    };
  }
  return { products: INITIAL_SHOP_PRODUCTS, updatedAt: 0, hasPersisted: false };
}

async function writeLocalProducts(products: ShopProduct[], updatedAt: number): Promise<boolean> {
  return await writeJsonStore(PRODUCTS_KV_KEY, PRODUCTS_FILE, { products, updatedAt });
}

export async function GET() {
  const stored = await readLocalProducts();
  return NextResponse.json(stored);
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const products = body?.products;
    if (!Array.isArray(products)) {
      return NextResponse.json({ error: 'products array required' }, { status: 400 });
    }
    const updatedAt = Number(body?.updatedAt || Date.now());
    const persisted = await writeLocalProducts(products, updatedAt);
    return NextResponse.json({ ok: true, persisted, count: products.length, updatedAt });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to save products' }, { status: 500 });
  }
}
