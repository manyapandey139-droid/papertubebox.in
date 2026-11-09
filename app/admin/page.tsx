'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Lock,
  Unlock,
  Eye,
  EyeOff,
  TrendingUp,
  Package,
  Calendar,
  CreditCard,
  Phone,
  MessageSquare,
  Search,
  Download,
  Truck,
  ArrowLeft,
  LogOut,
  CheckCircle2,
  Clock,
  Filter,
  DollarSign,
  User,
  MapPin,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { useOrders } from '@/contexts/OrderContext';
import { Order } from '@/data/initialOrders';

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState(false);

  const {
    orders,
    totalRevenue,
    totalOrdersCount,
    totalPiecesCount,
    currentMonthRevenue,
    monthlyBreakdown,
    updateOrderStatus,
    updateBilty,
    clearAllOrders,
  } = useOrders();

  const [selectedMonth, setSelectedMonth] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Restore session auth if previously unlocked
  useEffect(() => {
    try {
      const isLogged = sessionStorage.getItem('shamshad_admin_auth');
      if (isLogged === 'true') {
        setIsAuthenticated(true);
      }
    } catch {
      // ignore
    }
  }, []);

  // Secure Authentication Check (Password: faiz@2026admin)
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === 'faiz@2026admin') {
      setIsAuthenticated(true);
      setAuthError(false);
      try {
        sessionStorage.setItem('shamshad_admin_auth', 'true');
      } catch {
        // ignore
      }
    } else {
      setAuthError(true);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPasscode('');
    try {
      sessionStorage.removeItem('shamshad_admin_auth');
    } catch {
      // ignore
    }
  };

  // Filter orders by month and search query
  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.phone.includes(searchQuery) ||
      o.city.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (selectedMonth !== 'all') {
      const orderMonth = (o.createdAt || '').slice(0, 7);
      if (orderMonth !== selectedMonth) return false;
    }

    return true;
  });

  // Calculate filtered income
  const filteredIncome = filteredOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  // Export CSV
  const handleExportCSV = () => {
    if (orders.length === 0) {
      alert('Abhi tak export karne ke liye koi orders nahi hain.');
      return;
    }

    const headers = [
      'Order ID',
      'Date & Time',
      'Customer Name',
      'Phone',
      'City',
      'State',
      'Address',
      'Items',
      'Total Pieces',
      'Order Value (INR)',
      'Payment Mode',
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
      `"${o.address}"`,
      `"${o.items.map((i) => `${i.name} (${i.quantity} pcs)`).join('; ')}"`,
      o.totalPieces,
      o.totalAmount,
      o.paymentMethod,
      o.paymentStatus,
      o.orderStatus,
      o.biltyNumber || '',
      o.transporterName || '',
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Shamshad_Enterprises_Orders_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Password Lock Screen
  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 text-slate-900 shadow-2xl border border-slate-200 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto border border-amber-300">
            <Lock className="w-8 h-8 text-amber-700" />
          </div>

          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-800 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
              Private Executive Portal
            </span>
            <h1 className="text-2xl font-black text-slate-950 mt-3">
              SHAMSHAD ENTERPRISES
            </h1>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Enter authorized admin password to access live website customer orders &amp; monthly revenue dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="Enter Admin Password"
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  setAuthError(false);
                }}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-center text-base font-mono font-bold tracking-wider text-slate-900 focus:outline-none focus:border-amber-600 pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {authError && (
              <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold text-center">
                Galat Password! Kripya sahi admin password dalein.
              </div>
            )}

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
      {/* Top Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden shadow-sm border border-slate-200 bg-white p-0.5">
              <Image src="/images/logo-shamshad.jpg" alt="Logo" fill className="object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-base text-slate-900">SHAMSHAD ENTERPRISES</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full border border-emerald-300">
                  Owner Dashboard
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium">
                Customer Orders &bull; Monthly Income Analytics
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handleExportCSV}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>

            <Link
              href="/"
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 transition-colors"
            >
              View Website
            </Link>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 border border-red-200 transition-colors"
              title="Lock Dashboard"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Lock</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 flex-1 w-full">
        {/* Welcome & Highlights Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-amber-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
          <div className="relative z-10 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Live Website Income &amp; Order Tracker</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black">
              Website Sales &amp; Customer Orders Portal
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl">
              Yahan aapko live dikhega ki kis-kis customer ne website se order kiya hai, kitne rupaye ka order kiya hai, aur har mahine (month-wise) website se total kitni income hui hai.
            </p>
          </div>
        </div>

        {/* Top 3 KPI Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {/* Card 1: Total All-time Revenue */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-bold uppercase tracking-wider">Total Website Income (All-Time)</span>
              <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <DollarSign className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-black text-slate-950 font-mono">
              ₹{totalRevenue.toLocaleString('en-IN')}
            </div>
            <p className="text-[11px] text-slate-500 font-medium">
              Pure orders ka total revenue amount
            </p>
          </div>

          {/* Card 2: Current Month Income */}
          <div className="bg-white rounded-2xl p-6 border-2 border-emerald-400 shadow-sm space-y-2 bg-gradient-to-br from-emerald-50/30 to-white">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                This Month&apos;s Income
              </span>
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Calendar className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-black text-emerald-800 font-mono">
              ₹{currentMonthRevenue.toLocaleString('en-IN')}
            </div>
            <p className="text-[11px] text-emerald-700 font-medium">
              Is mahine website se aayi total sale
            </p>
          </div>

          {/* Card 3: Total Orders Count */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-bold uppercase tracking-wider">Total Customers / Orders</span>
              <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <Package className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-black text-slate-950 font-mono">
              {totalOrdersCount} <span className="text-base font-normal text-slate-500">Orders</span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">
              Total {totalPiecesCount.toLocaleString('en-IN')} boxes manufactured
            </p>
          </div>
        </div>

        {/* Monthly Breakdown Card (Per Month Income) */}
        {monthlyBreakdown.length > 0 && (
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-black text-slate-950 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-600" />
                  <span>Month-by-Month Income Breakdown</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Har mahine ka alag-alag total income summary
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {monthlyBreakdown.map((m) => (
                <div
                  key={m.monthKey}
                  onClick={() => setSelectedMonth(selectedMonth === m.monthKey ? 'all' : m.monthKey)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    selectedMonth === m.monthKey
                      ? 'border-2 border-amber-600 bg-amber-50/50 shadow-md'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-slate-500 font-bold mb-1">
                    <span>{m.monthLabel}</span>
                    <span className="bg-white px-2 py-0.5 rounded-full border border-slate-200 text-[10px]">
                      {m.orderCount} Orders
                    </span>
                  </div>
                  <div className="text-xl font-black text-slate-950 font-mono">
                    ₹{m.totalIncome.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[10px] text-amber-700 font-semibold mt-1">
                    {selectedMonth === m.monthKey ? '✓ Filter Active (Click to Clear)' : 'Click to filter orders'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Customer Orders Section */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Section Controls: Search & Month Filter */}
          <div className="p-6 border-b border-slate-200 bg-slate-50/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-black text-slate-950 flex items-center gap-2">
                <User className="w-5 h-5 text-amber-600" />
                <span>Customer Orders Dossier ({filteredOrders.length})</span>
              </h3>
              <p className="text-xs text-slate-500">
                Customer ka naam, phone number, ordered packaging aur amount (₹)
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Search input */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search customer, phone, city..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-white border border-slate-300 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-900 w-48 sm:w-64 focus:outline-none focus:border-amber-600"
                />
              </div>

              {/* Month Selector Dropdown */}
              {monthlyBreakdown.length > 0 && (
                <div className="flex items-center gap-1.5">
                  <Filter className="w-3.5 h-3.5 text-slate-500" />
                  <select
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    className="bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 font-semibold focus:outline-none focus:border-amber-600 cursor-pointer"
                  >
                    <option value="all">All Months (Total: ₹{totalRevenue.toLocaleString('en-IN')})</option>
                    {monthlyBreakdown.map((m) => (
                      <option key={m.monthKey} value={m.monthKey}>
                        {m.monthLabel} (₹{m.totalIncome.toLocaleString('en-IN')})
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>

          {/* Orders Table / Cards */}
          {filteredOrders.length === 0 ? (
            /* Clean Empty State */
            <div className="p-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mx-auto border border-amber-200">
                <Package className="w-8 h-8 text-amber-600" />
              </div>
              <div className="max-w-md mx-auto space-y-1.5">
                <h4 className="text-base font-black text-slate-900">
                  {orders.length === 0 ? 'Abhi Tak Koi Order Nahi Aaya Hai' : 'Koi Matching Order Nahi Mila'}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {orders.length === 0
                    ? 'Jaise hi koi customer website se order place karega ya payment karega, unka naam, mobile number, packaging specifications aur order amount (₹) yahan live show hoga!'
                    : 'Aapne jo search ya month filter lagaya hai usme koi order match nahi hua. "All Months" select karein.'}
                </p>
              </div>
              {orders.length > 0 && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedMonth('all');
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 hover:bg-amber-100"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100/70 border-b border-slate-200 text-slate-600 uppercase text-[10px] font-bold">
                  <tr>
                    <th className="py-3 px-4">Order ID &amp; Date</th>
                    <th className="py-3 px-4">Customer Details</th>
                    <th className="py-3 px-4">Ordered Packaging Items</th>
                    <th className="py-3 px-4 text-right">Order Amount (₹)</th>
                    <th className="py-3 px-4 text-center">Status</th>
                    <th className="py-3 px-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredOrders.map((order) => {
                    const cleanPhone = order.phone.replace(/[^0-9]/g, '');
                    const waLink = `https://wa.me/${cleanPhone.startsWith('91') ? cleanPhone : '91' + cleanPhone}?text=${encodeURIComponent(
                      `Namaste ${order.customerName}! Shamshad Enterprises se Kabir baat kar raha hoon aapke paper tube packaging order #${order.id} ke reference me.`
                    )}`;

                    return (
                      <tr key={order.id} className="hover:bg-slate-50/80 transition-colors">
                        {/* Order ID & Date */}
                        <td className="py-4 px-4 align-top">
                          <span className="font-mono font-bold text-slate-900 text-xs block">
                            #{order.id}
                          </span>
                          <span className="text-[10px] text-slate-400 block mt-0.5">
                            {order.createdAt}
                          </span>
                          <span className="inline-block mt-1 text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold border border-slate-200">
                            {order.paymentMethod}
                          </span>
                        </td>

                        {/* Customer Info */}
                        <td className="py-4 px-4 align-top space-y-1">
                          <div className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                            <span>{order.customerName}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-slate-600 font-mono text-[11px]">{order.phone}</span>
                            <a
                              href={waLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 text-[10px] font-bold"
                              title="WhatsApp Customer"
                            >
                              <MessageSquare className="w-3 h-3 text-emerald-600" />
                              <span>WhatsApp</span>
                            </a>
                          </div>
                          <div className="text-[11px] text-slate-500 flex items-start gap-1">
                            <MapPin className="w-3 h-3 text-slate-400 shrink-0 mt-0.5" />
                            <span>
                              {order.city}, {order.state} - {order.pincode}
                            </span>
                          </div>
                        </td>

                        {/* Ordered Items */}
                        <td className="py-4 px-4 align-top">
                          <div className="space-y-1.5 max-w-sm">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="bg-slate-50 p-2 rounded-lg border border-slate-200/80">
                                <div className="font-bold text-slate-900 text-[11px]">{item.name}</div>
                                <div className="text-[10px] text-slate-500 flex items-center justify-between mt-0.5">
                                  <span>{item.size}</span>
                                  <span className="font-semibold text-slate-700">
                                    {item.quantity} pcs @ ₹{item.unitPrice}/pc
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </td>

                        {/* Order Amount */}
                        <td className="py-4 px-4 align-top text-right">
                          <div className="text-base font-black text-slate-950 font-mono">
                            ₹{order.totalAmount.toLocaleString('en-IN')}
                          </div>
                          <div className="text-[10px] text-slate-500">
                            {order.totalPieces.toLocaleString('en-IN')} Pcs Total
                          </div>
                          <span
                            className={`inline-block mt-1 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                              order.paymentStatus === 'Paid'
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                : 'bg-amber-100 text-amber-800 border border-amber-300'
                            }`}
                          >
                            {order.paymentStatus}
                          </span>
                        </td>

                        {/* Status Dropdown */}
                        <td className="py-4 px-4 align-top text-center">
                          <select
                            value={order.orderStatus}
                            onChange={(e) =>
                              updateOrderStatus(order.id, e.target.value as Order['orderStatus'])
                            }
                            className="bg-white border border-slate-300 rounded-lg px-2 py-1 text-[11px] font-bold text-slate-800 cursor-pointer focus:outline-none focus:border-amber-600"
                          >
                            <option value="New Order">New Order</option>
                            <option value="In Production">In Production</option>
                            <option value="Dispatched (Bilty)">Dispatched</option>
                            <option value="Delivered">Delivered</option>
                          </select>

                          {order.biltyNumber && (
                            <div className="mt-1 text-[10px] font-mono text-amber-800 font-bold">
                              LR: {order.biltyNumber}
                            </div>
                          )}
                        </td>

                        {/* Actions */}
                        <td className="py-4 px-4 align-top text-center">
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 transition-colors cursor-pointer"
                          >
                            View &amp; Bilty
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Razorpay Settlement Guidance Card */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-emerald-600" />
              <span className="font-bold text-xs uppercase tracking-wider text-slate-800">
                Direct Bank Settlements via Razorpay
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Jab customer website se online UPI ya card se order karte hain, toh Razorpay se unka paisa direct aapke verified bank account me T+1 working days me credit ho jata hai. Live bank settlements aur transaction proofs aap{' '}
              <a
                href="https://dashboard.razorpay.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-800 font-bold underline"
              >
                dashboard.razorpay.com
              </a>{' '}
              par bhi dekh sakte hain.
            </p>
          </div>
          <a
            href="https://dashboard.razorpay.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider shrink-0 transition-colors"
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
                Manufactured Packaging Items:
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
