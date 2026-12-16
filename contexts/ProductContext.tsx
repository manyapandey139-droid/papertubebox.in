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

const STORAGE_KEY = 'ptb_products_catalog_v1';

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<ShopProduct[]>(INITIAL_SHOP_PRODUCTS);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProducts(parsed);
          return;
        }
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SHOP_PRODUCTS));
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
