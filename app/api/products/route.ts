import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { ShopProduct } from '@/types';
import { INITIAL_SHOP_PRODUCTS } from '@/data/products';

const PRODUCTS_DB_PATH = path.join(process.cwd(), 'data', 'live-products.json');

async function readLocalProducts(): Promise<ShopProduct[] | null> {
  try {
    const raw = await fs.readFile(PRODUCTS_DB_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : null;
  } catch {
    return null;
  }
}

async function writeLocalProducts(products: ShopProduct[]): Promise<void> {
  try {
    await fs.writeFile(PRODUCTS_DB_PATH, JSON.stringify(products, null, 2), 'utf-8');
  } catch {
    // Gracefully ignore on read-only serverless filesystems
  }
}

export async function GET() {
  const stored = await readLocalProducts();
  return NextResponse.json({
    products: stored || INITIAL_SHOP_PRODUCTS,
  });
}

export async function PUT(req: NextRequest) {
  try {
    const { products } = await req.json();
    if (!Array.isArray(products)) {
      return NextResponse.json({ error: 'products array required' }, { status: 400 });
    }
    await writeLocalProducts(products);
    return NextResponse.json({ ok: true, count: products.length });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to save products' }, { status: 500 });
  }
}
