'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import QuoteModal from '@/components/QuoteModal';
import InvoiceBillModal from '@/components/InvoiceBillModal';
import { useOrders } from '@/contexts/OrderContext';
import { Order } from '@/data/initialOrders';
import {
  Search,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  Printer,
  RefreshCw,
  MessageSquare,
  MapPin,
  CreditCard,
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/products';

const STATUS_STEPS: Order['orderStatus'][] = [
  'New Order',
  'In Production',
  'Dispatched (Bilty)',
  'Delivered',
];

export default function TrackOrderPage() {
  const { orders, refreshOrders, isSyncing } = useOrders();
  const [query, setQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [billOrder, setBillOrder] = useState<Order | null>(null);

  const normalizedQuery = query.trim().toLowerCase().replace(/^#/, '');

  const matchingOrders = hasSearched && normalizedQuery
    ? orders.filter((o) => {
        const cleanOrderId = o.id.toLowerCase().replace(/^#/, '');
        const cleanPhone = o.phone.replace(/[^0-9]/g, '');
        const cleanQueryDigits = normalizedQuery.replace(/[^0-9]/g, '');
        return (
          cleanOrderId.includes(normalizedQuery) ||
          (cleanQueryDigits.length >= 4 && cleanPhone.includes(cleanQueryDigits)) ||
          (o.email && o.email.toLowerCase() === normalizedQuery)
        );
      })
    : [];

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setHasSearched(true);
    await refreshOrders();
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <Navbar onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Header & Search Card */}
      <section className="bg-white border-b border-slate-200 py-12 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider border border-amber-300">
            <Truck className="w-3.5 h-3.5 text-amber-700" />
            <span>Live Order Tracking &amp; GST Invoices</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-950">
            Track Your Order Status &amp; Download Bill
          </h1>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            Enter your <strong>Order ID</strong> (e.g. <span className="font-mono font-bold">PTB-1234</span> or{' '}
            <span className="font-mono font-bold">STE-2147</span>) or your registered <strong>Mobile Number</strong> to see live production &amp; dispatch status and print your GST Tax Invoice.
          </p>

          <form onSubmit={handleSearch} className="max-w-xl mx-auto pt-2 flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                placeholder="Enter Order ID (e.g. PTB-1234) or Phone Number..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-amber-600"
              />
            </div>
            <button
              type="submit"
              disabled={isSyncing}
              className="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Checking...' : 'Check Status'}</span>
            </button>
          </form>
        </div>
      </section>

      {/* Results Area */}
      <section className="py-10 px-4 flex-1 max-w-4xl mx-auto w-full space-y-6">
        {!hasSearched ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center space-y-3 shadow-sm">
            <Package className="w-12 h-12 text-amber-600 mx-auto" />
            <h2 className="text-lg font-black text-slate-900">Real-Time Order Progress</h2>
            <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
              Track your custom paper tube manufacturing stages (<strong>New Order &rarr; In Production &rarr; Dispatched via Bilty &rarr; Delivered</strong>) and print your 18% GST Tax Bill anytime.
            </p>
          </div>
        ) : matchingOrders.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center space-y-4 shadow-sm">
            <Clock className="w-12 h-12 text-slate-300 mx-auto" />
            <div className="space-y-1">
              <h3 className="text-lg font-black text-slate-900">No Matching Order Found</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                We couldn&apos;t find an order matching &ldquo;{query}&rdquo;. Please verify your Order ID or mobile number, or contact Kabir on WhatsApp for immediate assistance.
              </p>
            </div>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                `Hello Kabir, I would like to check the status of my order (${query}).`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Ask Kabir on WhatsApp (7007832410)</span>
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {matchingOrders.map((order) => {
              const currentStepIdx = Math.max(0, STATUS_STEPS.indexOf(order.orderStatus));

              return (
                <div
                  key={order.id}
                  className="bg-white rounded-3xl border border-slate-200 shadow-md overflow-hidden"
                >
                  {/* Top Order Banner */}
                  <div className="p-5 sm:p-6 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-black text-lg text-amber-400">#{order.id}</span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                          {order.orderStatus}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-0.5">
                        Customer: <strong>{order.customerName}</strong> &bull; Placed on {order.createdAt}
                      </p>
                    </div>

                    <button
                      onClick={() => setBillOrder(order)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs uppercase tracking-wider shadow cursor-pointer"
                    >
                      <Printer className="w-4 h-4" />
                      <span>View &amp; Download PDF Bill</span>
                    </button>
                  </div>

                  <div className="p-5 sm:p-6 space-y-6">
                    {/* Visual 4-Step Order Progress Stepper */}
                    <div className="space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Live Order Progress
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {STATUS_STEPS.map((step, idx) => {
                          const completed = idx <= currentStepIdx;
                          const active = idx === currentStepIdx;
                          return (
                            <div
                              key={step}
                              className={`p-3 rounded-2xl border text-xs flex items-center gap-2 ${
                                active
                                  ? 'bg-amber-50 border-amber-500 text-amber-950 font-black shadow-sm'
                                  : completed
                                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold'
                                  : 'bg-slate-50 border-slate-200 text-slate-400'
                              }`}
                            >
                              <CheckCircle2
                                className={`w-4 h-4 shrink-0 ${
                                  active
                                    ? 'text-amber-600'
                                    : completed
                                    ? 'text-emerald-600'
                                    : 'text-slate-300'
                                }`}
                              />
                              <span>{step}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Dispatch / Bilty & Payment Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                        <div className="font-bold text-slate-800 flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-amber-600" />
                          <span>Delivery &amp; Dispatch Details</span>
                        </div>
                        <div className="text-slate-600">
                          {order.address}, {order.city}, {order.state} - {order.pincode}
                        </div>
                        {(order.biltyNumber || order.shippingPartner || order.transporterName || order.dispatchAttachment) ? (
                          <div className="pt-2 border-t border-slate-200 space-y-1.5">
                            {(order.shippingPartner || order.transporterName) && (
                              <div className="text-slate-800 font-bold">
                                Shipping Partner: <span className="text-amber-800">{order.shippingPartner || order.transporterName}</span>
                              </div>
                            )}
                            {order.biltyNumber && (
                              <div className="font-bold text-emerald-800">
                                Bilty / Tracking No: <span className="font-mono">{order.biltyNumber}</span>
                              </div>
                            )}
                            <div className="flex flex-wrap gap-2 pt-1">
                              {order.trackingUrl && (
                                <a
                                  href={order.trackingUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-[11px]"
                                >
                                  Track Live Shipment &rarr;
                                </a>
                              )}
                              {order.dispatchAttachment && (
                                <a
                                  href={order.dispatchAttachment}
                                  download={order.dispatchAttachmentName || `shipping-receipt-${order.id}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px]"
                                >
                                  Download Attached Receipt / Bilty
                                </a>
                              )}
                            </div>
                          </div>
                        ) : (
                          <div className="pt-1 text-slate-500">
                            Shipping partner &amp; Bilty / LR details will appear once dispatched from our Kanpur plant.
                          </div>
                        )}
                      </div>

                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                        <div className="font-bold text-slate-800 flex items-center gap-1.5">
                          <CreditCard className="w-4 h-4 text-emerald-600" />
                          <span>Payment &amp; 18% GST Summary</span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                          <span>Payment Mode ({order.paymentMethod}):</span>
                          <span className="font-bold text-emerald-700">{order.paymentStatus}</span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                          <span>Total Pieces:</span>
                          <span className="font-bold">{order.totalPieces.toLocaleString('en-IN')} Pcs</span>
                        </div>
                        <div className="flex justify-between font-black text-slate-950 pt-1 border-t border-slate-200">
                          <span>Grand Total (Incl. 18% GST):</span>
                          <span className="font-mono text-amber-800">
                            ₹{Number(order.totalAmount || 0).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Items List */}
                    <div className="space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Ordered Packaging Boxes
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {order.items.map((it, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex justify-between items-center text-xs"
                          >
                            <div>
                              <div className="font-bold text-slate-900">{it.name}</div>
                              <div className="text-[11px] text-slate-500">{it.size}</div>
                            </div>
                            <div className="text-right font-mono font-bold text-slate-800">
                              {it.quantity} pcs &times; ₹{it.unitPrice}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <Footer />
      <FloatingWhatsApp />
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
      <InvoiceBillModal order={billOrder} onClose={() => setBillOrder(null)} />
    </main>
  );
}
