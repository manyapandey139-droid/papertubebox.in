'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Order, INITIAL_ORDERS } from '@/data/initialOrders';

interface MonthlyIncomeSummary {
  monthKey: string;
  monthLabel: string;
  orderCount: number;
  totalIncome: number;
}

interface OrderContextType {
  orders: Order[];
  isSyncing: boolean;
  includeAllRazorpay: boolean;
  setIncludeAllRazorpay: (val: boolean) => void;
  refreshOrders: (includeAll?: boolean) => Promise<void>;
  addOrder: (order: Omit<Order, 'id' | 'createdAt'> & { id?: string }) => Order;
  updateOrderStatus: (id: string, status: Order['orderStatus']) => void;
  updateBilty: (
    id: string,
    biltyNumber: string,
    transporterName: string,
    extra?: {
      shippingPartner?: string;
      trackingUrl?: string;
      dispatchAttachment?: string;
      dispatchAttachmentName?: string;
    }
  ) => void;
  clearAllOrders: () => void;
  totalRevenue: number;
  totalOrdersCount: number;
  totalPiecesCount: number;
  currentMonthRevenue: number;
  monthlyBreakdown: MonthlyIncomeSummary[];
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

function mergeUniqueOrders(primary: Order[], secondary: Order[]): Order[] {
  const result = [...primary];
  for (const item of secondary) {
    const exists = result.some(
      (existing) =>
        existing.id === item.id ||
        (item.razorpayPaymentId && existing.razorpayPaymentId === item.razorpayPaymentId)
    );
    if (!exists) {
      result.push(item);
    }
  }
  return result.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
}

function readLegacyLocalOrders(): Order[] {
  const keys = ['ptb_orders_live', 'shamshad_orders_live', 'shamshad_orders'];
  let combined: Order[] = [];
  for (const k of keys) {
    try {
      const raw = localStorage.getItem(k);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          combined = mergeUniqueOrders(combined, parsed);
        }
      }
    } catch {
      // ignore
    }
  }
  return combined;
}

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [currentMonthKey, setCurrentMonthKey] = useState('2026-12');
  const [isSyncing, setIsSyncing] = useState(false);
  const [includeAllRazorpay, setIncludeAllRazorpay] = useState(false);

  const saveLocalOrders = (updated: Order[]) => {
    setOrders(updated);
    try {
      localStorage.setItem('ptb_orders_live', JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const refreshOrders = useCallback(async (overrideIncludeAll?: boolean) => {
    setIsSyncing(true);
    try {
      const useAll = overrideIncludeAll !== undefined ? overrideIncludeAll : includeAllRazorpay;
      const localExisting = readLegacyLocalOrders();

      const res = await fetch(`/api/orders?includeAll=${useAll ? '1' : '0'}`, {
        cache: 'no-store',
      });
      if (res.ok) {
        const data = await res.json();
        const serverOrders: Order[] = Array.isArray(data.orders) ? data.orders : [];
        // Combine local orders + server/Razorpay orders
        const merged = mergeUniqueOrders(localExisting, serverOrders);
        saveLocalOrders(merged);
      } else {
        saveLocalOrders(localExisting);
      }
    } catch {
      const localExisting = readLegacyLocalOrders();
      saveLocalOrders(localExisting.length > 0 ? localExisting : INITIAL_ORDERS);
    } finally {
      setIsSyncing(false);
    }
  }, [includeAllRazorpay]);

  useEffect(() => {
    try {
      const now = new Date();
      setCurrentMonthKey(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`);
      const initialLocal = readLegacyLocalOrders();
      if (initialLocal.length > 0) {
        setOrders(initialLocal);
      }
    } catch {
      // ignore
    }
    refreshOrders(includeAllRazorpay);
  }, [includeAllRazorpay, refreshOrders]);

  const addOrder = (orderData: Omit<Order, 'id' | 'createdAt'> & { id?: string }): Order => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newId = orderData.id || `PTB-${randomNum}`;
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newOrder: Order = {
      ...orderData,
      id: newId,
      createdAt: formattedDate,
    };

    const updated = mergeUniqueOrders([newOrder], orders);
    saveLocalOrders(updated);

    // Persist to server API asynchronously
    fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newOrder),
    }).catch(() => {});

    return newOrder;
  };

  const updateOrderStatus = (id: string, status: Order['orderStatus']) => {
    const target = orders.find((o) => o.id === id);
    const updated = orders.map((o) => (o.id === id ? { ...o, orderStatus: status } : o));
    saveLocalOrders(updated);

    fetch('/api/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id,
        updates: { orderStatus: status, fullOrder: target },
      }),
    }).catch(() => {});
  };

  const updateBilty = (
    id: string,
    biltyNumber: string,
    transporterName: string,
    extra?: {
      shippingPartner?: string;
      trackingUrl?: string;
      dispatchAttachment?: string;
      dispatchAttachmentName?: string;
    }
  ) => {
    const target = orders.find((o) => o.id === id);
    const hasDispatchInfo = Boolean(
      biltyNumber || extra?.shippingPartner || transporterName || extra?.dispatchAttachment
    );
    const nextStatus = (
      hasDispatchInfo ? 'Dispatched (Bilty)' : target?.orderStatus || 'New Order'
    ) as Order['orderStatus'];
    const patchFields = {
      biltyNumber,
      transporterName: extra?.shippingPartner || transporterName,
      shippingPartner: extra?.shippingPartner || transporterName,
      trackingUrl: extra?.trackingUrl,
      dispatchAttachment: extra?.dispatchAttachment,
      dispatchAttachmentName: extra?.dispatchAttachmentName,
      orderStatus: nextStatus,
    };
    const updated = orders.map((o) => (o.id === id ? { ...o, ...patchFields } : o));
    saveLocalOrders(updated);

    fetch('/api/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id,
        updates: { ...patchFields, fullOrder: target },
      }),
    }).catch(() => {});
  };

  const clearAllOrders = () => {
    saveLocalOrders([]);
  };

  const totalRevenue = orders.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
  const totalOrdersCount = orders.length;
  const totalPiecesCount = orders.reduce((sum, o) => sum + Number(o.totalPieces || 0), 0);

  const currentMonthRevenue = orders
    .filter((o) => (o.createdAt || '').startsWith(currentMonthKey))
    .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);

  const monthMap = new Map<string, { count: number; income: number }>();
  orders.forEach((o) => {
    const dStr = o.createdAt || '';
    const key = dStr.slice(0, 7) || currentMonthKey;
    const existing = monthMap.get(key) || { count: 0, income: 0 };
    existing.count += 1;
    existing.income += Number(o.totalAmount || 0);
    monthMap.set(key, existing);
  });

  const MONTH_NAMES = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const monthlyBreakdown: MonthlyIncomeSummary[] = Array.from(monthMap.entries())
    .sort((a, b) => b[0].localeCompare(a[0]))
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
        isSyncing,
        includeAllRazorpay,
        setIncludeAllRazorpay,
        refreshOrders,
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
