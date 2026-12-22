'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { ShopProduct } from '@/types';
import { INITIAL_SHOP_PRODUCTS } from '@/data/products';

interface ProductContextType {
  products: ShopProduct[];
  addProduct: (product: Omit<ShopProduct, 'id' | 'slug'>) => ShopProduct;
  updateProduct: (id: string, updates: Partial<ShopProduct>) => void;
  deleteProduct: (id: string) => void;
  resetProducts: () => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

const STORAGE_KEY = 'ptb_products_catalog_v3';

function normalizeProduct(p: Partial<ShopProduct> & Record<string, unknown>, idx: number): ShopProduct {
  const domestic = Number(p.domesticPrice ?? p.price ?? p.rate ?? 15) || 15;
  const exportVal = Number(p.exportPrice ?? p.exportRate ?? Math.round(domestic * 1.5)) || domestic;
  return {
    id: String(p.id || `prod-${Date.now()}-${idx}`),
    slug: String(p.slug || `box-${idx}`),
    name: String(p.name || 'Paper Tube Box'),
    category: String(p.category || 'Paper Tube Packaging'),
    tagline: String(p.tagline || ''),
    description: String(p.description || ''),
    image: String(p.image || '/images/spec-100g-powder-box.jpg'),
    gallery:
      Array.isArray(p.gallery) && p.gallery.length > 0
        ? p.gallery
        : [String(p.image || '/images/spec-100g-powder-box.jpg')],
    domesticPrice: domestic,
    exportPrice: exportVal,
    comparePrice: p.comparePrice !== undefined ? Number(p.comparePrice) : undefined,
    moq: Math.max(1, Number(p.moq ?? 500) || 500),
    diameter: String(p.diameter || '65 mm'),
    height: String(p.height || '120 mm'),
    wallThickness: String(p.wallThickness || '1.5 - 2.0 mm'),
    lid: String(p.lid || 'Metal (Tin) Lid & Base'),
    foodGrade: Boolean(p.foodGrade ?? true),
    inStock: p.inStock !== false,
    stockCount: p.stockCount !== undefined ? Number(p.stockCount) : undefined,
    badge: p.badge ? String(p.badge) : undefined,
    exportBreakdown: p.exportBreakdown,
  };
}

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<ShopProduct[]>(INITIAL_SHOP_PRODUCTS);

  useEffect(() => {
    try {
      localStorage.removeItem('ptb_products_catalog_v1');
      localStorage.removeItem('ptb_products_catalog_v2');
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProducts(parsed.map((item, idx) => normalizeProduct(item, idx)));
          return;
        }
      }
      // Also check server store if running locally
      fetch('/api/products', { cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data && Array.isArray(data.products) && data.products.length > 0) {
            const norm = data.products.map((item: any, idx: number) => normalizeProduct(item, idx));
            setProducts(norm);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(norm));
          } else {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SHOP_PRODUCTS));
          }
        })
        .catch(() => {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SHOP_PRODUCTS));
        });
    } catch {
      setProducts(INITIAL_SHOP_PRODUCTS);
    }
  }, []);

  const persist = (next: ShopProduct[]) => {
    setProducts(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    fetch('/api/products', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ products: next }),
    }).catch(() => {});
  };

  const addProduct = (data: Omit<ShopProduct, 'id' | 'slug'>): ShopProduct => {
    const slugBase = data.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const id = `prod-${Date.now()}`;
    const newProduct: ShopProduct = {
      ...data,
      id,
      slug: `${slugBase || 'box'}-${Date.now().toString().slice(-4)}`,
    };
    persist([newProduct, ...products]);
    return newProduct;
  };

  const updateProduct = (id: string, updates: Partial<ShopProduct>) => {
    const next = products.map((p) => (p.id === id ? { ...p, ...updates } : p));
    persist(next);
  };

  const deleteProduct = (id: string) => {
    const next = products.filter((p) => p.id !== id);
    persist(next);
  };

  const resetProducts = () => {
    persist(INITIAL_SHOP_PRODUCTS);
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        resetProducts,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error('useProducts must be used within a ProductProvider');
  return ctx;
}
