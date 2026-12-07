'use client';

import React from 'react';
import Image from 'next/image';
import { X, Printer, CheckCircle2, FileText, ShieldCheck, Building2 } from 'lucide-react';
import { Order } from '@/data/initialOrders';
import { COMPANY_INFO } from '@/data/products';

interface OrderInvoiceContentProps {
  order: Order;
  compact?: boolean;
}

export function OrderInvoiceContent({ order, compact = false }: OrderInvoiceContentProps) {
  const subtotal =
    typeof order.subtotalAmount === 'number'
      ? order.subtotalAmount
      : order.items.reduce((sum, it) => sum + it.unitPrice * it.quantity, 0);
  const gstAmount =
    typeof order.gstAmount === 'number' ? order.gstAmount : Number((subtotal * 0.18).toFixed(2));
  const grandTotal =
    typeof order.totalAmount === 'number' ? order.totalAmount : Number((subtotal + gstAmount).toFixed(2));

  const isSameState = (order.state || '').trim().toLowerCase().includes('uttar pradesh') || (order.state || '').trim().toLowerCase() === 'up';
  const halfGst = Number((gstAmount / 2).toFixed(2));

  return (
    <div id="printable-invoice" className={`bg-white text-slate-900 rounded-2xl border border-slate-200 ${compact ? 'p-4 sm:p-6' : 'p-6 sm:p-8'} space-y-5 text-left`}>
      {/* Invoice Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b-2 border-slate-900 pb-4">
        <div className="flex items-start gap-3">
          <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-slate-200 bg-white p-0.5 shrink-0">
            <Image src="/images/logo-ptb.jpg" alt="Paper Tube Boxes" fill className="object-contain" />
          </div>
          <div>
            <h4 className="font-black text-lg text-slate-950 tracking-tight">PAPER TUBE BOXES</h4>
            <p className="text-[11px] font-bold text-amber-800">{COMPANY_INFO.website}</p>
            <p className="text-[11px] text-slate-600 leading-snug max-w-xs mt-0.5">
              {COMPANY_INFO.address.line1}, {COMPANY_INFO.address.locality}, {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} - {COMPANY_INFO.address.pincode}
            </p>
            <p className="text-[11px] text-slate-700 font-semibold mt-0.5">
              GSTIN: <span className="font-mono">{COMPANY_INFO.gstin}</span> &bull; Ph: {COMPANY_INFO.phonePrimary}
            </p>
          </div>
        </div>

        <div className="sm:text-right space-y-1">
          <span className="inline-block px-3 py-1 rounded-lg bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest">
            TAX INVOICE / ORDER BILL
          </span>
          <div className="text-sm font-black font-mono text-slate-950 pt-1">Invoice #{order.id}</div>
          <div className="text-[11px] text-slate-500">Date: {order.createdAt}</div>
          <div>
            <span
              className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                order.paymentStatus === 'Paid'
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  : 'bg-amber-100 text-amber-800 border border-amber-300'
              }`}
            >
              <CheckCircle2 className="w-3 h-3" />
              <span>{order.paymentStatus}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Customer & Payment Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <div className="text-[10px] font-black uppercase tracking-wider text-slate-500 flex items-center gap-1">
            <Building2 className="w-3 h-3 text-amber-700" />
            <span>Billed &amp; Shipped To (Customer Details)</span>
          </div>
          <div className="font-black text-slate-950 text-sm">{order.customerName}</div>
          <div className="text-slate-700">Phone: <span className="font-mono font-semibold">{order.phone}</span></div>
          {order.email && <div className="text-slate-700">Email: {order.email}</div>}
          <div className="text-slate-600 leading-snug">
            {order.address}, {order.city}, {order.state} - {order.pincode}
          </div>
          <div className="text-[11px] font-bold text-slate-800 pt-0.5">
            Customer GSTIN: <span className="font-mono">{order.gstin || 'Unregistered / B2C'}</span>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <div className="text-[10px] font-black uppercase tracking-wider text-slate-500">
            Payment &amp; Dispatch Details
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Payment Mode:</span>
            <span className="font-bold text-slate-900">{order.paymentMethod}</span>
          </div>
          {order.razorpayPaymentId && (
            <div className="flex justify-between">
              <span className="text-slate-500">Payment Ref ID:</span>
              <span className="font-mono font-bold text-emerald-700">{order.razorpayPaymentId}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-slate-500">Order Status:</span>
            <span className="font-bold text-slate-900">{order.orderStatus}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Total Pieces:</span>
            <span className="font-bold text-slate-900">{order.totalPieces.toLocaleString('en-IN')} Pcs</span>
          </div>
          {order.biltyNumber && (
            <div className="flex justify-between">
              <span className="text-slate-500">Bilty / LR No:</span>
              <span className="font-mono font-bold text-amber-800">{order.biltyNumber} ({order.transporterName || 'Transport'})</span>
            </div>
          )}
        </div>
      </div>

      {/* Itemized Table */}
      <div className="overflow-x-auto border border-slate-200 rounded-xl">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-100 text-slate-700 uppercase text-[10px] font-bold border-b border-slate-200">
            <tr>
              <th className="py-2.5 px-3">#</th>
              <th className="py-2.5 px-3">Product Description</th>
              <th className="py-2.5 px-3 text-right">Qty (Pcs)</th>
              <th className="py-2.5 px-3 text-right">Rate/Pc</th>
              <th className="py-2.5 px-3 text-right">Taxable Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {order.items.map((item, idx) => (
              <tr key={idx}>
                <td className="py-2.5 px-3 text-slate-500 font-semibold">{idx + 1}</td>
                <td className="py-2.5 px-3">
                  <div className="font-bold text-slate-900">{item.name}</div>
                  <div className="text-[10px] text-slate-500">
                    {item.size}
                    {item.finish ? ` • ${item.finish}` : ''}
                    {item.lid ? ` • ${item.lid}` : ''}
                  </div>
                </td>
                <td className="py-2.5 px-3 text-right font-semibold text-slate-800">
                  {item.quantity.toLocaleString('en-IN')}
                </td>
                <td className="py-2.5 px-3 text-right font-mono text-slate-700">
                  ₹{item.unitPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
                <td className="py-2.5 px-3 text-right font-mono font-bold text-slate-900">
                  ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* GST & Total Breakdown */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pt-1">
        <div className="text-[10px] text-slate-500 space-y-1 max-w-xs">
          <div className="font-bold text-slate-700 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Terms &amp; Declaration</span>
          </div>
          <p>
            1. 100% advance payment confirmed. 2. Production time: 10–15 working days. 3. Subject to Kanpur, Uttar Pradesh jurisdiction only.
          </p>
        </div>

        <div className="w-full sm:w-72 bg-slate-50 rounded-xl border border-slate-200 p-3.5 space-y-1.5 text-xs">
          <div className="flex justify-between text-slate-600">
            <span>Subtotal (Taxable):</span>
            <span className="font-mono font-bold text-slate-900">
              ₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          {isSameState ? (
            <>
              <div className="flex justify-between text-slate-600">
                <span>CGST (9%):</span>
                <span className="font-mono font-semibold text-slate-800">
                  ₹{halfGst.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>SGST (9%):</span>
                <span className="font-mono font-semibold text-slate-800">
                  ₹{halfGst.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </>
          ) : (
            <div className="flex justify-between text-slate-600">
              <span>IGST (18%):</span>
              <span className="font-mono font-semibold text-slate-800">
                ₹{gstAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          )}

          <div className="flex justify-between text-slate-700 font-bold border-t border-slate-200 pt-1.5">
            <span>Total GST (18%):</span>
            <span className="font-mono">
              ₹{gstAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="flex justify-between text-sm font-black text-slate-950 border-t-2 border-slate-900 pt-2">
            <span>Grand Total:</span>
            <span className="font-mono text-amber-700 text-base">
              ₹{grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div className="text-center text-[10px] text-slate-400 border-t border-slate-100 pt-3">
        This is a computer-generated GST Tax Invoice from Paper Tube Boxes (papertubeboxes.in).
      </div>
    </div>
  );
}

interface OrderInvoiceModalProps {
  order: Order | null;
  onClose: () => void;
}

export default function OrderInvoiceModal({ order, onClose }: OrderInvoiceModalProps) {
  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 print:p-0 print:bg-white print:static">
      <div className="relative max-w-3xl w-full bg-slate-50 rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh] print:max-h-none print:shadow-none print:border-0 print:rounded-none print:bg-white">
        {/* Top Modal Controls (hidden on print) */}
        <div className="p-4 sm:p-5 bg-white border-b border-slate-200 flex items-center justify-between gap-3 print:hidden">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-amber-700" />
            <div>
              <h3 className="font-black text-base text-slate-900">Official Order Bill / Tax Invoice</h3>
              <p className="text-[11px] text-slate-500">Order #{order.id} &bull; Includes 18% GST</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-wider shadow-sm cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF Bill</span>
            </button>
            <button
              onClick={onClose}
              aria-label="Close invoice"
              className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Invoice Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 print:p-0 print:overflow-visible">
          <OrderInvoiceContent order={order} />
        </div>
      </div>
    </div>
  );
}
