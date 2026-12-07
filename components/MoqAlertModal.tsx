'use client';

import React from 'react';
import { AlertTriangle, X, ShoppingBag } from 'lucide-react';
import { useCart, MIN_ORDER_QUANTITY } from '@/contexts/CartContext';

export default function MoqAlertModal() {
  const { isMoqAlertOpen, setIsMoqAlertOpen, moqAttemptQty, setIsCartOpen } = useCart();

  if (!isMoqAlertOpen) return null;

  const remaining = Math.max(0, MIN_ORDER_QUANTITY - moqAttemptQty);

  return (
    <div className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative max-w-md w-full bg-white rounded-3xl border-2 border-amber-400 shadow-2xl p-6 sm:p-8 text-center space-y-5 animate-in zoom-in-95 duration-200">
        <button
          onClick={() => setIsMoqAlertOpen(false)}
          aria-label="Close popup"
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto border border-amber-300">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="inline-block text-[10px] font-black uppercase tracking-widest bg-amber-100 text-amber-900 px-3 py-1 rounded-full border border-amber-300">
            Minimum Order Quantity Notice
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-slate-950">
            Minimum {MIN_ORDER_QUANTITY} Pieces Required
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Orders below <strong className="text-slate-900">{MIN_ORDER_QUANTITY} pieces</strong> cannot be placed. Please select or add at least{' '}
            <strong className="text-slate-900">{MIN_ORDER_QUANTITY} pieces</strong> in total to proceed with checkout.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
          <div className="text-left">
            <span className="text-slate-500 block">Current Selected Quantity</span>
            <span className="text-base font-black text-slate-900">{moqAttemptQty.toLocaleString('en-IN')} Pcs</span>
          </div>
          <div className="text-right">
            <span className="text-slate-500 block">More Required</span>
            <span className="text-base font-black text-amber-700">+{remaining.toLocaleString('en-IN')} Pcs</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <button
            onClick={() => {
              setIsMoqAlertOpen(false);
              setIsCartOpen(true);
            }}
            className="flex-1 py-3 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Update Cart Quantity</span>
          </button>
          <button
            onClick={() => setIsMoqAlertOpen(false)}
            className="py-3 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase tracking-wider cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
