'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  CreditCard,
  MessageSquare,
  AlertCircle,
  Printer,
  FileText,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { COMPANY_INFO } from '@/data/products';
import { useCart, GST_RATE_PERCENT } from '@/contexts/CartContext';
import { useOrders } from '@/contexts/OrderContext';
import { useRegion, COUNTRY_CODES } from '@/contexts/RegionContext';
import { Order } from '@/data/initialOrders';
import InvoiceBillModal from './InvoiceBillModal';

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
  const {
    items,
    minOrderQty,
    subtotal,
    gstAmount,
    grandTotal,
    isCheckoutOpen,
    setIsCheckoutOpen,
    clearCart,
    triggerMinOrderAlert,
  } = useCart();
  const { addOrder } = useOrders();
  const { customer, region } = useRegion();

  const [formData, setFormData] = useState({
    name: '',
    countryCode: '+91',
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
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [showBillModal, setShowBillModal] = useState(false);

  // Pre-fill customer details if signed in via Phone Login
  useEffect(() => {
    if (customer.isLoggedIn) {
      setFormData((prev) => ({
        ...prev,
        name: prev.name || customer.name || '',
        countryCode: customer.countryCode || '+91',
        phone: prev.phone || customer.phone || '',
      }));
    }
  }, [customer]);

  // Reset confirmation view whenever checkout modal re-opens cleanly
  useEffect(() => {
    if (isCheckoutOpen && items.length > 0 && placedOrder) {
      setPlacedOrder(null);
      setErrorMessage('');
    }
  }, [isCheckoutOpen, items.length]);

  if (!isCheckoutOpen && !showBillModal) return null;

  const totalPieces = items.reduce((sum, i) => sum + i.quantity, 0);

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const invalidMoqItem = items.find((it) => it.quantity < (it.minMoq ?? minOrderQty));
    if (invalidMoqItem) {
      const req = invalidMoqItem.minMoq ?? minOrderQty;
      triggerMinOrderAlert(
        invalidMoqItem.quantity,
        `Minimum order quantity for "${invalidMoqItem.name}" is ${req} pieces.`
      );
      return;
    }
    if (items.every((it) => it.minMoq === undefined) && totalPieces < minOrderQty) {
      triggerMinOrderAlert(totalPieces);
      return;
    }

    if (!termsAccepted) {
      setErrorMessage('Please accept the Terms & Conditions to confirm your order.');
      return;
    }

    setIsProcessing(true);

    const detectedRegion = formData.countryCode === '+91' && region === 'india' ? 'india' : formData.countryCode !== '+91' ? 'export' : region;

    const orderItems = items.map((it) => ({
      name: it.name,
      size: it.size,
      quantity: it.quantity,
      unitPrice: it.unitPrice,
      finish: it.finish,
      lid: it.lid,
    }));

    const orderItemsSummary = items
      .map(
        (it) =>
          `• ${it.name} (${it.size}) - Qty: ${it.quantity} Pcs @ ₹${it.unitPrice}/pc = ₹${(
            it.quantity * it.unitPrice
          ).toLocaleString('en-IN')}`
      )
      .join('\n');

    const buildWhatsappMsg = (orderId: string, txnNote?: string) => `*NEW ONLINE ORDER: #${orderId} (PAPER TUBE BOXES)*
--------------------------------------
👤 *Customer:* ${formData.name}
📞 *Phone:* ${formData.countryCode} ${formData.phone}
📧 *Email:* ${formData.email || 'Not Provided'}
📍 *Address:* ${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}
🏢 *GSTIN:* ${formData.gstin || 'Unregistered'}
🌐 *Pricing Tier:* ${detectedRegion === 'export' ? 'Export Wholesale' : 'India Domestic (+91)'}
--------------------------------------
📦 *Order Items:*
${orderItemsSummary}
--------------------------------------
💵 *Subtotal:* ₹${subtotal.toLocaleString('en-IN')}
🏛️ *GST (${GST_RATE_PERCENT}%):* ₹${gstAmount.toLocaleString('en-IN')}
💰 *Grand Total (Incl. 18% GST):* ₹${grandTotal.toLocaleString('en-IN')} (${totalPieces.toLocaleString('en-IN')} Pcs)
💳 *Payment Mode:* ${paymentMethod === 'razorpay' ? 'Razorpay Live Payment' : 'Direct Invoice Request (100% Advance)'}
${txnNote || ''}
--------------------------------------
Please confirm dispatch schedule.`;

    // 1. Handle Razorpay Gateway
    if (paymentMethod === 'razorpay') {
      try {
        const sdkLoaded = await loadRazorpaySDK();
        if (!sdkLoaded) {
          throw new Error('Unable to load Razorpay payment gateway SDK. Please check your internet connection.');
        }

        const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_live_TniNbd9ZrWTk6u';

        let serverOrderId: string | undefined;
        const generatedOrderId = `PTB-${Math.floor(1000 + Math.random() * 9000)}`;
        const compactItems = items
          .map((it) => `${it.name.slice(0, 40)} (${it.quantity} pcs)`)
          .join(', ')
          .slice(0, 240);

        try {
          const apiRes = await fetch('/api/razorpay/create-order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              amount: grandTotal,
              receipt: `rcpt_${generatedOrderId}`,
              notes: {
                orderId: generatedOrderId,
                company: 'Paper Tube Boxes',
                customer: formData.name.slice(0, 120),
                phone: `${formData.countryCode} ${formData.phone}`.slice(0, 40),
                email: (formData.email || '').slice(0, 120),
                address: formData.address.slice(0, 200),
                city: formData.city.slice(0, 60),
                state: formData.state.slice(0, 60),
                pincode: formData.pincode.slice(0, 20),
                gstin: (formData.gstin || '').slice(0, 30),
                itemsSummary: compactItems,
                subtotal: String(subtotal),
                gst: String(gstAmount),
                pieces: String(totalPieces),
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
          amount: Math.round(grandTotal * 100),
          currency: 'INR',
          name: 'Paper Tube Boxes',
          description: `Packaging Order #${generatedOrderId} (Incl. 18% GST)`,
          image: '/images/logo-ptb.jpg',
          order_id: serverOrderId,
          handler: function (response: any) {
            const createdOrder = addOrder({
              id: generatedOrderId,
              customerName: formData.name,
              countryCode: formData.countryCode,
              phone: formData.phone,
              pricingRegion: detectedRegion,
              email: formData.email,
              address: formData.address,
              city: formData.city,
              state: formData.state,
              pincode: formData.pincode,
              gstin: formData.gstin,
              items: orderItems,
              totalPieces,
              subtotalAmount: subtotal,
              gstRate: GST_RATE_PERCENT,
              gstAmount,
              totalAmount: grandTotal,
              paymentMethod: 'Razorpay',
              paymentStatus: 'Paid',
              razorpayPaymentId: response.razorpay_payment_id,
              razorpayOrderId: response.razorpay_order_id,
              orderStatus: 'New Order',
            });

            confetti({ particleCount: 130, spread: 80 });
            setPlacedOrder(createdOrder);
            clearCart();
            setIsProcessing(false);

            const waText = buildWhatsappMsg(
              createdOrder.id,
              `✅ *Payment Successful! Razorpay Payment ID:* ${response.razorpay_payment_id}`
            );
            window.open(
              `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(waText)}`,
              '_blank'
            );
          },
          prefill: {
            name: formData.name,
            email: formData.email,
            contact: `${formData.countryCode}${formData.phone}`,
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
        setErrorMessage(err.message || 'Payment service error. You can switch to WhatsApp Desk below.');
        setIsProcessing(false);
        return;
      }
    }

    // 2. WhatsApp / Bank Transfer Order Confirmation
    const createdOrder = addOrder({
      customerName: formData.name,
      countryCode: formData.countryCode,
      phone: formData.phone,
      pricingRegion: detectedRegion,
      email: formData.email,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      pincode: formData.pincode,
      gstin: formData.gstin,
      items: orderItems,
      totalPieces,
      subtotalAmount: subtotal,
      gstRate: GST_RATE_PERCENT,
      gstAmount,
      totalAmount: grandTotal,
      paymentMethod: 'WhatsApp / Bank Transfer',
      paymentStatus: 'Pending Verification',
      orderStatus: 'New Order',
    });

    const waUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
      buildWhatsappMsg(createdOrder.id)
    )}`;

    setTimeout(() => {
      confetti({ particleCount: 100, spread: 70 });
      setPlacedOrder(createdOrder);
      clearCart();
      setIsProcessing(false);
      window.open(waUrl, '_blank');
    }, 500);
  };

  return (
    <>
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative max-w-xl w-full bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden p-6 sm:p-8 max-h-[92vh] flex flex-col animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsCheckoutOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {!placedOrder ? (
              <form onSubmit={handleCheckoutSubmit} className="flex-1 overflow-y-auto space-y-5 pr-1">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
                    <CreditCard className="w-3.5 h-3.5 text-amber-700" />
                    <span>Secure Checkout &bull; Live Razorpay Gateway</span>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mt-1">Complete Your Packaging Order</h3>
                  <p className="text-xs text-slate-500">
                    Direct factory manufacturing &bull; Kanpur dispatch by Paper Tube Boxes
                  </p>
                </div>

                {errorMessage && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Order Brief Summary with 18% GST */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                  <div className="flex justify-between font-bold text-slate-800">
                    <span>Items in Order:</span>
                    <span>{items.length} Product Types ({totalPieces.toLocaleString('en-IN')} Pcs)</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal (Taxable Value):</span>
                    <span className="font-bold text-slate-900">₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>GST ({GST_RATE_PERCENT}%):</span>
                    <span className="font-bold text-slate-900">+ ₹{gstAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
                    <span>Grand Total (Incl. 18% GST):</span>
                    <span className="text-amber-700 text-xl">₹{grandTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="text-[11px] text-slate-500">
                    * Official Tax Invoice / Bill is generated immediately after order confirmation. Minimum order quantity: {minOrderQty} pcs.
                  </div>
                </div>

                {/* Shipping Address Inputs */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase text-slate-800 tracking-wider">
                    1. Customer &amp; Delivery Details
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">Company / Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. John / Sunrise Foods"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">Email Address (for Invoice)</label>
                      <input
                        type="email"
                        placeholder="orders@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Country Code &amp; WhatsApp / Phone Number *</label>
                    <div className="flex gap-2">
                      <select
                        value={formData.countryCode}
                        onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                        className="w-36 bg-white border border-slate-300 rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:border-amber-600"
                      >
                        {COUNTRY_CODES.filter((c) => c.code !== 'OTHER').map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.flag} {c.code}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        required
                        placeholder="Phone number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="flex-1 bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Full Delivery / Warehouse Address *</label>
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
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">State / Country *</label>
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
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">PIN / ZIP Code *</label>
                      <input
                        type="text"
                        required
                        placeholder="PIN / ZIP"
                        value={formData.pincode}
                        onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Buyer GSTIN / Tax ID (Optional)</label>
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
                      of Paper Tube Boxes (100% advance required, 10–15 working days production lead time, 7-day defect return policy, ex-factory Kanpur).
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
                        ? `Pay ₹${grandTotal.toLocaleString('en-IN')} Now (Incl. 18% GST)`
                        : `Confirm Order (₹${grandTotal.toLocaleString('en-IN')}) via WhatsApp`}
                    </span>
                  </button>
                  <div className="flex items-center justify-center gap-2 text-[10px] text-slate-500 mt-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>100% Secure Checkout &bull; Instant Printable 18% GST Tax Invoice</span>
                  </div>
                </div>
              </form>
            ) : (
              /* Order Confirmed + Immediate Printable Invoice Bill Summary */
              <div className="py-4 overflow-y-auto space-y-5 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    Invoice / Order ID: #{placedOrder.id}
                  </span>
                  <h3 className="text-2xl font-black text-slate-900">Order Placed &amp; Bill Ready!</h3>
                  <p className="text-xs text-slate-600 max-w-md mx-auto">
                    Your order for <strong>{placedOrder.totalPieces.toLocaleString('en-IN')} Pieces</strong> has been recorded. Your official 18% GST Tax Invoice is ready below.
                  </p>
                </div>

                {/* Inline Mini Tax Bill Receipt */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left text-xs space-y-2.5">
                  <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                    <span className="font-black text-slate-900 uppercase">Tax Invoice Summary</span>
                    <span className="font-mono font-bold text-amber-800">#{placedOrder.id}</span>
                  </div>
                  <div className="space-y-1 text-slate-600">
                    <div>
                      <strong className="text-slate-900">Customer:</strong> {placedOrder.customerName} ({placedOrder.countryCode} {placedOrder.phone})
                    </div>
                    <div>
                      <strong className="text-slate-900">Address:</strong> {placedOrder.address}, {placedOrder.city}, {placedOrder.state} - {placedOrder.pincode}
                    </div>
                  </div>
                  <div className="border-t border-slate-200 pt-2 space-y-1">
                    {placedOrder.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between">
                        <span className="text-slate-700">
                          {it.name} ({it.quantity} pcs)
                        </span>
                        <span className="font-mono font-bold">
                          ₹{(it.quantity * it.unitPrice).toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-slate-200 pt-2 space-y-1">
                    <div className="flex justify-between text-slate-600">
                      <span>Subtotal:</span>
                      <span className="font-mono">₹{placedOrder.subtotalAmount.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>GST (18%):</span>
                      <span className="font-mono">+ ₹{placedOrder.gstAmount.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-sm font-black text-slate-950 pt-1 border-t border-slate-300">
                      <span>Grand Total Paid / Billed:</span>
                      <span className="font-mono text-amber-800">₹{placedOrder.totalAmount.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-1">
                  <button
                    onClick={() => setShowBillModal(true)}
                    className="flex-1 py-3 px-5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>View &amp; Print Full GST Bill</span>
                  </button>
                  <Link
                    href="/track-order"
                    onClick={() => {
                      setIsCheckoutOpen(false);
                      setPlacedOrder(null);
                    }}
                    className="py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center"
                  >
                    Track Order Status
                  </Link>
                  <button
                    onClick={() => {
                      setIsCheckoutOpen(false);
                      setPlacedOrder(null);
                    }}
                    className="py-3 px-5 rounded-xl bg-slate-900 text-white font-bold text-xs cursor-pointer hover:bg-slate-800"
                  >
                    Back to Store
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {showBillModal && (
        <InvoiceBillModal
          order={placedOrder}
          onClose={() => {
            setShowBillModal(false);
          }}
        />
      )}
    </>
  );
}
