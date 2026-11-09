'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Order, INITIAL_ORDERS } from '@/data/initialOrders';

interface MonthlyIncomeSummary {
  monthKey: string; // e.g. "2026-11"
  monthLabel: string; // e.g. "November 2026"
  orderCount: number;
  totalIncome: number;
}

interface OrderContextType {
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'createdAt'>) => string;
  updateOrderStatus: (id: string, status: Order['orderStatus']) => void;
  updateBilty: (id: string, biltyNumber: string, transporterName: string) => void;
  clearAllOrders: () => void;
  totalRevenue: number;
  totalOrdersCount: number;
  totalPiecesCount: number;
  currentMonthRevenue: number;
  monthlyBreakdown: MonthlyIncomeSummary[];
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [currentMonthKey, setCurrentMonthKey] = useState('2026-11');

  useEffect(() => {
    try {
      const now = new Date();
      setCurrentMonthKey(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`);

      const saved = localStorage.getItem('shamshad_orders_live');
      if (saved) {
        setOrders(JSON.parse(saved));
      } else {
        // Clean start: no demo orders
        localStorage.removeItem('shamshad_orders'); // remove old demo orders storage
        setOrders(INITIAL_ORDERS);
        localStorage.setItem('shamshad_orders_live', JSON.stringify(INITIAL_ORDERS));
      }
    } catch {
      setOrders(INITIAL_ORDERS);
    }
  }, []);

  const saveOrders = (updated: Order[]) => {
    setOrders(updated);
    try {
      localStorage.setItem('shamshad_orders_live', JSON.stringify(updated));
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

  const clearAllOrders = () => {
    saveOrders([]);
  };

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const totalOrdersCount = orders.length;
  const totalPiecesCount = orders.reduce((sum, o) => sum + o.totalPieces, 0);

  // Calculate current month revenue using client-safe currentMonthKey
  const currentMonthRevenue = orders
    .filter((o) => (o.createdAt || '').startsWith(currentMonthKey))
    .reduce((sum, o) => sum + o.totalAmount, 0);

  // Group orders by month
  const monthMap = new Map<string, { count: number; income: number }>();
  orders.forEach((o) => {
    const dStr = o.createdAt || '';
    const key = dStr.slice(0, 7) || currentMonthKey;
    const existing = monthMap.get(key) || { count: 0, income: 0 };
    existing.count += 1;
    existing.income += o.totalAmount;
    monthMap.set(key, existing);
  });

  const MONTH_NAMES = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const monthlyBreakdown: MonthlyIncomeSummary[] = Array.from(monthMap.entries())
    .sort((a, b) => b[0].localeCompare(a[0])) // latest month first
    .map(([key, data]) => {
      const [year, month] = key.split('-');
      const monthIdx = parseInt(month, 10) - 1;
      const monthLabel = `${MONTH_NAMES[monthIdx] || month} ${year}`;
      return {
        monthKey: key,
        monthLabel,
        orderCount: data.count,
        totalIncome: data.income,
      };
    });

  return (
    <OrderContext.Provider
      value={{
        orders,
        addOrder,
        updateOrderStatus,
        updateBilty,
        clearAllOrders,
        totalRevenue,
        totalOrdersCount,
        totalPiecesCount,
        currentMonthRevenue,
        monthlyBreakdown,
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
