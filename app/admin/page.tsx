'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Lock,
  Unlock,
  TrendingUp,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  Search,
  Download,
  Phone,
  MessageSquare,
  ShieldCheck,
  CreditCard,
  FileText,
  Building,
  RefreshCw,
  LogOut,
  ArrowLeft,
  ChevronDown,
} from 'lucide-react';
import { useOrders } from '@/contexts/OrderContext';
import { Order } from '@/data/initialOrders';
import { COMPANY_INFO } from '@/data/products';

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState(false);

  const { orders, totalRevenue, totalOrdersCount, totalPiecesCount, updateOrderStatus, updateBilty } = useOrders();

  const [activeTab, setActiveTab] = useState<'all' | 'new' | 'production' | 'dispatched' | 'delivered'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Authentication check (Default Passcode: 7007 or shamshad@2026)
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === '7007' || passcode.toLowerCase() === 'shamshad@2026') {
      setIsAuthenticated(true);
      setAuthError(false);
    } else {
      setAuthError(true);
    }
  };

  // Filter orders
  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.phone.includes(searchQuery) ||
      o.city.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (activeTab === 'new') return o.orderStatus === 'New Order';
    if (activeTab === 'production') return o.orderStatus === 'In Production';
    if (activeTab === 'dispatched') return o.orderStatus === 'Dispatched (Bilty)';
    if (activeTab === 'delivered') return o.orderStatus === 'Delivered';
    return true;
  });

  // Export CSV
  const handleExportCSV = () => {
    const headers = [
      'Order ID',
      'Date',
      'Customer',
      'Phone',
      'City',
      'State',
      'Items',
      'Pieces',
      'Total Amount (INR)',
      'Payment Method',
      'Payment Status',
      'Order Status',
      'Bilty Number',
      'Transporter',
    ];

    const rows = orders.map((o) => [
      o.id,
      o.createdAt,
      `"${o.customerName}"`,
      o.phone,
      o.city,
      o.state,
      `"${o.items.map((i) => `${i.name} (${i.quantity} pcs)`).join(', ')}"`,
      o.totalPieces,
      o.totalAmount,
      o.paymentMethod,
      o.paymentStatus,
      o.orderStatus,
      o.biltyNumber || '',
      o.transporterName || '',
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Shamshad_Orders_Export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 text-slate-900 shadow-2xl border border-slate-200 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto border border-amber-300">
            <Lock className="w-8 h-8 text-amber-700" />
          </div>

          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
              Private Executive Portal
            </span>
            <h1 className="text-2xl font-black text-slate-900 mt-2">
              SHAMSHAD ENTERPRISES
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Enter master PIN to view live factory orders, sales revenue &amp; Bilty dispatch status.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                required
                placeholder="Enter Master PIN (e.g. 7007)"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-center text-lg font-mono font-bold tracking-widest text-slate-900 focus:outline-none focus:border-amber-600"
              />
              {authError && (
                <p className="text-xs text-red-600 font-semibold mt-1.5">
                  Incorrect PIN! Default Master PIN is <strong>7007</strong>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-black text-xs uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 shadow-md transition-colors cursor-pointer"
            >
              Unlock Order Dashboard
            </button>
          </form>

          <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-400">
            <Link href="/" className="hover:text-amber-700 flex items-center justify-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Public Website</span>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Admin Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden shadow-sm border border-slate-200 bg-white p-0.5">
              <Image src="/images/logo-shamshad.jpg" alt="Logo" fill className="object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-base text-slate-900">SHAMSHAD ENTERPRISES</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                  Live Executive Dashboard
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium">
                Orders &bull; Razorpay Collections &bull; Bilty Dispatch Hub (Kanpur Plant)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleExportCSV}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Orders (CSV)</span>
            </button>

            <Link
              href="/"
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 transition-colors"
            >
              View Website
            </Link>

            <button
              onClick={() => setIsAuthenticated(false)}
              className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-slate-100 transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 space-y-8 w-full">
        {/* Metric Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: Total Revenue */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-bold uppercase tracking-wider">Total Sales Revenue</span>
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
                ₹
              </div>
            </div>
            <div className="text-3xl font-black text-slate-900">
              ₹{totalRevenue.toLocaleString('en-IN')}
            </div>
            <div className="text-[11px] text-emerald-700 font-bold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              <span>From website checkouts &amp; inquiries</span>
            </div>
          </div>

          {/* Card 2: Total Orders */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-bold uppercase tracking-wider">Total Orders</span>
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                <Package className="w-4 h-4" />
              </div>
            </div>
            <div className="text-3xl font-black text-slate-900">{totalOrdersCount}</div>
            <div className="text-[11px] text-slate-500 font-medium">All recorded customer consignments</div>
          </div>

          {/* Card 3: Total Pieces */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-bold uppercase tracking-wider">Total Cylinders / Tubes</span>
              <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
                <Building className="w-4 h-4" />
              </div>
            </div>
            <div className="text-3xl font-black text-slate-900">{totalPiecesCount.toLocaleString('en-IN')}</div>
            <div className="text-[11px] text-purple-700 font-bold">Total manufactured units</div>
          </div>

          {/* Card 4: Dispatched / In Transit */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-bold uppercase tracking-wider">Active Factory Pipeline</span>
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Truck className="w-4 h-4" />
              </div>
            </div>
            <div className="text-3xl font-black text-slate-900">
              {orders.filter((o) => o.orderStatus !== 'Delivered').length}
            </div>
            <div className="text-[11px] text-slate-500 font-medium">New, in production, or in transit</div>
          </div>
        </div>

        {/* Orders Table Container */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden space-y-4 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-black text-slate-900">Customer Packaging Orders</h2>
              <p className="text-xs text-slate-500">
                Click on any order to review customer address, tube specifications, or update Bilty / dispatch details.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative max-w-xs w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search order ID, name, city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
              />
            </div>
          </div>

          {/* Status Filter Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-3">
            {[
              { id: 'all', label: `All (${orders.length})` },
              { id: 'new', label: `New (${orders.filter((o) => o.orderStatus === 'New Order').length})` },
              {
                id: 'production',
                label: `In Production (${orders.filter((o) => o.orderStatus === 'In Production').length})`,
              },
              {
                id: 'dispatched',
                label: `Dispatched Bilty (${orders.filter((o) => o.orderStatus === 'Dispatched (Bilty)').length})`,
              },
              {
                id: 'delivered',
                label: `Delivered (${orders.filter((o) => o.orderStatus === 'Delivered').length})`,
              },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as any)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === t.id
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px]">
                  <th className="py-3 px-3">Order ID</th>
                  <th className="py-3 px-3">Date</th>
                  <th className="py-3 px-3">Customer &amp; City</th>
                  <th className="py-3 px-3">Packaging Items</th>
                  <th className="py-3 px-3">Pieces</th>
                  <th className="py-3 px-3">Amount</th>
                  <th className="py-3 px-3">Payment</th>
                  <th className="py-3 px-3">Order Status</th>
                  <th className="py-3 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="py-12 text-center text-slate-400">
                      No orders matching the current filter.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3.5 px-3 font-mono font-black text-amber-700">
                        #{order.id}
                      </td>
                      <td className="py-3.5 px-3 text-slate-500 whitespace-nowrap">
                        {order.createdAt.split(' ')[0]}
                      </td>
                      <td className="py-3.5 px-3">
                        <div className="font-bold text-slate-900">{order.customerName}</div>
                        <div className="text-[10px] text-slate-500">
                          {order.city}, {order.state}
                        </div>
                      </td>
                      <td className="py-3.5 px-3 max-w-xs">
                        <div className="font-semibold text-slate-800 truncate">
                          {order.items.map((i) => i.name).join(', ')}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {order.items[0]?.size || 'Custom Size'}
                        </div>
                      </td>
                      <td className="py-3.5 px-3 font-bold text-slate-900">
                        {order.totalPieces.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3.5 px-3 font-black text-slate-900">
                        ₹{order.totalAmount.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3.5 px-3">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                            order.paymentStatus === 'Paid'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {order.paymentStatus}
                        </span>
                        <div className="text-[9px] text-slate-400 mt-0.5">{order.paymentMethod}</div>
                      </td>
                      <td className="py-3.5 px-3">
                        <select
                          value={order.orderStatus}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                          className="bg-slate-100 border border-slate-200 rounded-lg px-2 py-1 text-[11px] font-bold text-slate-800 focus:outline-none focus:border-amber-600"
                        >
                          <option value="New Order">New Order</option>
                          <option value="In Production">In Production</option>
                          <option value="Dispatched (Bilty)">Dispatched (Bilty)</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </td>
                      <td className="py-3.5 px-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* 1-Click WhatsApp Customer */}
                          <a
                            href={`https://wa.me/${order.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                              `Hello ${order.customerName}, regarding your packaging order #${order.id} from Shamshad Enterprises:`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                            title="Chat with Customer"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                          </a>

                          {/* Order Details / Bilty */}
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-bold text-[10px] hover:bg-slate-800 cursor-pointer"
                          >
                            Details / Bilty
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Razorpay Settlement Guidance Info for Client */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-3xl p-6 border border-amber-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-amber-700" />
              <h4 className="font-black text-slate-900 text-sm">Official Razorpay Settlement Hub</h4>
            </div>
            <p className="text-xs text-slate-600">
              When online payments are made by clients, Razorpay settles funds directly into your verified bank account within T+1 working days. You can also monitor real-time UPI transaction IDs on{' '}
              <a
                href="https://dashboard.razorpay.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-800 font-bold underline"
              >
                dashboard.razorpay.com
              </a>
              .
            </p>
          </div>
          <a
            href="https://dashboard.razorpay.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs uppercase tracking-wider shrink-0"
          >
            Open Razorpay Dashboard &rarr;
          </a>
        </div>
      </div>

      {/* Order Details & Bilty Update Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-amber-700">Order Dossier</span>
                <h3 className="text-xl font-black text-slate-900">Order #{selectedOrder.id}</h3>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
              >
                ✕
              </button>
            </div>

            {/* Customer & Shipping info */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
              <div className="font-bold text-slate-900 text-sm">{selectedOrder.customerName}</div>
              <div className="text-slate-600">Phone: {selectedOrder.phone}</div>
              {selectedOrder.email && <div className="text-slate-600">Email: {selectedOrder.email}</div>}
              <div className="text-slate-600">
                Address: {selectedOrder.address}, {selectedOrder.city}, {selectedOrder.state} - {selectedOrder.pincode}
              </div>
              {selectedOrder.gstin && (
                <div className="text-emerald-700 font-bold">GSTIN: {selectedOrder.gstin}</div>
              )}
            </div>

            {/* Items list */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase text-slate-700 tracking-wider">
                Manufactured Items:
              </h4>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {selectedOrder.items.map((it, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-white border border-slate-200 flex justify-between items-center text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-900">{it.name}</div>
                      <div className="text-slate-500 text-[11px]">{it.size}</div>
                      {it.lid && <div className="text-amber-800 text-[10px]">{it.lid}</div>}
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-slate-900">
                        {it.quantity} Pcs @ ₹{it.unitPrice}/pc
                      </div>
                      <div className="text-amber-800 font-black">
                        ₹{(it.quantity * it.unitPrice).toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bilty & Dispatch Input Section */}
            <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-300 space-y-3">
              <h4 className="text-xs font-bold uppercase text-amber-900 tracking-wider flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-amber-700" />
                <span>Transportation Management &amp; Bilty / LR</span>
              </h4>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-600 mb-1">
                    Bilty / LR Number:
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. KAN-94821"
                    defaultValue={selectedOrder.biltyNumber || ''}
                    id="biltyInput"
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-1.5 text-xs text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-600 mb-1">
                    Transport Company:
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. VRL / TCI Freight"
                    defaultValue={selectedOrder.transporterName || ''}
                    id="transporterInput"
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-1.5 text-xs text-slate-900"
                  />
                </div>
              </div>

              <button
                onClick={() => {
                  const bInput = (document.getElementById('biltyInput') as HTMLInputElement)?.value;
                  const tInput = (document.getElementById('transporterInput') as HTMLInputElement)?.value;
                  updateBilty(selectedOrder.id, bInput, tInput);
                  setSelectedOrder({ ...selectedOrder, biltyNumber: bInput, transporterName: tInput });
                  alert('Bilty details updated and marked as Dispatched!');
                }}
                className="w-full py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 cursor-pointer shadow-sm"
              >
                Save Bilty &amp; Update Dispatch
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
