'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Order, INITIAL_ORDERS } from '@/data/initialOrders';

interface OrderContextType {
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'createdAt'>) => string;
  updateOrderStatus: (id: string, status: Order['orderStatus']) => void;
  updateBilty: (id: string, biltyNumber: string, transporterName: string) => void;
  totalRevenue: number;
  totalOrdersCount: number;
  totalPiecesCount: number;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('shamshad_orders');
      if (saved) {
        setOrders(JSON.parse(saved));
      } else {
        setOrders(INITIAL_ORDERS);
        localStorage.setItem('shamshad_orders', JSON.stringify(INITIAL_ORDERS));
      }
    } catch {
      setOrders(INITIAL_ORDERS);
    }
  }, []);

  const saveOrders = (updated: Order[]) => {
    setOrders(updated);
    try {
      localStorage.setItem('shamshad_orders', JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const addOrder = (orderData: Omit<Order, 'id' | 'createdAt'>): string => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newId = `STE-${randomNum}`;
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newOrder: Order = {
      ...orderData,
      id: newId,
      createdAt: formattedDate,
    };

    const updated = [newOrder, ...orders];
    saveOrders(updated);
    return newId;
  };

  const updateOrderStatus = (id: string, status: Order['orderStatus']) => {
    const updated = orders.map((o) => (o.id === id ? { ...o, orderStatus: status } : o));
    saveOrders(updated);
  };

  const updateBilty = (id: string, biltyNumber: string, transporterName: string) => {
    const updated = orders.map((o) =>
      o.id === id
        ? {
            ...o,
            biltyNumber,
            transporterName,
            orderStatus: (biltyNumber ? 'Dispatched (Bilty)' : o.orderStatus) as Order['orderStatus'],
          }
        : o
    );
    saveOrders(updated);
  };

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const totalOrdersCount = orders.length;
  const totalPiecesCount = orders.reduce((sum, o) => sum + o.totalPieces, 0);

  return (
    <OrderContext.Provider
      value={{
        orders,
        addOrder,
        updateOrderStatus,
        updateBilty,
        totalRevenue,
        totalOrdersCount,
        totalPiecesCount,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (!context) throw new Error('useOrders must be used within an OrderProvider');
  return context;
}
