'use client';

import React, { useState } from 'react';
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
import { useCart, MIN_ORDER_QUANTITY } from '@/contexts/CartContext';
import { useOrders } from '@/contexts/OrderContext';
import { Order } from '@/data/initialOrders';
import { OrderInvoiceContent } from '@/components/OrderInvoiceModal';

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
    subtotal,
    gstAmount,
    grandTotal,
    isCheckoutOpen,
    setIsCheckoutOpen,
    clearCart,
    triggerMoqAlert,
    lastPlacedOrder,
    setLastPlacedOrder,
  } = useCart();
  const { addOrder, updatePaymentStatus } = useOrders();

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
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  if (!isCheckoutOpen) return null;

  const activeOrderView = completedOrder || (items.length === 0 ? lastPlacedOrder : null);
  const totalPieces = items.reduce((sum, i) => sum + i.quantity, 0);

  const handleClose = () => {
    setCompletedOrder(null);
    setErrorMessage('');
    setIsCheckoutOpen(false);
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Enforce Minimum Order Quantity (500 Pcs)
    if (totalPieces < MIN_ORDER_QUANTITY) {
      triggerMoqAlert(totalPieces);
      return;
    }

    if (!termsAccepted) {
      setErrorMessage('Please accept the Terms & Conditions to confirm your order.');
      return;
    }

    setIsProcessing(true);

    // Format WhatsApp summary
    const orderItemsSummary = items
      .map(
        (it) =>
          `• ${it.name} (${it.size}) - Qty: ${it.quantity} Pcs @ ₹${it.unitPrice}/pc = ₹${(
            it.quantity * it.unitPrice
          ).toLocaleString('en-IN')}`
      )
      .join('\n');

    const baseOrderPayload = {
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
      subtotalAmount: subtotal,
      gstRate: 18,
      gstAmount,
      totalAmount: grandTotal,
      paymentMethod: (paymentMethod === 'razorpay' ? 'Razorpay' : 'WhatsApp / Bank Transfer') as Order['paymentMethod'],
      paymentStatus: 'Pending Verification' as Order['paymentStatus'],
      orderStatus: 'New Order' as Order['orderStatus'],
    };

    const createdOrder = addOrder(baseOrderPayload);

    const whatsappMessage = `*NEW ONLINE ORDER: #${createdOrder.id} (PAPER TUBE BOXES)*
--------------------------------------
Customer: ${formData.name}
Phone: ${formData.phone}
Address: ${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}
GSTIN: ${formData.gstin || 'Unregistered'}
--------------------------------------
Order Items:
${orderItemsSummary}
--------------------------------------
Total Pieces: ${totalPieces.toLocaleString('en-IN')} Pcs
Subtotal: ₹${subtotal.toLocaleString('en-IN')}
GST (18%): ₹${gstAmount.toLocaleString('en-IN')}
Grand Total (Incl. GST): ₹${grandTotal.toLocaleString('en-IN')}
Payment Mode: ${paymentMethod === 'razorpay' ? 'Razorpay Live Payment' : 'Direct Invoice Request (100% Advance)'}
--------------------------------------
Please confirm proforma invoice & dispatch schedule.`;

    const waUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    // Handle Razorpay Gateway
    if (paymentMethod === 'razorpay') {
      try {
        const sdkLoaded = await loadRazorpaySDK();
        if (!sdkLoaded) {
          throw new Error('Unable to load Razorpay payment gateway. Please check your internet connection.');
        }

        const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_live_TniNbd9ZrWTk6u';

        let serverOrderId: string | undefined;
        try {
          const apiRes = await fetch('/api/razorpay/create-order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              amount: grandTotal,
              receipt: `rcpt_${createdOrder.id}`,
              notes: {
                orderId: createdOrder.id,
                customer: formData.name,
                phone: formData.phone,
                company: 'Paper Tube Boxes',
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
          description: `Paper Tube Packaging Order #${createdOrder.id} (Incl. 18% GST)`,
          image: '/images/logo-ptb.jpg',
          order_id: serverOrderId,
          handler: function (response: any) {
            confetti({ particleCount: 130, spread: 80 });
            updatePaymentStatus(createdOrder.id, 'Paid');
            const finalPaidOrder: Order = {
              ...createdOrder,
              paymentStatus: 'Paid',
              razorpayPaymentId: response.razorpay_payment_id,
              razorpayOrderId: response.razorpay_order_id,
            };
            setCompletedOrder(finalPaidOrder);
            setLastPlacedOrder(finalPaidOrder);
            clearCart();
            setIsProcessing(false);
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
        setErrorMessage(err.message || 'Payment service error. Please use WhatsApp / Invoice Checkout.');
        setIsProcessing(false);
        return;
      }
    }

    // WhatsApp / Direct Invoice Order Confirmation
    setTimeout(() => {
      confetti({ particleCount: 100, spread: 70 });
      setCompletedOrder(createdOrder);
      setLastPlacedOrder(createdOrder);
      clearCart();
      setIsProcessing(false);
      window.open(waUrl, '_blank');
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 print:p-0 print:bg-white print:static">
      <div
        className={`relative w-full bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden p-5 sm:p-8 max-h-[94vh] flex flex-col animate-in zoom-in-95 duration-200 print:max-h-none print:shadow-none print:border-0 print:p-0 ${
          activeOrderView ? 'max-w-3xl' : 'max-w-xl'
        }`}
      >
        <button
          onClick={handleClose}
          aria-label="Close checkout"
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 cursor-pointer print:hidden z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {!activeOrderView ? (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 overflow-y-auto space-y-5 pr-1">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
                <CreditCard className="w-3.5 h-3.5 text-amber-700" />
                <span>Secure Checkout &bull; 18% GST Included</span>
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

            {/* Minimum Quantity Warning if < 500 */}
            {totalPieces < MIN_ORDER_QUANTITY && (
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs flex items-center justify-between gap-2">
                <span>
                  Minimum order quantity is <strong>{MIN_ORDER_QUANTITY} pieces</strong>. Current total:{' '}
                  <strong>{totalPieces} pcs</strong>.
                </span>
                <button
                  type="button"
                  onClick={() => triggerMoqAlert(totalPieces)}
                  className="px-3 py-1 rounded-lg bg-amber-600 text-white font-bold text-[11px] shrink-0 cursor-pointer"
                >
                  Details
                </button>
              </div>
            )}

            {/* Order Summary with 18% GST Breakdown */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between font-bold text-slate-800">
                <span>Items in Order:</span>
                <span>
                  {items.length} Product Types ({totalPieces.toLocaleString('en-IN')} Pcs)
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Subtotal (Taxable Value):</span>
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
              <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
                <span>Grand Total (Incl. 18% GST):</span>
                <span className="text-amber-700 text-xl">
                  ₹{grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="text-[11px] text-slate-500">
                * 100% advance payment required to begin production. Transport / Bilty extra at actuals.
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Email Address (Optional)</label>
                  <input
                    type="email"
                    placeholder="billing@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Customer GSTIN (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. 09AFKFS1564E1ZT"
                    value={formData.gstin}
                    onChange={(e) => setFormData({ ...formData, gstin: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600 uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Full Factory / Delivery Address *</label>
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
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-bold uppercase text-slate-800 tracking-wider">
                2. Select Payment Mode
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
                    <span className="font-bold text-xs text-slate-900">WhatsApp Invoice</span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">Direct proforma bill with Kabir</p>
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
                  of Paper Tube Boxes (100% advance payment, 10–15 working days lead time, 7-day defect return policy, Kanpur jurisdiction).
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
                    : `Place Order & Generate Bill (₹${grandTotal.toLocaleString('en-IN')})`}
                </span>
              </button>
              <div className="flex items-center justify-center gap-2 text-[10px] text-slate-500 mt-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>100% Secure Razorpay Gateway &bull; Instant GST Tax Invoice Generated</span>
              </div>
            </div>
          </form>
        ) : (
          /* Order Placed Successfully + Full Printable Order Bill / Tax Invoice */
          <div className="flex-1 overflow-y-auto space-y-5 pr-1 print:overflow-visible">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-emerald-50 border border-emerald-200 rounded-2xl p-4 print:hidden">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider">
                    Order Confirmed &bull; #{activeOrderView.id}
                  </div>
                  <h3 className="text-lg font-black text-slate-900">Your Order Bill is Ready!</h3>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-wider shadow-sm cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save PDF Bill</span>
                </button>
              </div>
            </div>

            {/* Full Official GST Tax Invoice / Bill */}
            <OrderInvoiceContent order={activeOrderView} compact />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 print:hidden">
              <div className="text-xs text-slate-500 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-amber-700" />
                <span>Copy saved in Admin Dashboard for Sales Lead Kabir (+91 7007832410).</span>
              </div>
              <button
                onClick={handleClose}
                className="px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs cursor-pointer hover:bg-slate-800"
              >
                Close &amp; Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
