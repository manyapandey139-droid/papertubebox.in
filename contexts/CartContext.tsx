'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export const MIN_ORDER_QUANTITY = 500;
export const GST_RATE_PERCENT = 18;

export interface CartItem {
  id: string;
  name: string;
  size: string;
  quantity: number;
  unitPrice: number;
  minMoq?: number;
  image: string;
  finish?: string;
  lid?: string;
}

interface MinOrderAlertState {
  open: boolean;
  currentPieces: number;
  message: string;
}

interface CartContextType {
  items: CartItem[];
  minOrderQty: number;
  updateMinOrderQty: (qty: number) => void;
  addToCart: (item: CartItem, openDrawer?: boolean) => void;
  buyNow: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
  gstAmount: number;
  grandTotal: number;
  itemCount: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  attemptCheckout: () => boolean;
  minOrderAlert: MinOrderAlertState;
  triggerMinOrderAlert: (pieces: number, customMsg?: string) => void;
  closeMinOrderAlert: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const SETTINGS_KEY = 'ptb_store_settings_v1';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [minOrderQty, setMinOrderQty] = useState<number>(MIN_ORDER_QUANTITY);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [minOrderAlert, setMinOrderAlert] = useState<MinOrderAlertState>({
    open: false,
    currentPieces: 0,
    message: '',
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem('ptb_cart');
      if (saved) setItems(JSON.parse(saved));

      let localUpdatedAt = 0;
      let hasLocalSetting = false;
      const savedSettings = localStorage.getItem(SETTINGS_KEY);
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings);
        if (parsed?.minOrderQuantity >= 1) {
          setMinOrderQty(Number(parsed.minOrderQuantity));
          localUpdatedAt = Number(parsed.updatedAt || 1);
          hasLocalSetting = true;
        }
      }

      fetch('/api/settings', { cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (
            data &&
            data.hasPersisted === true &&
            typeof data.minOrderQuantity === 'number' &&
            data.minOrderQuantity >= 1
          ) {
            const serverUpdatedAt = Number(data.updatedAt || 0);
            if (!hasLocalSetting || serverUpdatedAt > localUpdatedAt) {
              setMinOrderQty(data.minOrderQuantity);
              localStorage.setItem(
                SETTINGS_KEY,
                JSON.stringify({
                  minOrderQuantity: data.minOrderQuantity,
                  updatedAt: serverUpdatedAt || Date.now(),
                })
              );
            }
          }
        })
        .catch(() => {});
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('ptb_cart', JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const updateMinOrderQty = (qty: number) => {
    const cleanQty = Math.max(1, Math.round(Number(qty) || 1));
    const nowTs = Date.now();
    setMinOrderQty(cleanQty);
    try {
      localStorage.setItem(
        SETTINGS_KEY,
        JSON.stringify({ minOrderQuantity: cleanQty, updatedAt: nowTs })
      );
    } catch {
      // ignore
    }
    fetch('/api/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ minOrderQuantity: cleanQty, updatedAt: nowTs }),
    }).catch(() => {});
  };

  const triggerMinOrderAlert = (pieces: number, customMsg?: string) => {
    setMinOrderAlert({
      open: true,
      currentPieces: pieces,
      message:
        customMsg ||
        `Minimum order quantity is ${minOrderQty} pieces. Orders below ${minOrderQty} pieces cannot be placed (you currently selected ${pieces} pcs).`,
    });
  };

  const closeMinOrderAlert = () => {
    setMinOrderAlert((prev) => ({ ...prev, open: false }));
  };

  const addToCart = (newItem: CartItem, openDrawer = true) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === newItem.id);
      if (existing) {
        return prev.map((i) =>
          i.id === newItem.id
            ? {
                ...i,
                quantity: i.quantity + newItem.quantity,
                unitPrice: newItem.unitPrice,
                minMoq: newItem.minMoq ?? i.minMoq,
              }
            : i
        );
      }
      return [...prev, newItem];
    });
    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const buyNow = (newItem: CartItem) => {
    const requiredMoq = newItem.minMoq ?? minOrderQty;
    if (newItem.quantity < requiredMoq) {
      triggerMinOrderAlert(
        newItem.quantity,
        `Minimum order quantity for "${newItem.name}" is ${requiredMoq} pieces. Orders below ${requiredMoq} pieces cannot be placed.`
      );
      return;
    }
    setItems((prev) => {
      const existing = prev.find((i) => i.id === newItem.id);
      if (existing) {
        return prev.map((i) =>
          i.id === newItem.id
            ? {
                ...i,
                quantity: Math.max(requiredMoq, newItem.quantity),
                unitPrice: newItem.unitPrice,
                minMoq: newItem.minMoq ?? i.minMoq,
              }
            : i
        );
      }
      return [...prev, newItem];
    });
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const removeFromCart = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity: qty } : i)));
  };

  const clearCart = () => setItems([]);

  const subtotal = Math.round(items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0));
  const gstAmount = Math.round(subtotal * (GST_RATE_PERCENT / 100));
  const grandTotal = subtotal + gstAmount;
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  const attemptCheckout = (): boolean => {
    const invalidItem = items.find((it) => it.quantity < (it.minMoq ?? minOrderQty));
    if (invalidItem) {
      const requiredMoq = invalidItem.minMoq ?? minOrderQty;
      triggerMinOrderAlert(
        invalidItem.quantity,
        `Minimum order quantity for "${invalidItem.name}" is ${requiredMoq} pieces. Please increase its quantity to at least ${requiredMoq} pcs to checkout.`
      );
      return false;
    }
    if (items.every((it) => it.minMoq === undefined) && itemCount < minOrderQty) {
      triggerMinOrderAlert(itemCount);
      return false;
    }
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
    return true;
  };

  return (
    <CartContext.Provider
      value={{
        items,
        minOrderQty,
        updateMinOrderQty,
        addToCart,
        buyNow,
        removeFromCart,
        updateQuantity,
        clearCart,
        subtotal,
        gstAmount,
        grandTotal,
        itemCount,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        attemptCheckout,
        minOrderAlert,
        triggerMinOrderAlert,
        closeMinOrderAlert,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}
