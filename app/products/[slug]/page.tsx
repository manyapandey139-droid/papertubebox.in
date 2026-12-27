import React, { Suspense } from 'react';
import ProductDetailView from '@/components/ProductDetailView';
import { PRODUCT_CATEGORIES, INITIAL_SHOP_PRODUCTS } from '@/data/products';

export function generateStaticParams() {
  const uniqueSlugs = Array.from(
    new Set([
      ...PRODUCT_CATEGORIES.map((c) => c.slug),
      ...INITIAL_SHOP_PRODUCTS.map((p) => p.slug),
    ])
  );
  return uniqueSlugs.map((slug) => ({ slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center text-sm font-bold text-slate-600">
          Loading product details...
        </div>
      }
    >
      <ProductDetailView slug={slug} />
    </Suspense>
  );
}
