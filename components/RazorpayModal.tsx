'use client';

import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, CreditCard, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import { COMPANY_INFO } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { useOrders } from '@/contexts/OrderContext';

declare global {
  interface Window {
    Razorpay?: any;
  }
}

export default function RazorpayModal() {
  const { items, subtotal, isCheckoutOpen, setIsCheckoutOpen, clearCart } = useCart();
  const { addOrder } = useOrders();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: 'Uttar Pradesh',
    pincode: '',
    gstin: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'whatsapp'>('razorpay');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState('');

  if (!isCheckoutOpen) return null;

  const totalAmount = subtotal;
  const totalPieces = items.reduce((sum, i) => sum + i.quantity, 0);

  const handleRazorpayPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Save order in Dashboard OrderContext
    const newOrderId = addOrder({
      customerName: formData.name,
      phone: formData.phone,
      email: formData.email,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      pincode: formData.pincode,
      gstin: formData.gstin,
      items: items.map((it) => ({
        name: it.name,
        size: it.size,
        quantity: it.quantity,
        unitPrice: it.unitPrice,
        finish: it.finish,
        lid: it.lid,
      })),
      totalPieces,
      totalAmount,
      paymentMethod: paymentMethod === 'razorpay' ? 'Razorpay' : 'WhatsApp / Bank Transfer',
      paymentStatus: paymentMethod === 'razorpay' ? 'Paid' : 'Pending Verification',
      orderStatus: 'New Order',
    });

    setPlacedOrderId(newOrderId);

    // Format WhatsApp order payload
    const orderItemsSummary = items
      .map(
        (it) => `• ${it.name} (${it.size}) - Qty: ${it.quantity} Pcs @ ₹${it.unitPrice}/pc = ₹${it.quantity * it.unitPrice}`
      )
      .join('\n');

    const whatsappMessage = `*NEW ONLINE ORDER: ${newOrderId} (SHAMSHAD ENTERPRISES)*
--------------------------------------
👤 *Customer:* ${formData.name}
📞 *Phone:* ${formData.phone}
📍 *Address:* ${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}
🏢 *GSTIN:* ${formData.gstin || 'Unregistered'}
--------------------------------------
📦 *Order Items:*
${orderItemsSummary}
--------------------------------------
💰 *Order Subtotal:* ₹${totalAmount.toLocaleString('en-IN')} (${totalPieces} Pcs)
💳 *Payment:* ${paymentMethod === 'razorpay' ? 'Razorpay Gateway' : 'Direct Invoice Request'}
--------------------------------------
Please confirm proforma invoice & dispatch schedule.`;

    const waUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    // Try loading live Razorpay SDK if key exists
    const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

    if (razorpayKey && typeof window !== 'undefined' && window.Razorpay && paymentMethod === 'razorpay') {
      const options = {
        key: razorpayKey,
        amount: Math.round(totalAmount * 100),
        currency: 'INR',
        name: 'Shamshad Enterprises & Co.',
        description: `Paper Tube Packaging Order ${newOrderId}`,
        image: '/images/logo-shamshad.jpg',
        handler: function (response: any) {
          confetti({ particleCount: 120, spread: 80 });
          setOrderPlaced(true);
          clearCart();
          window.open(
            `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
              `${whatsappMessage}\n\n✅ *Payment Successful! Razorpay Payment ID:* ${response.razorpay_payment_id}`
            )}`,
            '_blank'
          );
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
        },
        theme: {
          color: '#D97706',
        },
      };

      try {
        const rzp = new window.Razorpay(options);
        rzp.open();
        setIsProcessing(false);
        return;
      } catch (err) {
        console.error('Razorpay init error:', err);
      }
    }

    // Default Fallback / Direct Instant Confirmation & WhatsApp redirect
    setTimeout(() => {
      confetti({ particleCount: 100, spread: 70 });
      setOrderPlaced(true);
      clearCart();
      setIsProcessing(false);
      window.open(waUrl, '_blank');
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative max-w-xl w-full bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden p-6 sm:p-8 max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200">
        <button
          onClick={() => setIsCheckoutOpen(false)}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900"
        >
          <X className="w-5 h-5" />
        </button>

        {!orderPlaced ? (
          <form onSubmit={handleRazorpayPayment} className="flex-1 overflow-y-auto space-y-5 pr-1">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
                <CreditCard className="w-3.5 h-3.5 text-amber-700" />
                <span>Secure Checkout &bull; Razorpay / Direct</span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 mt-1">Complete Your Packaging Order</h3>
              <p className="text-xs text-slate-500">
                Direct factory manufacturing &bull; Kanpur dispatch by Shamshad Enterprises
              </p>
            </div>

            {/* Order Brief Summary */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between font-bold text-slate-800">
                <span>Items in Order:</span>
                <span>{items.length} Product Types ({totalPieces} Pcs)</span>
              </div>
              <div className="flex justify-between text-base font-black text-slate-900 pt-1 border-t border-slate-200">
                <span>Order Total:</span>
                <span className="text-amber-700">₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="text-[11px] text-slate-500">
                * Recorded automatically to your Shamshad Admin Dashboard &bull; GST (18%) and bilty extra.
              </div>
            </div>

            {/* Shipping Address Inputs */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase text-slate-800 tracking-wider">
                1. Delivery &amp; Contact Details
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Company / Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kabir / Sunrise Foods"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">WhatsApp / Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Full Factory / Warehouse Address *</label>
                <input
                  type="text"
                  required
                  placeholder="Plot / Street, Industrial Area"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">City *</label>
                  <input
                    type="text"
                    required
                    placeholder="City"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">State *</label>
                  <input
                    type="text"
                    required
                    placeholder="State"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">PIN Code *</label>
                  <input
                    type="text"
                    required
                    placeholder="PIN Code"
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">GSTIN Number (Optional for Tax Credit)</label>
                <input
                  type="text"
                  placeholder="e.g. 09AAAAA0000A1Z5"
                  value={formData.gstin}
                  onChange={(e) => setFormData({ ...formData, gstin: e.target.value })}
                  className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600 uppercase"
                />
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-bold uppercase text-slate-800 tracking-wider">
                2. Select Preferred Payment
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('razorpay')}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    paymentMethod === 'razorpay'
                      ? 'bg-amber-50 border-amber-500 shadow-sm'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-amber-700" />
                    <span className="font-bold text-xs text-slate-900">Razorpay / UPI</span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">Cards, UPI, Net Banking</p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('whatsapp')}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    paymentMethod === 'whatsapp'
                      ? 'bg-emerald-50 border-emerald-500 shadow-sm'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    <span className="font-bold text-xs text-slate-900">WhatsApp Desk</span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">Proforma invoice with Kabir</p>
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 rounded-xl font-black text-sm text-white bg-gradient-to-r from-amber-600 via-amber-700 to-amber-600 hover:from-amber-500 hover:to-amber-700 shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <CreditCard className="w-4 h-4" />
                <span>
                  {isProcessing
                    ? 'Processing...'
                    : paymentMethod === 'razorpay'
                    ? `Pay ₹${totalAmount.toLocaleString('en-IN')} with Razorpay`
                    : 'Confirm & Send Order to Kabir on WhatsApp'}
                </span>
              </button>
              <div className="flex items-center justify-center gap-2 text-[10px] text-slate-500 mt-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>100% Tax Compliant &bull; Official GST Invoice Issued</span>
              </div>
            </div>
          </form>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="space-y-1">
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Order ID: #{placedOrderId}
              </span>
              <h3 className="text-2xl font-black text-slate-900">Order Successfully Placed!</h3>
            </div>
            <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
              Your packaging order for <strong>{totalPieces} Pieces</strong> has been recorded in the Admin Dashboard and forwarded to Sales Lead <strong>Kabir</strong> (+91 7007832410).
            </p>
            <div className="pt-3">
              <button
                onClick={() => setIsCheckoutOpen(false)}
                className="px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs"
              >
                Close &amp; Return to Shop
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
