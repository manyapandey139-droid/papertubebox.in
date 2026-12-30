'use client';

import React from 'react';
import { AlertTriangle, X, Package, ShoppingBag, MessageSquare } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { COMPANY_INFO } from '@/data/products';

export default function MinOrderPopup() {
  const { minOrderAlert, closeMinOrderAlert, setIsCartOpen, minOrderQty } = useCart();

  if (!minOrderAlert.open) return null;

  return (
    <div className="fixed inset-0 z-[70] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="relative max-w-md w-full bg-white rounded-3xl border-2 border-amber-400 shadow-2xl p-6 sm:p-7 text-center space-y-5 animate-in zoom-in-95 duration-200">
        <button
          onClick={closeMinOrderAlert}
          aria-label="Close alert"
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-700 border border-amber-300 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="inline-block px-3 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200 text-[11px] font-black uppercase tracking-wider">
            Order Quantity Restriction
          </span>
          <h3 className="text-xl font-black text-slate-950">
            Minimum Order Quantity: {minOrderQty} Pcs
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {minOrderAlert.message ||
              `Orders below ${minOrderQty} pieces cannot be placed. Please select at least ${minOrderQty} pieces to proceed with your order.`}
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
          <span className="text-slate-600 font-semibold flex items-center gap-1.5">
            <Package className="w-4 h-4 text-amber-600" />
            Current Selected Quantity:
          </span>
          <span className="font-black text-red-600 text-sm">
            {minOrderAlert.currentPieces} / {minOrderQty} Pcs Min
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <button
            onClick={() => {
              closeMinOrderAlert();
              setIsCartOpen(true);
            }}
            className="flex-1 py-3 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Update Quantity</span>
          </button>
          <button
            onClick={closeMinOrderAlert}
            className="py-3 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider cursor-pointer transition-colors"
          >
            OK, Got It
          </button>
        </div>

        <p className="text-[11px] text-slate-600 font-semibold pt-1">
          Need fewer than {minOrderQty.toLocaleString('en-IN')} pcs? Please{' '}
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
              `Hello Kabir, I need an order smaller than ${minOrderQty} pcs. Please assist.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-700 font-bold underline inline-flex items-center gap-1"
          >
            <MessageSquare className="w-3 h-3" /> WhatsApp +91 7007832410
          </a>
        </p>
      </div>
    </div>
  );
}
