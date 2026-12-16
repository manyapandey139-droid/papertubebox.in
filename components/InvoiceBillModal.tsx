'use client';

import React from 'react';
import Image from 'next/image';
import { X, Printer, CheckCircle2, ShieldCheck, Building2 } from 'lucide-react';
import { Order } from '@/data/initialOrders';
import { COMPANY_INFO } from '@/data/products';

interface InvoiceBillModalProps {
  order: Order | null;
  onClose: () => void;
}

export default function InvoiceBillModal({ order, onClose }: InvoiceBillModalProps) {
  if (!order) return null;

  const subtotal =
    typeof order.subtotalAmount === 'number'
      ? order.subtotalAmount
      : Math.round(order.items.reduce((s, it) => s + it.unitPrice * it.quantity, 0));

  const gstRate = order.gstRate || 18;
  const gstAmount =
    typeof order.gstAmount === 'number' ? order.gstAmount : Math.round(subtotal * (gstRate / 100));
  const grandTotal = order.totalAmount || subtotal + gstAmount;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:bg-white print:p-0 print:static">
      <div className="relative max-w-3xl w-full bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[94vh] print:max-h-none print:shadow-none print:border-0 print:rounded-none">
        {/* Top Action Bar (Hidden when printing) */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span className="font-black text-sm text-slate-900">
              Official Tax Invoice / Order Bill — #{order.id}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs cursor-pointer shadow-sm"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF Bill</span>
            </button>
            <button
              onClick={onClose}
              aria-label="Close invoice"
              className="p-2 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Invoice Content */}
        <div id="printable-tax-invoice" className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-900 bg-white">
          {/* Seller Header */}
          <div className="flex flex-col sm:flex-row justify-between gap-4 border-b-2 border-slate-900 pb-5">
            <div className="flex items-start gap-3.5">
              <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-slate-200 bg-white shrink-0">
                <Image src="/images/logo-ptb.jpg" alt="Paper Tube Boxes Logo" fill className="object-contain" />
              </div>
              <div className="space-y-0.5">
                <h2 className="text-xl font-black tracking-tight text-slate-950 uppercase">
                  PAPER TUBE BOXES
                </h2>
                <p className="text-[11px] font-bold text-amber-800">
                  papertubeboxes.in &bull; Direct Packaging Manufacturer
                </p>
                <p className="text-[11px] text-slate-600">
                  {COMPANY_INFO.address.line1}, {COMPANY_INFO.address.locality}, {COMPANY_INFO.address.city},{' '}
                  {COMPANY_INFO.address.state} - {COMPANY_INFO.address.pincode}
                </p>
                <p className="text-[11px] font-bold text-slate-800">
                  Seller GSTIN: <span className="font-mono">{COMPANY_INFO.gstin}</span> &bull; Support: {COMPANY_INFO.phonePrimary}
                </p>
              </div>
            </div>

            <div className="sm:text-right space-y-1 shrink-0">
              <div className="inline-block px-3 py-1 rounded-lg bg-slate-900 text-white text-xs font-black uppercase tracking-wider">
                TAX INVOICE
              </div>
              <div className="text-xs font-bold text-slate-900 pt-1">
                Invoice / Order No: <span className="font-mono text-amber-800">#{order.id}</span>
              </div>
              <div className="text-[11px] text-slate-500">Date: {order.createdAt}</div>
              <div className="text-[11px] font-bold text-emerald-700">
                Status: {order.paymentStatus} ({order.paymentMethod})
              </div>
              {order.razorpayPaymentId && (
                <div className="text-[10px] font-mono text-slate-500">
                  Txn ID: {order.razorpayPaymentId}
                </div>
              )}
            </div>
          </div>

          {/* Customer Billing & Shipping Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
            <div className="space-y-1">
              <div className="text-[10px] font-black uppercase tracking-wider text-slate-500 flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 text-amber-700" />
                <span>Billed &amp; Shipped To:</span>
              </div>
              <div className="text-sm font-black text-slate-950">{order.customerName}</div>
              <div className="text-slate-700 font-semibold">
                Phone: {order.countryCode ? `${order.countryCode} ` : ''}{order.phone}
              </div>
              {order.email && <div className="text-slate-600">Email: {order.email}</div>}
              <div className="text-slate-700 leading-relaxed">
                {order.address}, {order.city}, {order.state} - {order.pincode}
              </div>
              <div className="text-slate-800 font-bold pt-0.5">
                Buyer GSTIN: <span className="font-mono">{order.gstin || 'Unregistered / B2C'}</span>
              </div>
            </div>

            <div className="space-y-1 sm:text-right">
              <div className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                Dispatch &amp; Pricing Tier
              </div>
              <div className="font-bold text-slate-900">
                {order.pricingRegion === 'export' ? 'International Export Pricing' : 'India Domestic (+91) Pricing'}
              </div>
              <div className="text-slate-600">Place of Supply: {order.state || 'Uttar Pradesh'}</div>
              <div className="text-slate-600">Order Status: {order.orderStatus}</div>
              <div className="text-slate-600">Total Pieces: {order.totalPieces.toLocaleString('en-IN')} Pcs</div>
              {order.biltyNumber && (
                <div className="text-amber-800 font-bold">
                  LR/Bilty: {order.biltyNumber} ({order.transporterName || 'Transporter'})
                </div>
              )}
            </div>
          </div>

          {/* Line Items Table */}
          <div className="overflow-x-auto border border-slate-200 rounded-2xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-white uppercase text-[10px] font-bold">
                <tr>
                  <th className="py-2.5 px-3">#</th>
                  <th className="py-2.5 px-3">Item Description &amp; Specs</th>
                  <th className="py-2.5 px-3 text-center">HSN</th>
                  <th className="py-2.5 px-3 text-right">Qty (Pcs)</th>
                  <th className="py-2.5 px-3 text-right">Rate (₹)</th>
                  <th className="py-2.5 px-3 text-right">Taxable Value (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {order.items.map((item, idx) => (
                  <tr key={idx}>
                    <td className="py-3 px-3 font-mono text-slate-500">{idx + 1}</td>
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-950">{item.name}</div>
                      <div className="text-[11px] text-slate-500">
                        Size: {item.size}
                        {item.finish ? ` • ${item.finish}` : ''}
                        {item.lid ? ` • ${item.lid}` : ''}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-center font-mono text-slate-600">4819</td>
                    <td className="py-3 px-3 text-right font-bold">{Number(item.quantity || 0).toLocaleString('en-IN')}</td>
                    <td className="py-3 px-3 text-right font-mono">₹{Number(item.unitPrice || 0).toFixed(2)}</td>
                    <td className="py-3 px-3 text-right font-black font-mono text-slate-950">
                      ₹{(Number(item.quantity || 0) * Number(item.unitPrice || 0)).toLocaleString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* GST Totals Summary */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 pt-2">
            <div className="text-[11px] text-slate-500 space-y-1 max-w-sm">
              <div className="font-bold text-slate-800 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Terms &amp; Declaration:</span>
              </div>
              <p>1. 100% advance confirmed. Standard manufacturing lead time: 10–15 working days.</p>
              <p>2. Transportation / Bilty freight charges apply ex-factory Kanpur.</p>
              <p>3. Subject to Kanpur, Uttar Pradesh jurisdiction only.</p>
            </div>

            <div className="w-full sm:w-72 bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal (Taxable):</span>
                <span className="font-mono font-bold text-slate-900">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-slate-700">
                <span>GST ({gstRate}%):</span>
                <span className="font-mono font-bold text-slate-900">
                  + ₹{gstAmount.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-base font-black text-slate-950 pt-2 border-t border-slate-300">
                <span>Grand Total (INR):</span>
                <span className="font-mono text-amber-800">₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          {/* Computer Generated Note */}
          <div className="pt-4 border-t border-slate-200 text-center text-[10px] text-slate-400">
            This is a computer-generated GST Tax Invoice issued by Paper Tube Boxes (papertubeboxes.in), Kanpur, India.
          </div>
        </div>
      </div>
    </div>
  );
}
