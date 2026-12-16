'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type PricingRegion = 'india' | 'export';

export interface CustomerSession {
  isLoggedIn: boolean;
  name: string;
  phone: string;
  countryCode: string;
  countryLabel: string;
  region: PricingRegion;
}

export const COUNTRY_CODES = [
  { code: '+91', label: 'India (+91)', flag: '🇮🇳', region: 'india' as PricingRegion },
  { code: '+971', label: 'UAE (+971)', flag: '🇦🇪', region: 'export' as PricingRegion },
  { code: '+966', label: 'Saudi Arabia (+966)', flag: '🇸🇦', region: 'export' as PricingRegion },
  { code: '+1', label: 'USA / Canada (+1)', flag: '🇺🇸', region: 'export' as PricingRegion },
  { code: '+44', label: 'United Kingdom (+44)', flag: '🇬🇧', region: 'export' as PricingRegion },
  { code: '+61', label: 'Australia (+61)', flag: '🇦🇺', region: 'export' as PricingRegion },
  { code: '+65', label: 'Singapore (+65)', flag: '🇸🇬', region: 'export' as PricingRegion },
  { code: '+49', label: 'Germany (+49)', flag: '🇩🇪', region: 'export' as PricingRegion },
  { code: '+33', label: 'France (+33)', flag: '🇫🇷', region: 'export' as PricingRegion },
  { code: '+81', label: 'Japan (+81)', flag: '🇯🇵', region: 'export' as PricingRegion },
  { code: '+974', label: 'Qatar (+974)', flag: '🇶🇦', region: 'export' as PricingRegion },
  { code: '+968', label: 'Oman (+968)', flag: '🇴🇲', region: 'export' as PricingRegion },
  { code: '+965', label: 'Kuwait (+965)', flag: '🇰🇼', region: 'export' as PricingRegion },
  { code: '+60', label: 'Malaysia (+60)', flag: '🇲🇾', region: 'export' as PricingRegion },
  { code: 'OTHER', label: 'Other International Country', flag: '🌍', region: 'export' as PricingRegion },
];

const DEFAULT_SESSION: CustomerSession = {
  isLoggedIn: false,
  name: '',
  phone: '',
  countryCode: '+91',
  countryLabel: 'India (+91)',
  region: 'india',
};

interface RegionContextType {
  customer: CustomerSession;
  region: PricingRegion;
  isExport: boolean;
  isLoginModalOpen: boolean;
  setIsLoginModalOpen: (open: boolean) => void;
  loginWithPhone: (params: {
    name: string;
    phone: string;
    countryCode: string;
    countryLabel: string;
  }) => PricingRegion;
  logoutCustomer: () => void;
  getPrice: (domesticPrice: number, exportPrice: number) => number;
}

const RegionContext = createContext<RegionContextType | undefined>(undefined);

export function RegionProvider({ children }: { children: React.ReactNode }) {
  const [customer, setCustomer] = useState<CustomerSession>(DEFAULT_SESSION);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('ptb_customer_region_v1');
      if (saved) {
        setCustomer(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  const persist = (next: CustomerSession) => {
    setCustomer(next);
    try {
      localStorage.setItem('ptb_customer_region_v1', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const loginWithPhone = ({
    name,
    phone,
    countryCode,
    countryLabel,
  }: {
    name: string;
    phone: string;
    countryCode: string;
    countryLabel: string;
  }): PricingRegion => {
    const cleanCode = countryCode.trim();
    const detectedRegion: PricingRegion = cleanCode === '+91' ? 'india' : 'export';
    const next: CustomerSession = {
      isLoggedIn: true,
      name: name.trim(),
      phone: phone.trim(),
      countryCode: cleanCode,
      countryLabel,
      region: detectedRegion,
    };
    persist(next);
    return detectedRegion;
  };

  const logoutCustomer = () => {
    persist(DEFAULT_SESSION);
  };

  const isExport = customer.region === 'export';

  const getPrice = (domesticPrice: number, exportPrice: number) => {
    const val = isExport ? exportPrice : domesticPrice;
    const num = Number(val ?? domesticPrice ?? exportPrice ?? 0);
    return Number.isFinite(num) ? num : 0;
  };

  return (
    <RegionContext.Provider
      value={{
        customer,
        region: customer.region,
        isExport,
        isLoginModalOpen,
        setIsLoginModalOpen,
        loginWithPhone,
        logoutCustomer,
        getPrice,
      }}
    >
      {children}
    </RegionContext.Provider>
  );
}

export function useRegion() {
  const ctx = useContext(RegionContext);
  if (!ctx) throw new Error('useRegion must be used within a RegionProvider');
  return ctx;
}
