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

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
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

  const triggerMinOrderAlert = (pieces: number, customMsg?: string) => {
    setMinOrderAlert({
      open: true,
      currentPieces: pieces,
      message:
        customMsg ||
        `Minimum order quantity is ${MIN_ORDER_QUANTITY} pieces. Orders below ${MIN_ORDER_QUANTITY} pieces cannot be placed (you currently selected ${pieces} pcs).`,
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
            ? { ...i, quantity: i.quantity + newItem.quantity, unitPrice: newItem.unitPrice }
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
    if (newItem.quantity < MIN_ORDER_QUANTITY) {
      triggerMinOrderAlert(newItem.quantity);
      return;
    }
    setItems((prev) => {
      const existing = prev.find((i) => i.id === newItem.id);
      if (existing) {
        return prev.map((i) =>
          i.id === newItem.id
            ? { ...i, quantity: Math.max(MIN_ORDER_QUANTITY, newItem.quantity), unitPrice: newItem.unitPrice }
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
    if (itemCount < MIN_ORDER_QUANTITY) {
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
