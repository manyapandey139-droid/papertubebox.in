import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { ShopProduct } from '@/types';
import { INITIAL_SHOP_PRODUCTS } from '@/data/products';

const PRODUCTS_DB_PATH = path.join(process.cwd(), 'data', 'live-products.json');

interface StoredProductsPayload {
  products: ShopProduct[];
  updatedAt: number;
  hasPersisted: boolean;
}

async function readLocalProducts(): Promise<StoredProductsPayload> {
  try {
    const raw = await fs.readFile(PRODUCTS_DB_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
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
  } catch {
    // not saved yet
  }
  return { products: INITIAL_SHOP_PRODUCTS, updatedAt: 0, hasPersisted: false };
}

async function writeLocalProducts(products: ShopProduct[], updatedAt: number): Promise<void> {
  try {
    await fs.mkdir(path.dirname(PRODUCTS_DB_PATH), { recursive: true });
    await fs.writeFile(
      PRODUCTS_DB_PATH,
      JSON.stringify({ products, updatedAt }, null, 2),
      'utf-8'
    );
  } catch {
    // Gracefully ignore on read-only serverless filesystems
  }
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
    await writeLocalProducts(products, updatedAt);
    return NextResponse.json({ ok: true, count: products.length, updatedAt });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to save products' }, { status: 500 });
  }
}
