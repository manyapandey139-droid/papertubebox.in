'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { X, Printer, CheckCircle2, Download, Loader2 } from 'lucide-react';
import { Order } from '@/data/initialOrders';
import { COMPANY_INFO } from '@/data/products';
import { downloadInvoicePdf } from '@/lib/generateInvoicePdf';

interface InvoiceBillModalProps {
  order: Order | null;
  onClose: () => void;
}

export default function InvoiceBillModal({ order, onClose }: InvoiceBillModalProps) {
  const [billFormat, setBillFormat] = useState<'3x5' | 'a4'>('3x5');
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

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

  const handleDownloadPdf = async () => {
    if (isDownloadingPdf) return;
    setIsDownloadingPdf(true);
    try {
      await downloadInvoicePdf(order, billFormat);
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:bg-white print:p-0 print:static">
      <div
        className={`relative w-full bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[94vh] print:max-h-none print:shadow-none print:border-0 print:rounded-none ${
          billFormat === '3x5' ? 'max-w-md' : 'max-w-3xl'
        }`}
      >
        {/* Top Action Bar (Hidden when printing) */}
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 print:hidden">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span className="font-black text-xs text-slate-900">
              Bill #{order.id} ({billFormat === '3x5' ? '3 × 5 Inch' : 'A4'})
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="inline-flex rounded-lg bg-slate-200 p-0.5 text-[10px] font-bold">
              <button
                type="button"
                onClick={() => setBillFormat('3x5')}
                className={`px-2 py-1 rounded-md cursor-pointer ${
                  billFormat === '3x5' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                3×5&quot; Bill
              </button>
              <button
                type="button"
                onClick={() => setBillFormat('a4')}
                className={`px-2 py-1 rounded-md cursor-pointer ${
                  billFormat === 'a4' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                A4 View
              </button>
            </div>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isDownloadingPdf}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold text-xs cursor-pointer shadow-sm transition-colors"
            >
              {isDownloadingPdf ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>{isDownloadingPdf ? 'Generating...' : 'Download PDF'}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs cursor-pointer shadow-sm"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print {billFormat === '3x5' ? '3×5' : 'A4'}</span>
            </button>
            <button
              onClick={onClose}
              aria-label="Close invoice"
              className="p-1.5 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Invoice Content */}
        <div className="overflow-y-auto p-4 bg-slate-100/70 flex justify-center print:p-0 print:bg-white">
          {billFormat === '3x5' ? (
            /* ==================== 3 x 5 INCH COMPACT THERMAL / SHIPPING BILL ==================== */
            <div
              id="printable-tax-invoice"
              style={{ width: '3in', minHeight: '5in' }}
              className="bg-white border border-slate-300 shadow-md p-3 text-slate-950 flex flex-col justify-between text-[10px] leading-tight font-sans print:shadow-none print:border-0"
            >
              <div className="space-y-2">
                {/* Brand Header */}
                <div className="flex items-center gap-2 border-b-2 border-slate-900 pb-2">
                  <div className="relative w-8 h-8 rounded-md overflow-hidden border border-slate-200 shrink-0">
                    <Image src="/images/logo-ptb.jpg" alt="Logo" fill className="object-contain" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-black text-[11px] tracking-tight uppercase truncate">
                      PAPER TUBE BOXES
                    </div>
                    <div className="text-[8px] font-bold text-slate-600">
                      papertubeboxes.in &bull; Kanpur, UP
                    </div>
                    <div className="text-[8px] font-mono font-bold text-slate-800">
                      GSTIN: {COMPANY_INFO.gstin}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="inline-block px-1.5 py-0.5 bg-slate-900 text-white font-black text-[8px] uppercase rounded">
                      TAX BILL
                    </span>
                    <div className="text-[8px] font-bold text-slate-700 mt-0.5">3&quot;×5&quot;</div>
                  </div>
                </div>

                {/* Invoice Meta */}
                <div className="flex justify-between text-[9px] border-b border-dashed border-slate-300 pb-1.5">
                  <div>
                    <div>
                      <strong>Bill No:</strong> <span className="font-mono font-bold">#{order.id}</span>
                    </div>
                    <div>
                      <strong>Date:</strong> {order.createdAt}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">
                      {order.paymentStatus} ({order.paymentMethod === 'Razorpay' ? 'Online' : 'Bank'})
                    </div>
                    <div>Status: {order.orderStatus}</div>
                  </div>
                </div>

                {/* Customer Info */}
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-1.5 space-y-0.5 text-[9px]">
                  <div className="font-black text-[8px] uppercase text-slate-500">Customer / Ship To:</div>
                  <div className="font-black text-[10px]">{order.customerName}</div>
                  <div className="font-mono font-bold">
                    Ph: {order.countryCode ? `${order.countryCode} ` : ''}
                    {order.phone}
                  </div>
                  <div className="text-slate-700 break-words">
                    {order.address}, {order.city}, {order.state} - {order.pincode}
                  </div>
                  {order.gstin && (
                    <div className="font-mono font-bold text-[8px]">Buyer GSTIN: {order.gstin}</div>
                  )}
                  {(order.shippingPartner || order.biltyNumber) && (
                    <div className="font-bold text-[8px] pt-0.5 border-t border-slate-200">
                      Ship: {order.shippingPartner || order.transporterName || 'Courier'}{' '}
                      {order.biltyNumber ? `| LR: ${order.biltyNumber}` : ''}
                    </div>
                  )}
                </div>

                {/* Compact Items Table */}
                <table className="w-full text-left border-collapse text-[8.5px]">
                  <thead>
                    <tr className="border-y border-slate-900 font-black uppercase">
                      <th className="py-1 pr-1">Item</th>
                      <th className="py-1 px-1 text-right">Qty</th>
                      <th className="py-1 px-1 text-right">Rate</th>
                      <th className="py-1 pl-1 text-right">Amt</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {order.items.map((item, idx) => (
                      <tr key={idx}>
                        <td className="py-1 pr-1 align-top">
                          <div className="font-bold leading-tight">{item.name}</div>
                          <div className="text-[7.5px] text-slate-500">{item.size}</div>
                        </td>
                        <td className="py-1 px-1 text-right font-bold align-top">
                          {Number(item.quantity || 0)}
                        </td>
                        <td className="py-1 px-1 text-right font-mono align-top">
                          ₹{Number(item.unitPrice || 0).toFixed(0)}
                        </td>
                        <td className="py-1 pl-1 text-right font-mono font-bold align-top">
                          ₹{(Number(item.quantity || 0) * Number(item.unitPrice || 0)).toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Bottom Totals & Footer */}
              <div className="pt-2 border-t-2 border-slate-900 space-y-1 mt-2">
                <div className="flex justify-between text-[9px]">
                  <span>Total Pcs: {order.totalPieces.toLocaleString('en-IN')}</span>
                  <span>Subtotal: ₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-[9px]">
                  <span>HSN: 4819</span>
                  <span>GST ({gstRate}%): + ₹{gstAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-xs font-black border-t border-slate-300 pt-1">
                  <span>GRAND TOTAL:</span>
                  <span className="font-mono">₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="text-[7.5px] text-center text-slate-500 pt-1 border-t border-dashed border-slate-300">
                  100% Advance Confirmed &bull; Kanpur Jurisdiction &bull; Ph: +91 7007832410
                </div>
              </div>
            </div>
          ) : (
            /* ==================== FULL A4 VIEW ==================== */
            <div
              id="printable-tax-invoice"
              className="w-full p-6 bg-white rounded-2xl border border-slate-200 space-y-5 text-slate-900 print:p-2 print:border-0"
            >
              <div className="flex flex-col sm:flex-row justify-between gap-4 border-b-2 border-slate-900 pb-4">
                <div className="flex items-start gap-3">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-slate-200 bg-white shrink-0">
                    <Image src="/images/logo-ptb.jpg" alt="Logo" fill className="object-contain" />
                  </div>
                  <div className="space-y-0.5">
                    <h2 className="text-lg font-black uppercase">PAPER TUBE BOXES</h2>
                    <p className="text-[11px] font-bold text-amber-800">papertubeboxes.in</p>
                    <p className="text-[11px] text-slate-600">
                      {COMPANY_INFO.address.line1}, {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} -{' '}
                      {COMPANY_INFO.address.pincode}
                    </p>
                    <p className="text-[11px] font-bold">Seller GSTIN: {COMPANY_INFO.gstin}</p>
                  </div>
                </div>
                <div className="sm:text-right text-xs space-y-0.5">
                  <div className="inline-block px-2.5 py-0.5 rounded bg-slate-900 text-white font-black uppercase">
                    TAX INVOICE
                  </div>
                  <div className="font-bold pt-1">Invoice: #{order.id}</div>
                  <div className="text-slate-500">Date: {order.createdAt}</div>
                  <div className="text-emerald-700 font-bold">
                    {order.paymentStatus} ({order.paymentMethod})
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs">
                <div>
                  <div className="text-[10px] font-bold uppercase text-slate-500">Billed To:</div>
                  <div className="font-black text-sm">{order.customerName}</div>
                  <div>
                    Phone: {order.countryCode || '+91'} {order.phone}
                  </div>
                  <div>
                    {order.address}, {order.city}, {order.state} - {order.pincode}
                  </div>
                  <div className="font-bold">GSTIN: {order.gstin || 'Unregistered'}</div>
                </div>
                <div className="sm:text-right">
                  <div>Status: {order.orderStatus}</div>
                  <div>Total Pieces: {order.totalPieces.toLocaleString('en-IN')}</div>
                  {order.biltyNumber && (
                    <div className="font-bold text-amber-800">
                      {order.shippingPartner || order.transporterName} | LR: {order.biltyNumber}
                    </div>
                  )}
                </div>
              </div>

              <table className="w-full text-left text-xs border border-slate-200">
                <thead className="bg-slate-900 text-white uppercase text-[10px]">
                  <tr>
                    <th className="py-2 px-3">#</th>
                    <th className="py-2 px-3">Item</th>
                    <th className="py-2 px-3 text-right">Qty</th>
                    <th className="py-2 px-3 text-right">Rate</th>
                    <th className="py-2 px-3 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {order.items.map((item, idx) => (
                    <tr key={idx}>
                      <td className="py-2 px-3">{idx + 1}</td>
                      <td className="py-2 px-3">
                        <div className="font-bold">{item.name}</div>
                        <div className="text-[10px] text-slate-500">{item.size}</div>
                      </td>
                      <td className="py-2 px-3 text-right font-bold">{item.quantity}</td>
                      <td className="py-2 px-3 text-right font-mono">₹{Number(item.unitPrice || 0).toFixed(2)}</td>
                      <td className="py-2 px-3 text-right font-black font-mono">
                        ₹{(Number(item.quantity || 0) * Number(item.unitPrice || 0)).toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="flex justify-end">
                <div className="w-64 bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="font-mono font-bold">₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST ({gstRate}%):</span>
                    <span className="font-mono font-bold">+ ₹{gstAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-sm font-black border-t border-slate-300 pt-1">
                    <span>Grand Total:</span>
                    <span className="font-mono text-amber-800">₹{grandTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
