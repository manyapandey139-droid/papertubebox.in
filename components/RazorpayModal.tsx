'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { X, ShieldCheck, CheckCircle2, CreditCard, MessageSquare, AlertCircle, FileText } from 'lucide-react';
import confetti from 'canvas-confetti';
import { COMPANY_INFO } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { useOrders } from '@/contexts/OrderContext';

declare global {
  interface Window {
    Razorpay?: any;
  }
}

const loadRazorpaySDK = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if (typeof window !== 'undefined' && window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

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
  const [termsAccepted, setTermsAccepted] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState('');

  if (!isCheckoutOpen) return null;

  const totalAmount = subtotal;
  const totalPieces = items.reduce((sum, i) => sum + i.quantity, 0);

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!termsAccepted) {
      setErrorMessage('Please accept the Terms & Conditions to confirm your order.');
      return;
    }

    setIsProcessing(true);

    // 1. Record Order in local Admin Dashboard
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

    // Format WhatsApp message
    const orderItemsSummary = items
      .map(
        (it) => `• ${it.name} (${it.size}) - Qty: ${it.quantity} Pcs @ ₹${it.unitPrice}/pc = ₹${it.quantity * it.unitPrice}`
      )
      .join('\n');

    const whatsappMessage = `*NEW ONLINE ORDER: #${newOrderId} (SHAMSHAD ENTERPRISES)*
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
💳 *Payment Mode:* ${paymentMethod === 'razorpay' ? 'Razorpay Live Payment' : 'Direct Invoice Request (100% Advance)'}
📜 *Terms:* 100% Advance Confirmed, 10-15 Days Dispatch
--------------------------------------
Please confirm proforma invoice & dispatch schedule.`;

    const waUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    // 2. Handle Razorpay Gateway
    if (paymentMethod === 'razorpay') {
      try {
        const sdkLoaded = await loadRazorpaySDK();
        if (!sdkLoaded) {
          throw new Error('Unable to load Razorpay payment gateway SDK. Please check your internet connection.');
        }

        const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_live_TniNbd9ZrWTk6u';

        // Call backend API to create genuine Razorpay Order
        let serverOrderId: string | undefined;
        try {
          const apiRes = await fetch('/api/razorpay/create-order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              amount: totalAmount,
              receipt: `rcpt_${newOrderId}`,
              notes: {
                orderId: newOrderId,
                customer: formData.name,
                phone: formData.phone,
                company: 'Shamshad Enterprises & Co.',
              },
            }),
          });

          if (apiRes.ok) {
            const apiData = await apiRes.json();
            serverOrderId = apiData.orderId;
          }
        } catch (apiErr) {
          console.warn('Backend order generation fallback:', apiErr);
        }

        const options: any = {
          key: razorpayKey,
          amount: Math.round(totalAmount * 100),
          currency: 'INR',
          name: 'Shamshad Enterprises & Co.',
          description: `Paper Tube Packaging Order #${newOrderId}`,
          image: '/images/logo-shamshad.jpg',
          order_id: serverOrderId,
          handler: function (response: any) {
            confetti({ particleCount: 130, spread: 80 });
            setOrderPlaced(true);
            clearCart();
            setIsProcessing(false);
            window.open(
              `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                `${whatsappMessage}\n\n✅ *Payment Successful! Razorpay Payment ID:* ${response.razorpay_payment_id}${
                  response.razorpay_order_id ? `\n*Razorpay Order ID:* ${response.razorpay_order_id}` : ''
                }`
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
          modal: {
            ondismiss: function () {
              setIsProcessing(false);
            },
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', function (resp: any) {
          setErrorMessage(resp.error?.description || 'Payment failed or was cancelled.');
          setIsProcessing(false);
        });
        rzp.open();
        return;
      } catch (err: any) {
        console.error('Razorpay invocation error:', err);
        setErrorMessage(err.message || 'Payment service error. Falling back to WhatsApp Order.');
      }
    }

    // Default Fallback / WhatsApp Order Confirmation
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
      <div className="relative max-w-xl w-full bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden p-6 sm:p-8 max-h-[92vh] flex flex-col animate-in zoom-in-95 duration-200">
        <button
          onClick={() => setIsCheckoutOpen(false)}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!orderPlaced ? (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 overflow-y-auto space-y-5 pr-1">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
                <CreditCard className="w-3.5 h-3.5 text-amber-700" />
                <span>Secure Checkout &bull; Live Razorpay Gateway</span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 mt-1">Complete Your Packaging Order</h3>
              <p className="text-xs text-slate-500">
                Direct factory manufacturing &bull; Kanpur dispatch by Shamshad Enterprises &amp; Co.
              </p>
            </div>

            {errorMessage && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Order Brief Summary */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between font-bold text-slate-800">
                <span>Items in Order:</span>
                <span>{items.length} Product Types ({totalPieces.toLocaleString('en-IN')} Pcs)</span>
              </div>
              <div className="flex justify-between text-base font-black text-slate-900 pt-1 border-t border-slate-200">
                <span>Total Amount:</span>
                <span className="text-amber-700 text-xl">₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="text-[11px] text-slate-500">
                * 100% Advance Payment required to begin production. GST (18%) and transport bilty extra.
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
                    placeholder="+91 7007832410"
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
                  placeholder="e.g. 09AFKFS1564E1ZT"
                  value={formData.gstin}
                  onChange={(e) => setFormData({ ...formData, gstin: e.target.value })}
                  className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600 uppercase"
                />
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-bold uppercase text-slate-800 tracking-wider">
                2. Select Preferred Payment Mode
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('razorpay')}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    paymentMethod === 'razorpay'
                      ? 'bg-amber-50 border-amber-500 shadow-sm'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-amber-700" />
                    <span className="font-bold text-xs text-slate-900">Razorpay Live</span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">UPI, Credit/Debit Cards, Net Banking</p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('whatsapp')}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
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

            {/* Terms & Conditions Checkbox */}
            <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded text-amber-600 focus:ring-amber-500 border-slate-300 cursor-pointer"
                />
                <span className="text-xs text-slate-700 leading-snug">
                  I have read and agree to the{' '}
                  <Link href="/terms" target="_blank" className="font-bold text-amber-800 underline hover:text-amber-950">
                    Terms &amp; Conditions
                  </Link>{' '}
                  of Shamshad Enterprises &amp; Co. (100% advance required to confirm order, 10–15 working days production lead time, 7-day defect return policy, ex-factory Kanpur).
                </span>
              </label>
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
                    ? 'Connecting Payment Gateway...'
                    : paymentMethod === 'razorpay'
                    ? `Pay ₹${totalAmount.toLocaleString('en-IN')} Now via Razorpay`
                    : 'Confirm & Send Order to Kabir on WhatsApp'}
                </span>
              </button>
              <div className="flex items-center justify-center gap-2 text-[10px] text-slate-500 mt-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>100% Secure Razorpay Payment Gateway &bull; Official GST Tax Invoice</span>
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
              Your packaging order for <strong>{totalPieces.toLocaleString('en-IN')} Pieces</strong> has been recorded in the Admin Dashboard and forwarded to Sales Lead <strong>Kabir</strong> (+91 7007832410).
            </p>
            <div className="pt-3">
              <button
                onClick={() => setIsCheckoutOpen(false)}
                className="px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs cursor-pointer hover:bg-slate-800"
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