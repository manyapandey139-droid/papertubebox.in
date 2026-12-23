'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { VideoCallBooking } from '@/app/api/video-calls/route';

interface VideoCallContextType {
  bookings: VideoCallBooking[];
  isVideoModalOpen: boolean;
  preselectedProduct: string;
  openVideoCallModal: (productName?: string) => void;
  closeVideoCallModal: () => void;
  bookVideoCall: (
    data: Omit<VideoCallBooking, 'id' | 'createdAt' | 'status'>
  ) => Promise<VideoCallBooking>;
  updateBookingStatus: (id: string, status: VideoCallBooking['status']) => void;
  refreshVideoCalls: () => Promise<void>;
}

const VideoCallContext = createContext<VideoCallContextType | undefined>(undefined);
const STORAGE_KEY = 'ptb_video_calls_v1';

export function VideoCallProvider({ children }: { children: React.ReactNode }) {
  const [bookings, setBookings] = useState<VideoCallBooking[]>([]);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [preselectedProduct, setPreselectedProduct] = useState('');

  const persistLocal = (list: VideoCallBooking[]) => {
    setBookings(list);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore
    }
  };

  const refreshVideoCalls = useCallback(async () => {
    try {
      const localRaw = localStorage.getItem(STORAGE_KEY);
      const localList: VideoCallBooking[] = localRaw ? JSON.parse(localRaw) : [];

      const res = await fetch('/api/video-calls', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        const serverList: VideoCallBooking[] = Array.isArray(data.bookings) ? data.bookings : [];
        const merged = [...localList];
        for (const sb of serverList) {
          if (!merged.some((lb) => lb.id === sb.id)) merged.push(sb);
        }
        merged.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
        persistLocal(merged);
      } else {
        setBookings(localList);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    refreshVideoCalls();
  }, [refreshVideoCalls]);

  const openVideoCallModal = (productName?: string) => {
    setPreselectedProduct(productName || '');
    setIsVideoModalOpen(true);
  };

  const closeVideoCallModal = () => {
    setIsVideoModalOpen(false);
  };

  const bookVideoCall = async (
    data: Omit<VideoCallBooking, 'id' | 'createdAt' | 'status'>
  ): Promise<VideoCallBooking> => {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const createdAt = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(
      now.getHours()
    )}:${pad(now.getMinutes())}`;

    const booking: VideoCallBooking = {
      ...data,
      id: `VC-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt,
      status: 'Scheduled',
    };

    const updated = [booking, ...bookings];
    persistLocal(updated);

    fetch('/api/video-calls', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(booking),
    }).catch(() => {});

    return booking;
  };

  const updateBookingStatus = (id: string, status: VideoCallBooking['status']) => {
    const updated = bookings.map((b) => (b.id === id ? { ...b, status } : b));
    persistLocal(updated);

    fetch('/api/video-calls', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    }).catch(() => {});
  };

  return (
    <VideoCallContext.Provider
      value={{
        bookings,
        isVideoModalOpen,
        preselectedProduct,
        openVideoCallModal,
        closeVideoCallModal,
        bookVideoCall,
        updateBookingStatus,
        refreshVideoCalls,
      }}
    >
      {children}
    </VideoCallContext.Provider>
  );
}

export function useVideoCalls() {
  const ctx = useContext(VideoCallContext);
  if (!ctx) throw new Error('useVideoCalls must be used within a VideoCallProvider');
  return ctx;
}
