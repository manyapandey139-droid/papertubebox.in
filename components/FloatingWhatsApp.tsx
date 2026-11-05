'use client';

import React, { useState, useEffect } from 'react';
import { MessageSquare, Phone, X } from 'lucide-react';
import { COMPANY_INFO } from '@/data/products';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
      {/* Pop-up bubble */}
      {showTooltip && (
        <div className="bg-slate-900 border border-emerald-500/50 rounded-2xl p-3 shadow-2xl text-xs text-white max-w-xs animate-in slide-in-from-bottom-2 duration-300 relative">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-1.5 right-1.5 text-slate-400 hover:text-white p-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-bold text-emerald-400">Deepak Tiwari (Sales Lead)</span>
          </div>
          <p className="text-slate-300 text-[11px] leading-tight">
            Need urgent paper tube pricing or physical sample kit? Chat directly on WhatsApp!
          </p>
        </div>
      )}

      {/* Main WhatsApp Pill */}
      <a
        href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
          'Hello Shamshad Enterprises, I am looking for custom paper tube boxes packaging quote.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-2xl shadow-emerald-600/40 border border-emerald-400/50 transition-all transform hover:scale-105 active:scale-95"
      >
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-red-500 border-2 border-slate-950 animate-pulse" />
        <MessageSquare className="w-5 h-5 fill-white" />
        <span className="hidden sm:inline">WhatsApp Us &bull; 9506180203</span>
      </a>
    </div>
  );
}
