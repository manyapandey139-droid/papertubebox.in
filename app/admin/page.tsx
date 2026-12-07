'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Lock,
  Eye,
  EyeOff,
  TrendingUp,
  Package,
  Calendar,
  CreditCard,
  MessageSquare,
  Search,
  Download,
  Truck,
  ArrowLeft,
  LogOut,
  Filter,
  DollarSign,
  User,
  MapPin,
  Printer,
  Plus,
  Pencil,
  Trash2,
  RotateCcw,
  Upload,
  CheckCircle2,
  X,
  Mail,
  Building2,
} from 'lucide-react';
import { useOrders } from '@/contexts/OrderContext';
import { useProducts } from '@/contexts/ProductContext';
import { Order } from '@/data/initialOrders';
import { StoreProduct } from '@/types';
import OrderInvoiceModal from '@/components/OrderInvoiceModal';

const BUILTIN_IMAGE_OPTIONS = [
  { label: 'EoE Dual Canisters', url: '/images/product-dual-canisters.jpg' },
  { label: 'EoE PP Over-Cap', url: '/images/product-eoe-pp-cap.jpg' },
  { label: '100g Powder Box', url: '/images/spec-100g-powder-box.jpg' },
  { label: '250g Powder Box', url: '/images/spec-250g-powder-box.jpg' },
  { label: '500g Dry Fruit Box', url: '/images/spec-500g-dryfruit-box.jpg' },
  { label: '1 Kg Dry Fruit Box', url: '/images/spec-1kg-dryfruit-box.jpg' },
  { label: 'Dhoopbatti 65mm Box', url: '/images/spec-dhoopbatti-65mm-box.jpg' },
  { label: 'Dhoopbatti 87mm Box', url: '/images/spec-dhoopbatti-87mm-box.jpg' },
  { label: 'Silver Metal Lid Tube', url: '/images/spec-tube-silver-lid-details.jpg' },
  { label: 'Gold Metal Lid Tube', url: '/images/product-gold-metal-lid.jpg' },
  { label: 'Natural Kraft Tube', url: '/images/tube-kraft-clean.jpg' },
  { label: 'Black Matte Tube', url: '/images/tube-spec-black.jpg' },
  { label: 'Maroon Matte Tube', url: '/images/tube-spec-maroon.jpg' },
  { label: 'Green Matte Tube', url: '/images/tube-spec-green.jpg' },
  { label: 'Pink Matte Tube', url: '/images/tube-spec-pink.jpg' },
  { label: 'White Matte Tube', url: '/images/tube-spec-white.jpg' },
];

const PRODUCT_CATEGORY_PRESETS = [
  'Powder & Dry Fruit',
  'Dhoopbatti Boxes',
  'Easy-Open (EoE)',
  'Tea & Spices',
  'Cosmetics & Gifts',
  'Custom Tubes',
];

const EMPTY_PRODUCT_FORM = {
  name: '',
  category: 'Powder & Dry Fruit',
  tagline: '',
  description: '',
  unitPrice: '15',
  moq: '500',
  size: 'Ø 65 mm × 150 mm',
  lidType: 'Metal (Tin) Top & Bottom',
  wallThickness: '2.0 mm Kraft Board',
  image: '/images/spec-100g-powder-box.jpg',
  featuresText: 'Factory direct wholesale price\nHeavy-duty crush-resistant paperboard\nSupports custom brand printing',
  foodGrade: true,
  inStock: true,
  featured: true,
};

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState(false);

  const [activeTab, setActiveTab] = useState<'orders' | 'products'>('orders');

  const {
    orders,
    totalRevenue,
    totalGstRevenue,
    totalOrdersCount,
    totalPiecesCount,
    currentMonthRevenue,
    monthlyBreakdown,
    updateOrderStatus,
    updatePaymentStatus,
    updateBilty,
    deleteOrder,
  } = useOrders();

  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    resetDefaultProducts,
  } = useProducts();

  const [selectedMonth, setSelectedMonth] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [invoiceOrder, setInvoiceOrder] = useState<Order | null>(null);

  // Product Management State
  const [productSearch, setProductSearch] = useState('');
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT_FORM);

  useEffect(() => {
    try {
      const isLogged = sessionStorage.getItem('ptb_admin_auth');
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
        sessionStorage.setItem('ptb_admin_auth', 'true');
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
      sessionStorage.removeItem('ptb_admin_auth');
    } catch {
      // ignore
    }
  };

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.phone.includes(searchQuery) ||
      (o.email || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.city.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (selectedMonth !== 'all') {
      const orderMonth = (o.createdAt || '').slice(0, 7);
      if (orderMonth !== selectedMonth) return false;
    }

    return true;
  });

  const filteredProducts = products.filter((p) => {
    const q = productSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.size.toLowerCase().includes(q)
    );
  });

  // Export CSV (Pure English with 18% GST columns & Customer Info)
  const handleExportCSV = () => {
    if (orders.length === 0) {
      alert('No orders are available to export yet.');
      return;
    }

    const headers = [
      'Customer Name',
      'Phone',
      'Email',
      'Customer GSTIN',
      'Address',
      'City',
      'State',
      'PIN Code',
      'Order ID',
      'Date & Time',
      'Items',
      'Total Pieces',
      'Subtotal (INR)',
      'GST 18% (INR)',
      'Grand Total (INR)',
      'Payment Mode',
      'Payment Status',
      'Order Status',
      'Bilty Number',
      'Transporter',
    ];

    const rows = orders.map((o) => {
      const sub = typeof o.subtotalAmount === 'number' ? o.subtotalAmount : o.totalAmount;
      const gst = typeof o.gstAmount === 'number' ? o.gstAmount : 0;
      return [
        `"${o.customerName}"`,
        o.phone,
        o.email || '',
        o.gstin || '',
        `"${o.address}"`,
        o.city,
        o.state,
        o.pincode,
        o.id,
        o.createdAt,
        `"${o.items.map((i) => `${i.name} (${i.quantity} pcs)`).join('; ')}"`,
        o.totalPieces,
        sub,
        gst,
        o.totalAmount,
        o.paymentMethod,
        o.paymentStatus,
        o.orderStatus,
        o.biltyNumber || '',
        o.transporterName || '',
      ];
    });

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `PaperTubeBoxes_Orders_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Product Form Helpers
  const openAddProductModal = () => {
    setEditingProductId(null);
    setProductForm(EMPTY_PRODUCT_FORM);
    setProductModalOpen(true);
  };

  const openEditProductModal = (prod: StoreProduct) => {
    setEditingProductId(prod.id);
    setProductForm({
      name: prod.name,
      category: prod.category,
      tagline: prod.tagline,
      description: prod.description,
      unitPrice: String(prod.unitPrice),
      moq: String(prod.moq),
      size: prod.size,
      lidType: prod.lidType,
      wallThickness: prod.wallThickness,
      image: prod.image,
      featuresText: (prod.features || []).join('\n'),
      foodGrade: prod.foodGrade,
      inStock: prod.inStock,
      featured: prod.featured,
    });
    setProductModalOpen(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new window.Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxDim = 800;
        let width = img.width;
        let height = img.height;
        if (width > height && width > maxDim) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else if (height > maxDim) {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.82);
          setProductForm((prev) => ({ ...prev, image: compressedDataUrl }));
        }
      };
      if (typeof ev.target?.result === 'string') {
        img.src = ev.target.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrice = Math.max(1, parseFloat(productForm.unitPrice) || 10);
    const parsedMoq = Math.max(500, parseInt(productForm.moq, 10) || 500);
    const features = productForm.featuresText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      name: productForm.name.trim(),
      category: productForm.category.trim() || 'Custom Tubes',
      tagline: productForm.tagline.trim() || `${productForm.size} Custom Paper Tube Packaging`,
      description:
        productForm.description.trim() ||
        `Direct Kanpur factory manufactured ${productForm.name.trim()} with ${productForm.wallThickness}.`,
      unitPrice: parsedPrice,
      moq: parsedMoq,
      size: productForm.size.trim(),
      lidType: productForm.lidType.trim(),
      wallThickness: productForm.wallThickness.trim(),
      image: productForm.image.trim() || '/images/spec-100g-powder-box.jpg',
      features: features.length > 0 ? features : ['Direct factory quality', 'Minimum order 500 Pcs'],
      foodGrade: productForm.foodGrade,
      inStock: productForm.inStock,
      featured: productForm.featured,
    };

    if (editingProductId) {
      updateProduct(editingProductId, payload);
    } else {
      addProduct(payload);
    }
    setProductModalOpen(false);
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
            <h1 className="text-2xl font-black text-slate-950 mt-3">PAPER TUBE BOXES</h1>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Enter your authorized admin password to manage customer orders, invoices, monthly revenue, and store products.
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
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {authError && (
              <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold text-center">
                Invalid password. Please enter the correct admin password.
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-black text-xs uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 shadow-md transition-colors cursor-pointer"
            >
              Unlock Admin Dashboard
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
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden shadow-sm border border-slate-200 bg-white p-0.5">
              <Image src="/images/logo-ptb.jpg" alt="Logo" fill className="object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-base text-slate-900">PAPER TUBE BOXES</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full border border-emerald-300">
                  Admin Portal
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium">
                Orders, Customer Details, GST Billing &amp; Product Management
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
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
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 border border-red-200 transition-colors cursor-pointer"
              title="Lock Dashboard"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Lock</span>
            </button>
          </div>
        </div>

        {/* Admin Section Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-100 flex gap-2 py-2">
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'orders'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Customer Orders &amp; Revenue ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'products'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>Manage Products ({products.length})</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 flex-1 w-full print:hidden">
        {activeTab === 'orders' ? (
          <>
            {/* Welcome Banner */}
            <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-amber-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
              <div className="relative z-10 space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Live Sales &amp; Order Analytics</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black">Customer Orders &amp; Monthly Revenue</h2>
                <p className="text-slate-300 text-xs sm:text-sm max-w-2xl">
                  View complete customer contact and shipping details first on every order, track 18% GST tax totals, print customer bills, and monitor monthly website income.
                </p>
              </div>
            </div>

            {/* Top KPI Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-slate-500">
                  <span className="text-xs font-bold uppercase tracking-wider">Total Revenue (Incl. GST)</span>
                  <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                    <DollarSign className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-slate-950 font-mono">
                  ₹{totalRevenue.toLocaleString('en-IN')}
                </div>
                <p className="text-[11px] text-slate-500 font-medium">All-time website sales total</p>
              </div>

              <div className="bg-white rounded-2xl p-6 border-2 border-emerald-400 shadow-sm space-y-2 bg-gradient-to-br from-emerald-50/30 to-white">
                <div className="flex items-center justify-between text-slate-500">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                    This Month&apos;s Income
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <Calendar className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-800 font-mono">
                  ₹{currentMonthRevenue.toLocaleString('en-IN')}
                </div>
                <p className="text-[11px] text-emerald-700 font-medium">Current month revenue</p>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-slate-500">
                  <span className="text-xs font-bold uppercase tracking-wider">Total GST Collected (18%)</span>
                  <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                    <CreditCard className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-slate-950 font-mono">
                  ₹{totalGstRevenue.toLocaleString('en-IN')}
                </div>
                <p className="text-[11px] text-slate-500 font-medium">18% GST tax summary</p>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-slate-500">
                  <span className="text-xs font-bold uppercase tracking-wider">Total Customer Orders</span>
                  <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                    <Package className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-slate-950 font-mono">
                  {totalOrdersCount} <span className="text-sm font-normal text-slate-500">Orders</span>
                </div>
                <p className="text-[11px] text-slate-500 font-medium">
                  {totalPiecesCount.toLocaleString('en-IN')} total pieces ordered
                </p>
              </div>
            </div>

            {/* Monthly Breakdown */}
            {monthlyBreakdown.length > 0 && (
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                <div>
                  <h3 className="text-base font-black text-slate-950 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-amber-600" />
                    <span>Month-by-Month Income Breakdown</span>
                  </h3>
                  <p className="text-xs text-slate-500">
                    Click any month card below to filter orders for that month.
                  </p>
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

            {/* Customer Orders Table (Customer Info First!) */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-200 bg-slate-50/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-black text-slate-950 flex items-center gap-2">
                    <User className="w-5 h-5 text-amber-600" />
                    <span>Customer Information &amp; All Orders ({filteredOrders.length})</span>
                  </h3>
                  <p className="text-xs text-slate-500">
                    Full customer contact details, delivery address, ordered items, 18% GST breakdown, and printable tax invoice.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search customer, phone, order ID..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-white border border-slate-300 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-900 w-52 sm:w-64 focus:outline-none focus:border-amber-600"
                    />
                  </div>

                  {monthlyBreakdown.length > 0 && (
                    <div className="flex items-center gap-1.5">
                      <Filter className="w-3.5 h-3.5 text-slate-500" />
                      <select
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(e.target.value)}
                        className="bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 font-semibold focus:outline-none focus:border-amber-600 cursor-pointer"
                      >
                        <option value="all">All Months (₹{totalRevenue.toLocaleString('en-IN')})</option>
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

              {filteredOrders.length === 0 ? (
                <div className="p-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mx-auto border border-amber-200">
                    <Package className="w-8 h-8 text-amber-600" />
                  </div>
                  <div className="max-w-md mx-auto space-y-1.5">
                    <h4 className="text-base font-black text-slate-900">
                      {orders.length === 0 ? 'No Orders Placed Yet' : 'No Matching Orders Found'}
                    </h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {orders.length === 0
                        ? 'As soon as a customer places an order on the website, their full customer information, ordered products, 18% GST invoice, and payment status will appear here.'
                        : 'No orders matched your current search or month filter. Click below to clear filters.'}
                    </p>
                  </div>
                  {orders.length > 0 && (
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedMonth('all');
                      }}
                      className="px-4 py-2 rounded-xl text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 hover:bg-amber-100 cursor-pointer"
                    >
                      Clear All Filters
                    </button>
                  )}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100/80 border-b border-slate-200 text-slate-600 uppercase text-[10px] font-bold">
                      <tr>
                        <th className="py-3.5 px-4">Customer Information</th>
                        <th className="py-3.5 px-4">Order ID &amp; Date</th>
                        <th className="py-3.5 px-4">Ordered Items</th>
                        <th className="py-3.5 px-4 text-right">Amount &amp; 18% GST</th>
                        <th className="py-3.5 px-4 text-center">Status</th>
                        <th className="py-3.5 px-4 text-center">Bill &amp; Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredOrders.map((order) => {
                        const cleanPhone = order.phone.replace(/[^0-9]/g, '');
                        const waLink = `https://wa.me/${cleanPhone.startsWith('91') ? cleanPhone : '91' + cleanPhone}?text=${encodeURIComponent(
                          `Hello ${order.customerName}, I am Kabir from Paper Tube Boxes regarding your order #${order.id}.`
                        )}`;
                        const sub =
                          typeof order.subtotalAmount === 'number'
                            ? order.subtotalAmount
                            : order.items.reduce((s, it) => s + it.unitPrice * it.quantity, 0);
                        const gst =
                          typeof order.gstAmount === 'number'
                            ? order.gstAmount
                            : Number((sub * 0.18).toFixed(2));

                        return (
                          <tr key={order.id} className="hover:bg-slate-50/80 transition-colors">
                            {/* COLUMN 1: CUSTOMER INFORMATION FIRST */}
                            <td className="py-4 px-4 align-top space-y-1.5 min-w-[230px]">
                              <div className="font-black text-slate-950 text-sm flex items-center gap-1.5">
                                <User className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                                <span>{order.customerName}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-slate-800 font-mono font-semibold text-xs">
                                  {order.phone}
                                </span>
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
                              {order.email && (
                                <div className="text-[11px] text-slate-600 flex items-center gap-1">
                                  <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                                  <span>{order.email}</span>
                                </div>
                              )}
                              <div className="text-[11px] text-slate-600 flex items-start gap-1">
                                <MapPin className="w-3 h-3 text-slate-400 shrink-0 mt-0.5" />
                                <span>
                                  {order.address}, {order.city}, {order.state} - {order.pincode}
                                </span>
                              </div>
                              {order.gstin && (
                                <div className="text-[10px] font-mono font-bold text-emerald-800 bg-emerald-50 inline-flex items-center gap-1 px-2 py-0.5 rounded border border-emerald-200">
                                  <Building2 className="w-3 h-3" />
                                  <span>GSTIN: {order.gstin}</span>
                                </div>
                              )}
                            </td>

                            {/* COLUMN 2: ORDER ID & DATE */}
                            <td className="py-4 px-4 align-top">
                              <span className="font-mono font-black text-slate-900 text-xs block">
                                #{order.id}
                              </span>
                              <span className="text-[10px] text-slate-500 block mt-0.5">
                                {order.createdAt}
                              </span>
                              <span className="inline-block mt-1.5 text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold border border-slate-200">
                                {order.paymentMethod}
                              </span>
                              {order.razorpayPaymentId && (
                                <span className="block mt-1 text-[9px] font-mono text-emerald-700">
                                  Ref: {order.razorpayPaymentId}
                                </span>
                              )}
                            </td>

                            {/* COLUMN 3: ORDERED ITEMS */}
                            <td className="py-4 px-4 align-top">
                              <div className="space-y-1.5 max-w-xs">
                                {order.items.map((item, idx) => (
                                  <div key={idx} className="bg-slate-50 p-2 rounded-lg border border-slate-200/80">
                                    <div className="font-bold text-slate-900 text-[11px]">{item.name}</div>
                                    <div className="text-[10px] text-slate-500 flex items-center justify-between gap-2 mt-0.5">
                                      <span>{item.size}</span>
                                      <span className="font-semibold text-slate-700">
                                        {item.quantity} pcs @ ₹{item.unitPrice}/pc
                                      </span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </td>

                            {/* COLUMN 4: SUBTOTAL + 18% GST = GRAND TOTAL */}
                            <td className="py-4 px-4 align-top text-right whitespace-nowrap">
                              <div className="text-[11px] text-slate-500">
                                Subtotal: ₹{sub.toLocaleString('en-IN')}
                              </div>
                              <div className="text-[11px] text-emerald-700 font-semibold">
                                GST (18%): +₹{gst.toLocaleString('en-IN')}
                              </div>
                              <div className="text-base font-black text-slate-950 font-mono mt-0.5">
                                ₹{order.totalAmount.toLocaleString('en-IN')}
                              </div>
                              <div className="text-[10px] text-slate-500">
                                {order.totalPieces.toLocaleString('en-IN')} Pcs Total
                              </div>
                              <button
                                onClick={() =>
                                  updatePaymentStatus(
                                    order.id,
                                    order.paymentStatus === 'Paid' ? 'Pending Verification' : 'Paid'
                                  )
                                }
                                title="Click to toggle payment status"
                                className={`inline-block mt-1 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider cursor-pointer ${
                                  order.paymentStatus === 'Paid'
                                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                    : 'bg-amber-100 text-amber-800 border border-amber-300'
                                }`}
                              >
                                {order.paymentStatus}
                              </button>
                            </td>

                            {/* COLUMN 5: STATUS */}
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

                            {/* COLUMN 6: BILL & ACTIONS */}
                            <td className="py-4 px-4 align-top text-center">
                              <div className="flex flex-col gap-1.5">
                                <button
                                  onClick={() => setInvoiceOrder(order)}
                                  className="px-3 py-1.5 rounded-lg text-[11px] font-bold bg-slate-900 hover:bg-slate-800 text-white transition-colors cursor-pointer inline-flex items-center justify-center gap-1"
                                >
                                  <Printer className="w-3 h-3" />
                                  <span>View Bill</span>
                                </button>
                                <button
                                  onClick={() => setSelectedOrder(order)}
                                  className="px-3 py-1.5 rounded-lg text-[11px] font-bold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 transition-colors cursor-pointer"
                                >
                                  Bilty / Details
                                </button>
                                <button
                                  onClick={() => {
                                    if (confirm(`Delete order #${order.id}?`)) {
                                      deleteOrder(order.id);
                                    }
                                  }}
                                  className="px-2 py-1 rounded-lg text-[10px] font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Razorpay Settlement Card (Pure English) */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1 max-w-2xl">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-emerald-600" />
                  <span className="font-bold text-xs uppercase tracking-wider text-slate-800">
                    Direct Bank Settlements via Razorpay
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  When customers pay online via UPI, cards, or net banking, Razorpay settles funds directly into your verified bank account within T+1 working days. You can monitor live bank payouts and transaction records anytime on{' '}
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
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider shrink-0 transition-colors"
              >
                Open Razorpay Dashboard &rarr;
              </a>
            </div>
          </>
        ) : (
          /* TAB 2: MANAGE PRODUCTS (ADD / EDIT / DELETE) */
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-950 flex items-center gap-2">
                  <Package className="w-6 h-6 text-amber-600" />
                  <span>Product Catalog Management</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Add new paper tube boxes, edit unit prices, sizes, or photos, or remove products. Changes update the live storefront immediately.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={() => {
                    if (confirm('Restore all default Paper Tube Boxes catalog products?')) {
                      resetDefaultProducts();
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Defaults</span>
                </button>

                <button
                  onClick={openAddProductModal}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs uppercase tracking-wider shadow-md cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Product</span>
                </button>
              </div>
            </div>

            {/* Search Products */}
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search products by name, category, or size..."
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
              />
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 border-b border-slate-200 text-slate-600 uppercase text-[10px] font-bold">
                    <tr>
                      <th className="py-3.5 px-4">Product</th>
                      <th className="py-3.5 px-4">Category &amp; Size</th>
                      <th className="py-3.5 px-4 text-right">Price / Piece</th>
                      <th className="py-3.5 px-4 text-center">Status</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredProducts.map((prod) => (
                      <tr key={prod.id} className="hover:bg-slate-50/70">
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-slate-50 border border-slate-200 shrink-0">
                              <Image src={prod.image} alt={prod.name} fill className="object-contain p-1" />
                            </div>
                            <div>
                              <div className="font-black text-slate-900 text-xs">{prod.name}</div>
                              <div className="text-[11px] text-slate-500 line-clamp-1 max-w-xs">{prod.tagline}</div>
                              <div className="text-[10px] text-amber-800 font-semibold mt-0.5">{prod.lidType}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="inline-block px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold text-[10px]">
                            {prod.category}
                          </span>
                          <div className="text-[11px] text-slate-600 mt-1">{prod.size}</div>
                          <div className="text-[10px] text-slate-400">Listed MOQ: {prod.moq} Pcs</div>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <span className="text-base font-black text-amber-800 font-mono">
                            ₹{prod.unitPrice}
                          </span>
                          <span className="block text-[10px] text-slate-400">+ 18% GST</span>
                        </td>
                        <td className="py-3.5 px-4 text-center space-y-1">
                          <button
                            onClick={() => updateProduct(prod.id, { inStock: !prod.inStock })}
                            className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold cursor-pointer ${
                              prod.inStock
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                : 'bg-red-100 text-red-700 border border-red-200'
                            }`}
                          >
                            {prod.inStock ? 'Visible (Active)' : 'Hidden'}
                          </button>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              onClick={() => openEditProductModal(prod)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold text-[11px] cursor-pointer"
                            >
                              <Pencil className="w-3 h-3" />
                              <span>Edit</span>
                            </button>
                            <button
                              onClick={() => {
                                if (confirm(`Are you sure you want to delete "${prod.name}"?`)) {
                                  deleteProduct(prod.id);
                                }
                              }}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-bold text-[11px] cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add / Edit Product Modal */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[92vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <div>
                <span className="text-[10px] font-bold uppercase text-amber-700">
                  {editingProductId ? 'Edit Existing Product' : 'Create Storefront Product'}
                </span>
                <h3 className="text-xl font-black text-slate-900">
                  {editingProductId ? 'Update Product Details & Price' : 'Add New Product'}
                </h3>
              </div>
              <button
                onClick={() => setProductModalOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="flex-1 overflow-y-auto space-y-4 pr-1 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Product Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 250g Dry Fruit Paper Tube Box"
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Category *</label>
                  <input
                    type="text"
                    list="category-presets"
                    required
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900"
                  />
                  <datalist id="category-presets">
                    {PRODUCT_CATEGORY_PRESETS.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Unit Price (₹ per piece) *</label>
                  <input
                    type="number"
                    min="1"
                    step="0.5"
                    required
                    value={productForm.unitPrice}
                    onChange={(e) => setProductForm({ ...productForm, unitPrice: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Display MOQ (Min 500) *</label>
                  <input
                    type="number"
                    min="500"
                    step="100"
                    required
                    value={productForm.moq}
                    onChange={(e) => setProductForm({ ...productForm, moq: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Dimensions / Size *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ø 65 mm × 150 mm"
                    value={productForm.size}
                    onChange={(e) => setProductForm({ ...productForm, size: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Lid / Closure Type</label>
                  <input
                    type="text"
                    placeholder="e.g. Easy Open (EoE) + PP Lid"
                    value={productForm.lidType}
                    onChange={(e) => setProductForm({ ...productForm, lidType: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Wall Thickness</label>
                  <input
                    type="text"
                    placeholder="e.g. 2.0 mm Kraft Board"
                    value={productForm.wallThickness}
                    onChange={(e) => setProductForm({ ...productForm, wallThickness: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Short Tagline</label>
                <input
                  type="text"
                  placeholder="Short one-line highlight"
                  value={productForm.tagline}
                  onChange={(e) => setProductForm({ ...productForm, tagline: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  placeholder="Describe material, ideal uses, and finishing..."
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 resize-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Key Features (One per line)</label>
                <textarea
                  rows={3}
                  value={productForm.featuresText}
                  onChange={(e) => setProductForm({ ...productForm, featuresText: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 resize-none"
                />
              </div>

              {/* Image Picker & Upload */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="font-bold text-slate-800">Product Image (Upload Photo or Choose Preset)</div>
                <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-white border border-slate-300 shrink-0">
                    {productForm.image && (
                      <Image src={productForm.image} alt="Preview" fill className="object-contain p-1" />
                    )}
                  </div>
                  <div className="flex-1 space-y-2 w-full">
                    <div className="flex flex-wrap gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Photo</span>
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                      </label>

                      <select
                        value={BUILTIN_IMAGE_OPTIONS.some((b) => b.url === productForm.image) ? productForm.image : ''}
                        onChange={(e) => {
                          if (e.target.value) setProductForm({ ...productForm, image: e.target.value });
                        }}
                        className="bg-white border border-slate-300 rounded-xl px-3 py-2 text-slate-800 font-semibold cursor-pointer"
                      >
                        <option value="">-- Choose Factory Photo --</option>
                        {BUILTIN_IMAGE_OPTIONS.map((opt) => (
                          <option key={opt.url} value={opt.url}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <input
                      type="text"
                      placeholder="Or paste image URL (/images/...)"
                      value={productForm.image}
                      onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-1.5 text-[11px] text-slate-700"
                    />
                  </div>
                </div>
              </div>

              {/* Flags */}
              <div className="flex flex-wrap gap-4 pt-1">
                <label className="inline-flex items-center gap-2 cursor-pointer font-semibold text-slate-800">
                  <input
                    type="checkbox"
                    checked={productForm.foodGrade}
                    onChange={(e) => setProductForm({ ...productForm, foodGrade: e.target.checked })}
                    className="w-4 h-4 rounded text-amber-600"
                  />
                  <span>Food-Grade Safe</span>
                </label>

                <label className="inline-flex items-center gap-2 cursor-pointer font-semibold text-slate-800">
                  <input
                    type="checkbox"
                    checked={productForm.inStock}
                    onChange={(e) => setProductForm({ ...productForm, inStock: e.target.checked })}
                    className="w-4 h-4 rounded text-amber-600"
                  />
                  <span>Visible on Storefront</span>
                </label>

                <label className="inline-flex items-center gap-2 cursor-pointer font-semibold text-slate-800">
                  <input
                    type="checkbox"
                    checked={productForm.featured}
                    onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })}
                    className="w-4 h-4 rounded text-amber-600"
                  />
                  <span>Feature at Top Quick Store</span>
                </label>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-black uppercase tracking-wider shadow-md flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{editingProductId ? 'Save Changes' : 'Add Product to Store'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Order Details & Bilty Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 print:hidden">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-amber-700">Customer &amp; Dispatch Details</span>
                <h3 className="text-xl font-black text-slate-900">Order #{selectedOrder.id}</h3>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Customer Info First */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
              <div className="text-[10px] font-bold uppercase text-amber-700">Customer Information</div>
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
                Ordered Items:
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

            {/* Bilty & Dispatch Input */}
            <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-300 space-y-3">
              <h4 className="text-xs font-bold uppercase text-amber-900 tracking-wider flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-amber-700" />
                <span>Transport &amp; Bilty / LR Update</span>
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

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    const bInput = (document.getElementById('biltyInput') as HTMLInputElement)?.value;
                    const tInput = (document.getElementById('transporterInput') as HTMLInputElement)?.value;
                    updateBilty(selectedOrder.id, bInput, tInput);
                    setSelectedOrder({ ...selectedOrder, biltyNumber: bInput, transporterName: tInput });
                    alert('Bilty details updated and order marked as Dispatched.');
                  }}
                  className="flex-1 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 cursor-pointer shadow-sm"
                >
                  Save Bilty &amp; Update Dispatch
                </button>
                <button
                  onClick={() => {
                    setInvoiceOrder(selectedOrder);
                    setSelectedOrder(null);
                  }}
                  className="px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-slate-900 hover:bg-slate-800 cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Bill</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Official Printable GST Order Bill / Tax Invoice Modal */}
      <OrderInvoiceModal order={invoiceOrder} onClose={() => setInvoiceOrder(null)} />
    </main>
  );
}
