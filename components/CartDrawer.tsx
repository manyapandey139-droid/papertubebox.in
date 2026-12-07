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
  FileText,
} from 'lucide-react';
import { useCart, MIN_ORDER_QUANTITY } from '@/contexts/CartContext';
import { COMPANY_INFO } from '@/data/products';

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    gstAmount,
    grandTotal,
    isCheckoutOpen,
    setIsCheckoutOpen,
    triggerMoqAlert,
    lastPlacedOrder,
  } = useCart();

  if (!isCartOpen) return null;

  const totalPieces = items.reduce((sum, i) => sum + i.quantity, 0);
  const meetsMoq = totalPieces >= MIN_ORDER_QUANTITY;

  const handleProceedToCheckout = () => {
    if (totalPieces < MIN_ORDER_QUANTITY) {
      triggerMoqAlert(totalPieces);
      return;
    }
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleWhatsAppOrder = (e: React.MouseEvent) => {
    if (totalPieces < MIN_ORDER_QUANTITY) {
      e.preventDefault();
      triggerMoqAlert(totalPieces);
    }
  };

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
              <h3 className="font-black text-lg text-slate-900">Your Cart</h3>
              <span className="text-xs bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full">
                {totalPieces.toLocaleString('en-IN')} Pcs
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              aria-label="Close cart"
              className="p-2 rounded-full hover:bg-slate-200 text-slate-500 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* MOQ Status Banner */}
          {items.length > 0 && !meetsMoq && (
            <div className="px-5 py-3 bg-amber-50 border-b border-amber-200 flex items-start gap-2.5 text-xs text-amber-900">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <strong>Minimum Order: {MIN_ORDER_QUANTITY} Pieces.</strong> Add{' '}
                <strong>{(MIN_ORDER_QUANTITY - totalPieces).toLocaleString('en-IN')} more pieces</strong> to place your order.
              </div>
            </div>
          )}

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
                <h4 className="font-bold text-base text-slate-800">Your cart is empty</h4>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Add paper tube boxes to your cart to see instant pricing with 18% GST and place your order online.
                </p>
                <div className="flex flex-col gap-2 items-center pt-2">
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs cursor-pointer"
                  >
                    Browse Products
                  </button>
                  {lastPlacedOrder && !isCheckoutOpen && (
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        setIsCheckoutOpen(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>View Last Order Bill (#{lastPlacedOrder.id})</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl border border-slate-200 bg-white hover:border-amber-400 transition-colors flex gap-3.5"
                >
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-100">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h5 className="font-bold text-xs text-slate-900 line-clamp-1">{item.name}</h5>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          aria-label="Remove item"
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
                      <div className="flex items-center gap-1.5 border border-slate-200 rounded-lg p-0.5 bg-slate-50">
                        <button
                          onClick={() => updateQuantity(item.id, Math.max(100, item.quantity - 100))}
                          aria-label="Decrease quantity"
                          className="p-1 hover:bg-slate-200 rounded text-slate-600 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-slate-900 min-w-10 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 100)}
                          aria-label="Increase quantity"
                          className="p-1 hover:bg-slate-200 rounded text-slate-600 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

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

          {/* Footer Subtotal + 18% GST & Checkout */}
          {items.length > 0 && (
            <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Total Order Units:</span>
                  <span className={`font-bold ${meetsMoq ? 'text-slate-900' : 'text-amber-700'}`}>
                    {totalPieces.toLocaleString('en-IN')} Pcs {!meetsMoq && `(Min ${MIN_ORDER_QUANTITY})`}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal:</span>
                  <span className="font-bold text-slate-900">
                    ₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>GST (18%):</span>
                  <span className="font-bold text-emerald-700">
                    + ₹{gstAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-200">
                  <span>Grand Total (Incl. GST):</span>
                  <span className="text-amber-700 text-lg">
                    ₹{grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="text-[10px] text-slate-500">
                  * Includes 18% GST tax invoice. Transport / Bilty charges extra at actuals.
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <button
                  onClick={handleProceedToCheckout}
                  className="w-full py-3.5 rounded-xl font-black text-xs uppercase tracking-wider text-white bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-700 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Proceed to Checkout (₹{grandTotal.toLocaleString('en-IN')})</span>
                </button>

                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                    `Hello Kabir (Paper Tube Boxes), I have ${totalPieces} pcs in my cart. Subtotal: ₹${subtotal.toLocaleString(
                      'en-IN'
                    )}, GST (18%): ₹${gstAmount.toLocaleString('en-IN')}, Grand Total: ₹${grandTotal.toLocaleString(
                      'en-IN'
                    )}. Please assist with proforma invoice & payment.`
                  )}`}
                  onClick={handleWhatsAppOrder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl font-bold text-xs text-emerald-800 bg-emerald-100 hover:bg-emerald-200 flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Order via WhatsApp (Kabir: 7007832410)</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
