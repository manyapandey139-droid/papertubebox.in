'use client';

import React from 'react';
import Image from 'next/image';
import {
  X,
  Trash2,
  ShoppingBag,
  Plus,
  Minus,
  MessageSquare,
  CreditCard,
  AlertTriangle,
} from 'lucide-react';
import { useCart, GST_RATE_PERCENT } from '@/contexts/CartContext';
import { COMPANY_INFO } from '@/data/products';

export default function CartDrawer() {
  const {
    items,
    minOrderQty,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    gstAmount,
    grandTotal,
    attemptCheckout,
    triggerMinOrderAlert,
  } = useCart();

  if (!isCartOpen) return null;

  const totalPieces = items.reduce((sum, i) => sum + i.quantity, 0);
  const invalidMoqItem = items.find((it) => it.quantity < (it.minMoq ?? minOrderQty));
  const belowMinOrder = Boolean(invalidMoqItem) || (items.every((it) => it.minMoq === undefined) && totalPieces < minOrderQty);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
      />

      {/* Drawer */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-700" />
              <h3 className="font-black text-lg text-slate-900">Your Packaging Cart</h3>
              <span className="text-xs bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full">
                {totalPieces.toLocaleString('en-IN')} Pcs
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-full hover:bg-slate-200 text-slate-500 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="py-20 text-center space-y-3">
                <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
                <h4 className="font-bold text-base text-slate-800">Your cart is empty</h4>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Add paper tube boxes from our catalog (Min {minOrderQty} pcs per order) to view instant pricing with 18% GST and place your order online.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-amber-600 text-white font-bold text-xs cursor-pointer"
                >
                  Browse Boxes
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl border border-slate-200 bg-white hover:border-amber-400 transition-colors flex gap-3.5"
                >
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-100">
                    <Image src={item.image} alt={item.name} fill className="object-contain p-1" unoptimized />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h5 className="font-bold text-xs text-slate-900 line-clamp-1">{item.name}</h5>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-slate-400 hover:text-red-500 p-0.5 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">{item.size}</div>
                      {item.finish && <div className="text-[10px] text-amber-700">{item.finish}</div>}
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100">
                      {/* Quantity selector */}
                      {(() => {
                        const minAllowed = item.minMoq ?? 100;
                        const stepSize = minAllowed < 100 ? 1 : 100;
                        return (
                          <div className="flex items-center gap-1.5 border border-slate-200 rounded-lg p-0.5 bg-slate-50">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.id,
                                  Math.max(minAllowed, item.quantity - stepSize)
                                )
                              }
                              className="p-1 hover:bg-slate-200 rounded text-slate-600 cursor-pointer"
                              title={`Decrease by ${stepSize}`}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <input
                              type="number"
                              min={minAllowed}
                              step={stepSize}
                              value={item.quantity}
                              onChange={(e) => {
                                const val = parseInt(e.target.value, 10);
                                if (!isNaN(val) && val >= 0) updateQuantity(item.id, val);
                              }}
                              className="text-xs font-bold text-slate-900 w-14 text-center bg-transparent focus:outline-none"
                            />
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + stepSize)}
                              className="p-1 hover:bg-slate-200 rounded text-slate-600 cursor-pointer"
                              title={`Increase by ${stepSize}`}
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        );
                      })()}

                      <div className="text-right">
                        <div className="text-xs font-black text-slate-900">
                          ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                        </div>
                        <div className="text-[9px] text-slate-400">₹{item.unitPrice}/pc</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Subtotal, 18% GST & Checkout */}
          {items.length > 0 && (
            <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
              {belowMinOrder && (
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-[11px] flex items-center gap-2 font-semibold">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>
                    {invalidMoqItem
                      ? `Minimum order for "${invalidMoqItem.name}" is ${invalidMoqItem.minMoq ?? minOrderQty} pcs.`
                      : `Minimum order is ${minOrderQty} pcs. Add ${(minOrderQty - totalPieces).toLocaleString('en-IN')} more pcs to place order.`}
                  </span>
                </div>
              )}

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Total Order Units:</span>
                  <span className={`font-bold ${belowMinOrder ? 'text-red-600' : 'text-slate-900'}`}>
                    {totalPieces.toLocaleString('en-IN')} Pcs
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal (Taxable):</span>
                  <span className="font-bold text-slate-900">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>GST ({GST_RATE_PERCENT}%):</span>
                  <span className="font-bold text-slate-900">+ ₹{gstAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-200">
                  <span>Grand Total (Incl. 18% GST):</span>
                  <span className="text-amber-700 text-lg">₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="text-[10px] text-slate-500">
                  * 18% GST included. Official GST Tax Invoice generated immediately after order placement.
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <button
                  onClick={() => attemptCheckout()}
                  className="w-full py-3.5 rounded-xl font-black text-xs uppercase tracking-wider text-white bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-700 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Proceed to Checkout (₹{grandTotal.toLocaleString('en-IN')})</span>
                </button>

                <button
                  onClick={() => {
                    if (belowMinOrder) {
                      triggerMinOrderAlert(totalPieces);
                      return;
                    }
                    const waUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                      `Hello Kabir (Paper Tube Boxes), I have ${totalPieces} pcs in my cart. Subtotal: ₹${subtotal.toLocaleString(
                        'en-IN'
                      )}, GST (18%): ₹${gstAmount.toLocaleString('en-IN')}, Grand Total: ₹${grandTotal.toLocaleString(
                        'en-IN'
                      )}. Please assist with proforma invoice & payment.`
                    )}`;
                    window.open(waUrl, '_blank', 'noopener,noreferrer');
                  }}
                  className="w-full py-2.5 rounded-xl font-bold text-xs text-emerald-800 bg-emerald-100 hover:bg-emerald-200 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Order via WhatsApp (Kabir: 7007832410)</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
