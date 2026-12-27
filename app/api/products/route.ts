import { NextRequest, NextResponse } from 'next/server';
import { ShopProduct } from '@/types';
import { INITIAL_SHOP_PRODUCTS } from '@/data/products';
import { readJsonStore, writeJsonStore, writeTrackedSeedFile } from '@/lib/serverStore';

const PRODUCTS_KV_KEY = 'ptb:live-products';
const PRODUCTS_FILE = 'live-products.json';
const SEED_FILE = 'catalog-seed.json';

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

    const [{ savedDisk, savedRedis }, { savedSeedDisk, savedGitHub }] = await Promise.all([
      writeJsonStore(PRODUCTS_KV_KEY, PRODUCTS_FILE, { products, updatedAt }),
      writeTrackedSeedFile(
        SEED_FILE,
        products,
        `chore(admin): sync ${products.length} products to catalog-seed.json`
      ),
    ]);

    return NextResponse.json({
      ok: true,
      persisted: savedDisk || savedRedis || savedSeedDisk || savedGitHub,
      savedToCode: savedSeedDisk || savedGitHub,
      savedRedis,
      count: products.length,
      updatedAt,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to save products' }, { status: 500 });
  }
}
