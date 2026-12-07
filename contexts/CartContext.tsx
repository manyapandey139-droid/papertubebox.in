'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Order } from '@/data/initialOrders';

export const MIN_ORDER_QUANTITY = 500;
export const GST_RATE = 0.18; // 18% GST

export interface CartItem {
  id: string;
  name: string;
  size: string;
  quantity: number;
  unitPrice: number;
  image: string;
  finish?: string;
  lid?: string;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (item: CartItem, openDrawer?: boolean) => void;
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
  isMoqAlertOpen: boolean;
  setIsMoqAlertOpen: (open: boolean) => void;
  moqAttemptQty: number;
  triggerMoqAlert: (attemptedQty?: number) => void;
  lastPlacedOrder: Order | null;
  setLastPlacedOrder: (order: Order | null) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isMoqAlertOpen, setIsMoqAlertOpen] = useState(false);
  const [moqAttemptQty, setMoqAttemptQty] = useState(0);
  const [lastPlacedOrder, setLastPlacedOrder] = useState<Order | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('ptb_cart');
      if (saved) setItems(JSON.parse(saved));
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

  const addToCart = (newItem: CartItem, openDrawer = true) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === newItem.id);
      if (existing) {
        return prev.map((i) =>
          i.id === newItem.id ? { ...i, quantity: i.quantity + newItem.quantity } : i
        );
      }
      return [...prev, newItem];
    });
    if (openDrawer) {
      setIsCartOpen(true);
    }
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

  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const gstAmount = Number((subtotal * GST_RATE).toFixed(2));
  const grandTotal = Number((subtotal + gstAmount).toFixed(2));
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  const triggerMoqAlert = (attemptedQty?: number) => {
    setMoqAttemptQty(typeof attemptedQty === 'number' ? attemptedQty : itemCount);
    setIsMoqAlertOpen(true);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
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
        isMoqAlertOpen,
        setIsMoqAlertOpen,
        moqAttemptQty,
        triggerMoqAlert,
        lastPlacedOrder,
        setLastPlacedOrder,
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
