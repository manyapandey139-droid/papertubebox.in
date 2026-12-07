import React from 'react';
import { DEFAULT_STORE_PRODUCTS } from '@/contexts/ProductContext';
import ProductDetailClient from '@/components/ProductDetailClient';

export function generateStaticParams() {
  return DEFAULT_STORE_PRODUCTS.map((p) => ({
    slug: p.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductCategoryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  return <ProductDetailClient slug={slug} />;
}
