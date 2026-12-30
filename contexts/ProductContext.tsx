'use client';

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { ShopProduct } from '@/types';
import { INITIAL_SHOP_PRODUCTS } from '@/data/products';
import settingsSeed from '@/data/settings-seed.json';
import { idbGet, idbSet } from '@/lib/clientDb';

interface ProductContextType {
  products: ShopProduct[];
  categories: string[];
  isHydrated: boolean;
  hasPersistedCatalog: boolean;
  addCategory: (name: string) => void;
  addProduct: (product: Omit<ShopProduct, 'id' | 'slug'>) => ShopProduct;
  updateProduct: (id: string, updates: Partial<ShopProduct>) => void;
  batchUpdateMoqs: (moqMap: Record<string, number>) => void;
  getBoxMoq: (idOrSlug: string, fallback?: number) => number;
  deleteProduct: (id: string) => void;
  resetProducts: () => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

const STORAGE_KEY = 'ptb_products_catalog_v3';
const CATEGORIES_KEY = 'ptb_admin_categories_v1';

function normalizeProduct(p: Partial<ShopProduct> & Record<string, unknown>, idx: number): ShopProduct {
  const domestic = Number(p.domesticPrice ?? p.price ?? p.rate ?? 15) || 15;
  const exportVal = Number(p.exportPrice ?? p.exportRate ?? Math.round(domestic * 1.5)) || domestic;
  const galleryArr =
    Array.isArray(p.gallery) && p.gallery.length > 0
      ? p.gallery.map((g) => String(g)).filter(Boolean).slice(0, 10)
      : [String(p.image || '/images/spec-100g-powder-box.jpg')];

  return {
    id: String(p.id || `prod-${Date.now()}-${idx}`),
    slug: String(p.slug || `box-${idx}`),
    name: String(p.name || 'Paper Tube Box'),
    category: String(p.category || 'Paper Tube Packaging'),
    tagline: String(p.tagline || ''),
    description: String(p.description || ''),
    image: String(p.image || galleryArr[0] || '/images/spec-100g-powder-box.jpg'),
    shareThumb: typeof p.shareThumb === 'string' && p.shareThumb ? p.shareThumb : undefined,
    gallery: galleryArr,
    domesticPrice: domestic,
    withBrandingDomesticPrice:
      p.withBrandingDomesticPrice !== undefined ? Number(p.withBrandingDomesticPrice) : undefined,
    exportPrice: exportVal,
    withBrandingExportPrice:
      p.withBrandingExportPrice !== undefined ? Number(p.withBrandingExportPrice) : undefined,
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

function mergeCategoryLists(productsList: ShopProduct[], extraCats: string[]): string[] {
  return Array.from(
    new Set(
      [
        ...productsList.map((p) => p.category.trim()),
        ...extraCats.map((c) => c.trim()),
      ].filter(Boolean)
    )
  ).sort((a, b) => a.localeCompare(b));
}

const SEED_CATEGORIES: string[] = Array.isArray((settingsSeed as any)?.categories)
  ? ((settingsSeed as any).categories as unknown[]).filter(
      (c): c is string => typeof c === 'string' && c.trim().length > 0
    )
  : [];

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<ShopProduct[]>(INITIAL_SHOP_PRODUCTS);
  const [customCategories, setCustomCategories] = useState<string[]>(SEED_CATEGORIES);
  const [isHydrated, setIsHydrated] = useState(false);
  const [hasPersistedCatalog, setHasPersistedCatalog] = useState(false);

  const productsRef = useRef<ShopProduct[]>(INITIAL_SHOP_PRODUCTS);
  const customCategoriesRef = useRef<string[]>(SEED_CATEGORIES);
  const productsUpdatedAtRef = useRef<number>(0);
  const categoriesUpdatedAtRef = useRef<number>(0);

  useEffect(() => {
    let active = true;

    const hydrate = async () => {
      try {
        localStorage.removeItem('ptb_products_catalog_v1');
        localStorage.removeItem('ptb_products_catalog_v2');
      } catch {
        // ignore
      }

      // 1. Hydrate Products from IndexedDB + localStorage (pick newest timestamp)
      let bestProducts: ShopProduct[] | null = null;
      let bestProdTs = 0;

      try {
        const idbData = await idbGet<{ products?: ShopProduct[]; updatedAt?: number }>(STORAGE_KEY);
        if (idbData && Array.isArray(idbData.products) && idbData.products.length > 0) {
          const ts = Number(idbData.updatedAt || 1);
          if (ts >= bestProdTs) {
            bestProducts = idbData.products.map((item, idx) => normalizeProduct(item as any, idx));
            bestProdTs = ts;
          }
        }
      } catch {
        // ignore
      }

      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            if (1 > bestProdTs) {
              bestProducts = parsed.map((item, idx) => normalizeProduct(item, idx));
              bestProdTs = 1;
            }
          } else if (parsed && Array.isArray(parsed.products) && parsed.products.length > 0) {
            const ts = Number(parsed.updatedAt || 1);
            if (ts > bestProdTs) {
              bestProducts = parsed.products.map((item: any, idx: number) => normalizeProduct(item, idx));
              bestProdTs = ts;
            }
          }
        }
      } catch {
        // ignore
      }

      if (bestProducts && bestProdTs > productsUpdatedAtRef.current && active) {
        // Auto-inject any brand-new products added in catalog-seed.json that weren't in user's old cache yet,
        // and apply one-time seed MOQ / price / gallery migration when SEED_SYNC_REV changes.
        const SEED_SYNC_REV = '2026-12-31-all-25-rupee';
        let currentSeedRev = '';
        let knownSeedIds: string[] = [];
        try {
          currentSeedRev = localStorage.getItem('ptb_seed_sync_rev') || '';
          const rawKnown = localStorage.getItem('ptb_known_seed_ids_v1');
          if (rawKnown) knownSeedIds = JSON.parse(rawKnown);
        } catch {
          // ignore
        }

        let workingList = bestProducts;
        if (currentSeedRev !== SEED_SYNC_REV) {
          const seedMap = new Map(INITIAL_SHOP_PRODUCTS.map((s) => [s.id, s]));
          workingList = bestProducts.map((existing) => {
            const seed = seedMap.get(existing.id);
            if (!seed) return existing;
            return {
              ...existing,
              moq: seed.moq,
              domesticPrice: seed.domesticPrice,
              withBrandingDomesticPrice: seed.withBrandingDomesticPrice,
              withBrandingExportPrice: seed.withBrandingExportPrice,
              comparePrice: seed.comparePrice,
              gallery: seed.gallery,
              image: seed.image,
              badge: seed.badge,
            };
          });
        }

        const newSeedEntries = INITIAL_SHOP_PRODUCTS.filter(
          (seedItem) =>
            !workingList.some((existing) => existing.id === seedItem.id) &&
            !knownSeedIds.includes(seedItem.id)
        );
        const mergedWithNewSeeds =
          newSeedEntries.length > 0 ? [...newSeedEntries, ...workingList] : workingList;

        const effectiveTs =
          currentSeedRev !== SEED_SYNC_REV ? Math.max(bestProdTs, Date.now()) : bestProdTs;

        try {
          localStorage.setItem('ptb_seed_sync_rev', SEED_SYNC_REV);
          localStorage.setItem(
            'ptb_known_seed_ids_v1',
            JSON.stringify(INITIAL_SHOP_PRODUCTS.map((s) => s.id))
          );
          if (currentSeedRev !== SEED_SYNC_REV || newSeedEntries.length > 0) {
            idbSet(STORAGE_KEY, { products: mergedWithNewSeeds, updatedAt: effectiveTs });
            localStorage.setItem(
              STORAGE_KEY,
              JSON.stringify({ products: mergedWithNewSeeds, updatedAt: effectiveTs })
            );
            fetch('/api/products', {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ products: mergedWithNewSeeds, updatedAt: effectiveTs }),
            }).catch(() => {});
          }
        } catch {
          // ignore
        }

        productsUpdatedAtRef.current = effectiveTs;
        productsRef.current = mergedWithNewSeeds;
        setProducts(mergedWithNewSeeds);
        setHasPersistedCatalog(true);
      } else {
        try {
          localStorage.setItem('ptb_seed_sync_rev', '2026-12-31-all-25-rupee');
          localStorage.setItem(
            'ptb_known_seed_ids_v1',
            JSON.stringify(INITIAL_SHOP_PRODUCTS.map((s) => s.id))
          );
        } catch {
          // ignore
        }
      }

      // 2. Hydrate Categories from IndexedDB + localStorage
      let bestCats: string[] = [];
      let bestCatsTs = 0;

      try {
        const idbCats = await idbGet<{ categories?: string[]; updatedAt?: number }>(CATEGORIES_KEY);
        if (idbCats && Array.isArray(idbCats.categories)) {
          const ts = Number(idbCats.updatedAt || 1);
          if (ts >= bestCatsTs) {
            bestCats = idbCats.categories.filter((c) => typeof c === 'string' && c.trim());
            bestCatsTs = ts;
          }
        }
      } catch {
        // ignore
      }

      try {
        const lsCats = localStorage.getItem(CATEGORIES_KEY);
        if (lsCats) {
          const parsed = JSON.parse(lsCats);
          if (Array.isArray(parsed)) {
            if (1 > bestCatsTs) {
              bestCats = parsed.filter((c) => typeof c === 'string' && c.trim());
              bestCatsTs = 1;
            }
          } else if (parsed && Array.isArray(parsed.categories)) {
            const ts = Number(parsed.updatedAt || 1);
            if (ts > bestCatsTs) {
              bestCats = parsed.categories.filter((c: unknown) => typeof c === 'string' && String(c).trim());
              bestCatsTs = ts;
            }
          }
        }
      } catch {
        // ignore
      }

      if (bestCats.length > 0 && bestCatsTs > categoriesUpdatedAtRef.current && active) {
        categoriesUpdatedAtRef.current = bestCatsTs;
        customCategoriesRef.current = bestCats;
        setCustomCategories(bestCats);
      }

      // 3. Reconcile with server API ONLY if server has newer persisted timestamp
      try {
        const [prodRes, settingsRes] = await Promise.all([
          fetch('/api/products', { cache: 'no-store' }),
          fetch('/api/settings', { cache: 'no-store' }),
        ]);

        if (prodRes.ok && active) {
          const data = await prodRes.json();
          if (data?.hasPersisted === true && Array.isArray(data.products) && data.products.length > 0) {
            const serverTs = Number(data.updatedAt || 0);
            if (serverTs > productsUpdatedAtRef.current) {
              const norm = data.products.map((item: any, idx: number) => normalizeProduct(item, idx));
              productsUpdatedAtRef.current = serverTs;
              productsRef.current = norm;
              setProducts(norm);
              setHasPersistedCatalog(true);
              idbSet(STORAGE_KEY, { products: norm, updatedAt: serverTs });
              try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify({ products: norm, updatedAt: serverTs }));
              } catch {
                // ignore if media exceeds 5MB localStorage quota; IndexedDB already has full copy
              }
            }
          }
        }

        if (settingsRes.ok && active) {
          const sData = await settingsRes.json();
          if (sData?.hasPersisted === true && Array.isArray(sData.categories)) {
            const serverCatTs = Number(sData.categoriesUpdatedAt || 0);
            if (serverCatTs > categoriesUpdatedAtRef.current && sData.categories.length > 0) {
              const cleanCats = sData.categories.filter((c: unknown) => typeof c === 'string' && c.trim());
              categoriesUpdatedAtRef.current = serverCatTs;
              customCategoriesRef.current = cleanCats;
              setCustomCategories(cleanCats);
              idbSet(CATEGORIES_KEY, { categories: cleanCats, updatedAt: serverCatTs });
              try {
                localStorage.setItem(
                  CATEGORIES_KEY,
                  JSON.stringify({ categories: cleanCats, updatedAt: serverCatTs })
                );
              } catch {
                // ignore
              }
            }
          }
        }
      } catch {
        // ignore offline/network errors
      } finally {
        if (active) setIsHydrated(true);
      }
    };

    hydrate();
    return () => {
      active = false;
    };
  }, []);

  const persistCategories = (nextCats: string[]) => {
    const clean = Array.from(new Set(nextCats.map((c) => c.trim()).filter(Boolean)));
    const nowTs = Date.now();
    categoriesUpdatedAtRef.current = nowTs;
    customCategoriesRef.current = clean;
    setCustomCategories(clean);

    const payload = { categories: clean, updatedAt: nowTs };
    idbSet(CATEGORIES_KEY, payload);
    try {
      localStorage.setItem(CATEGORIES_KEY, JSON.stringify(payload));
    } catch {
      // ignore
    }

    fetch('/api/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ categories: clean, categoriesUpdatedAt: nowTs }),
      keepalive: true,
    }).catch(() => {});
  };

  const addCategory = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    if (customCategoriesRef.current.includes(trimmed)) return;
    persistCategories([...customCategoriesRef.current, trimmed]);
  };

  const persist = (next: ShopProduct[]) => {
    const nowTs = Date.now();
    productsUpdatedAtRef.current = nowTs;
    productsRef.current = next;
    setProducts(next);
    setHasPersistedCatalog(true);

    const payload = { products: next, updatedAt: nowTs };
    // Always store full catalog (including up to 10 media per product) in IndexedDB
    idbSet(STORAGE_KEY, payload);

    const bodyStr = JSON.stringify(payload);
    try {
      localStorage.setItem(STORAGE_KEY, bodyStr);
    } catch {
      // If oversized inline media hits 5MB localStorage limit, still save stripped metadata marker with updatedAt
      try {
        const lightweight = next.map((p) => ({
          ...p,
          image: p.image.startsWith('data:') ? '/images/spec-100g-powder-box.jpg' : p.image,
          gallery: p.gallery.filter((g) => !g.startsWith('data:')),
        }));
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ products: lightweight, updatedAt: nowTs }));
      } catch {
        // ignore
      }
    }

    fetch('/api/products', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: bodyStr,
      keepalive: bodyStr.length < 60000,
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
    if (data.category?.trim()) {
      addCategory(data.category);
    }
    persist([newProduct, ...productsRef.current]);
    return newProduct;
  };

  const updateProduct = (id: string, updates: Partial<ShopProduct>) => {
    if (updates.category?.trim()) {
      addCategory(updates.category);
    }
    const next = productsRef.current.map((p) => (p.id === id ? { ...p, ...updates } : p));
    persist(next);
  };

  const batchUpdateMoqs = (moqMap: Record<string, number>) => {
    const next = productsRef.current.map((p) =>
      moqMap[p.id] !== undefined
        ? { ...p, moq: Math.max(1, Math.round(Number(moqMap[p.id]) || 1)) }
        : p
    );
    persist(next);
  };

  const ALIAS_MAP: Record<string, string> = {
    'spec-100g-powder': 'prod-100g-powder',
    '100 Gram': 'prod-100g-powder',
    'spec-250g-powder': 'prod-250g-powder',
    '250 Gram': 'prod-250g-powder',
    'spec-500g-powder-dryfruit': 'prod-500g-dryfruit',
    '500 Gram': 'prod-500g-dryfruit',
    'dry-fruit-boxes': 'prod-500g-dryfruit',
    'spec-1kg-powder-dryfruit': 'prod-1kg-dryfruit',
    '1,000 Gram (1 Kg)': 'prod-1kg-dryfruit',
    'spec-dhoop-65mm': 'prod-dhoop-65mm',
    'dhoopbatti-boxes': 'prod-dhoop-65mm',
    'spec-dhoop-87mm': 'prod-dhoop-87mm',
    'eoe-canisters': 'prod-eoe-pp-canister',
    'eoe-pp-flagship': 'prod-eoe-pp-canister',
    'spec-silver-lid-tube': 'prod-silver-lid-4inch',
  };

  const getBoxMoq = (idOrSlug: string, fallback = 500): number => {
    const mappedId = ALIAS_MAP[idOrSlug] || idOrSlug;
    const found = productsRef.current.find(
      (p) =>
        p.id === mappedId ||
        p.slug === mappedId ||
        p.id === idOrSlug ||
        p.slug === idOrSlug
    );
    return found ? Math.max(1, Number(found.moq) || fallback) : fallback;
  };

  const deleteProduct = (id: string) => {
    const next = productsRef.current.filter((p) => p.id !== id);
    persist(next);
  };

  const resetProducts = () => {
    persist(INITIAL_SHOP_PRODUCTS);
  };

  const categories = mergeCategoryLists(products, customCategories);

  return (
    <ProductContext.Provider
      value={{
        products,
        categories,
        isHydrated,
        hasPersistedCatalog,
        addCategory,
        addProduct,
        updateProduct,
        batchUpdateMoqs,
        getBoxMoq,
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
