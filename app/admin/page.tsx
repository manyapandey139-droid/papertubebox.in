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
  Plus,
  Edit3,
  Trash2,
  Printer,
  RotateCcw,
  Check,
  X,
  Users,
  Upload,
  Zap,
  RefreshCw,
  Video,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Star,
  Film,
  Loader2,
  Database,
  CheckCircle2,
} from 'lucide-react';
import { useOrders } from '@/contexts/OrderContext';
import { useProducts } from '@/contexts/ProductContext';
import { useCart } from '@/contexts/CartContext';
import { useVideoCalls } from '@/contexts/VideoCallContext';
import { VideoCallBooking } from '@/app/api/video-calls/route';
import { Order } from '@/data/initialOrders';
import { ShopProduct } from '@/types';
import InvoiceBillModal from '@/components/InvoiceBillModal';
import ShareProductButton from '@/components/ShareProductButton';
import MediaDisplay from '@/components/MediaDisplay';
import { uploadOrStoreMediaWithThumb, isVideoUrl } from '@/lib/clientDb';

const PRESET_PRODUCT_IMAGES = [
  { label: '100gm Powder Box', path: '/images/spec-100g-powder-box.jpg' },
  { label: '250gm Powder Box', path: '/images/spec-250g-powder-box.jpg' },
  { label: '500gm Dry Fruit Box', path: '/images/spec-500g-dryfruit-box.jpg' },
  { label: '1 Kg Dry Fruit Box', path: '/images/spec-1kg-dryfruit-box.jpg' },
  { label: 'Dhoopbatti 65mm Box', path: '/images/spec-dhoopbatti-65mm-box.jpg' },
  { label: 'Dhoopbatti 87mm Box', path: '/images/spec-dhoopbatti-87mm-box.jpg' },
  { label: 'EoE Dual Canisters', path: '/images/product-dual-canisters.jpg' },
  { label: 'EoE PP Over-Cap', path: '/images/product-eoe-pp-cap.jpg' },
  { label: 'Silver Metal Lid Tube', path: '/images/spec-tube-silver-lid-details.jpg' },
  { label: 'Gold Metal Lid', path: '/images/product-gold-metal-lid.jpg' },
  { label: 'Classic Kraft Tube', path: '/images/tube-kraft-clean.jpg' },
  { label: 'Obsidian Black Tube', path: '/images/tube-spec-black.jpg' },
  { label: 'Royal Maroon Tube', path: '/images/tube-spec-maroon.jpg' },
  { label: '84x190mm Foil Tube (Black Cap)', path: '/images/prod-84x190-front-dims.jpg' },
  { label: '84x120mm 250g Dryfruit (Black Cap)', path: '/images/prod-84x120-250g-front.jpg' },
];

const EMPTY_PRODUCT_FORM: Omit<ShopProduct, 'id' | 'slug'> = {
  name: '',
  category: 'Masala & Powder Packaging',
  tagline: '',
  description: '',
  image: '/images/spec-100g-powder-box.jpg',
  shareThumb: undefined,
  gallery: ['/images/spec-100g-powder-box.jpg'],
  domesticPrice: 15,
  exportPrice: 24,
  comparePrice: 20,
  moq: 500,
  diameter: '65 mm (Outer)',
  height: '150 mm (6")',
  wallThickness: '1.5 - 2.0 mm',
  lid: 'Metal (Tin) Lid & Base',
  foodGrade: true,
  inStock: true,
  badge: 'NEW',
};

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState(false);

  const [activeTab, setActiveTab] = useState<'orders' | 'products' | 'moq' | 'customers' | 'videocalls'>('orders');

  const {
    orders,
    isSyncing,
    includeAllRazorpay,
    setIncludeAllRazorpay,
    refreshOrders,
    totalRevenue,
    totalOrdersCount,
    totalPiecesCount,
    currentMonthRevenue,
    monthlyBreakdown,
    updateOrderStatus,
    updateBilty,
  } = useOrders();

  const {
    products,
    categories: availableCategories,
    addCategory,
    addProduct,
    updateProduct,
    deleteProduct,
    resetProducts,
    batchUpdateMoqs,
  } = useProducts();
  const { minOrderQty, updateMinOrderQty } = useCart();
  const { bookings, updateBookingStatus, refreshVideoCalls } = useVideoCalls();

  // Order filters & modals
  const [selectedMonth, setSelectedMonth] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [billOrder, setBillOrder] = useState<Order | null>(null);

  // Dispatch & Shipping Partner form state
  const [dispatchForm, setDispatchForm] = useState({
    shippingPartner: '',
    biltyNumber: '',
    trackingUrl: '',
    dispatchAttachment: '',
    dispatchAttachmentName: '',
  });

  useEffect(() => {
    if (selectedOrder) {
      setDispatchForm({
        shippingPartner: selectedOrder.shippingPartner || selectedOrder.transporterName || '',
        biltyNumber: selectedOrder.biltyNumber || '',
        trackingUrl: selectedOrder.trackingUrl || '',
        dispatchAttachment: selectedOrder.dispatchAttachment || '',
        dispatchAttachmentName: selectedOrder.dispatchAttachmentName || '',
      });
    }
  }, [selectedOrder]);

  const handleDispatchAttachment = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert('Please attach an image or PDF file under 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDispatchForm((prev) => ({
          ...prev,
          dispatchAttachment: reader.result as string,
          dispatchAttachmentName: file.name,
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  // Flexible MOQ Settings state
  const [moqDraft, setMoqDraft] = useState<number>(500);
  const [moqSavedMsg, setMoqSavedMsg] = useState(false);
  const [boxMoqDrafts, setBoxMoqDrafts] = useState<Record<string, string>>({});
  const [savedBoxMoqId, setSavedBoxMoqId] = useState<string | null>(null);
  const [batchMoqSaved, setBatchMoqSaved] = useState(false);
  const [moqSearch, setMoqSearch] = useState('');
  const [quickBoxId, setQuickBoxId] = useState<string>('');
  const [quickBoxMoqInput, setQuickBoxMoqInput] = useState<number>(500);
  const [quickBoxSaved, setQuickBoxSaved] = useState(false);

  // Product Manager state
  const [productSearch, setProductSearch] = useState('');
  const [quickEditId, setQuickEditId] = useState<string | null>(null);
  const [quickForm, setQuickForm] = useState({
    domesticPrice: 0,
    exportPrice: 0,
    comparePrice: 0,
    moq: 500,
    inStock: true,
    stockCount: 0,
  });
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productForm, setProductForm] = useState<Omit<ShopProduct, 'id' | 'slug'>>(EMPTY_PRODUCT_FORM);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [newCategoryInput, setNewCategoryInput] = useState('');
  const [isUploadingMedia, setIsUploadingMedia] = useState(false);
  const [mediaUrlInput, setMediaUrlInput] = useState('');

  const persistCategory = (catName: string) => {
    const clean = catName.trim();
    if (!clean) return;
    addCategory(clean);
    setProductForm((prev) => ({ ...prev, category: clean }));
    setNewCategoryInput('');
    setCategoryDropdownOpen(false);
  };

  const [syncCapabilities, setSyncCapabilities] = useState<{
    environment?: string;
    hasRedis?: boolean;
    hasBlob?: boolean;
    hasGitHub?: boolean;
    canWriteLocalCode?: boolean;
  } | null>(null);

  useEffect(() => {
    fetch('/api/sync-status', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) setSyncCapabilities(d);
      })
      .catch(() => {});
  }, []);

  const exportCodeSyncJson = (filename: string, payload: unknown) => {
    const blob = new Blob([JSON.stringify(payload, null, 2) + '\n'], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    setMoqDraft(minOrderQty);
  }, [minOrderQty]);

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
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      o.id.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.phone.includes(searchQuery) ||
      (o.email || '').toLowerCase().includes(q) ||
      o.city.toLowerCase().includes(q);

    if (!matchesSearch) return false;

    if (selectedMonth !== 'all') {
      const orderMonth = (o.createdAt || '').slice(0, 7);
      if (orderMonth !== selectedMonth) return false;
    }

    return true;
  });

  const filteredProducts = products.filter((p) => {
    const q = productSearch.toLowerCase();
    return (
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.diameter.toLowerCase().includes(q)
    );
  });

  // Aggregate unique customers from orders
  const customersMap = new Map<
    string,
    {
      name: string;
      phone: string;
      countryCode: string;
      email: string;
      address: string;
      city: string;
      state: string;
      pincode: string;
      gstin: string;
      orderCount: number;
      totalPieces: number;
      totalSpent: number;
      lastOrderAt: string;
    }
  >();

  orders.forEach((o) => {
    const key = `${o.phone}-${o.customerName}`.toLowerCase();
    const existing = customersMap.get(key);
    if (existing) {
      existing.orderCount += 1;
      existing.totalPieces += o.totalPieces;
      existing.totalSpent += o.totalAmount;
    } else {
      customersMap.set(key, {
        name: o.customerName,
        phone: o.phone,
        countryCode: o.countryCode || '+91',
        email: o.email || '',
        address: o.address,
        city: o.city,
        state: o.state,
        pincode: o.pincode,
        gstin: o.gstin || '',
        orderCount: 1,
        totalPieces: o.totalPieces,
        totalSpent: o.totalAmount,
        lastOrderAt: o.createdAt,
      });
    }
  });
  const customerDirectory = Array.from(customersMap.values());

  const handleExportCSV = () => {
    if (orders.length === 0) {
      alert('There are no orders available to export yet.');
      return;
    }

    const headers = [
      'Order ID',
      'Date & Time',
      'Customer Name',
      'Country Code',
      'Phone',
      'Email',
      'City',
      'State',
      'PIN Code',
      'Address',
      'Buyer GSTIN',
      'Pricing Region',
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

    const rows = orders.map((o) => [
      o.id,
      o.createdAt,
      `"${o.customerName}"`,
      o.countryCode || '+91',
      o.phone,
      o.email || '',
      o.city,
      o.state,
      o.pincode,
      `"${o.address}"`,
      o.gstin || 'Unregistered',
      o.pricingRegion || 'india',
      `"${o.items.map((i) => `${i.name} (${i.quantity} pcs)`).join('; ')}"`,
      o.totalPieces,
      o.subtotalAmount || o.totalAmount,
      o.gstAmount || 0,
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
    link.setAttribute('download', `PaperTubeBoxes_Orders_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const openAddProductModal = () => {
    setEditingProductId(null);
    setProductForm({
      ...EMPTY_PRODUCT_FORM,
      gallery: [...EMPTY_PRODUCT_FORM.gallery],
    });
    setCategoryDropdownOpen(false);
    setNewCategoryInput('');
    setMediaUrlInput('');
    setProductModalOpen(true);
  };

  const openEditProductModal = (prod: ShopProduct) => {
    setEditingProductId(prod.id);
    setCategoryDropdownOpen(false);
    setNewCategoryInput('');
    setMediaUrlInput('');
    const initialGallery =
      Array.isArray(prod.gallery) && prod.gallery.length > 0
        ? [...prod.gallery].slice(0, 10)
        : prod.image
        ? [prod.image]
        : ['/images/spec-100g-powder-box.jpg'];
    setProductForm({
      name: prod.name,
      category: prod.category,
      tagline: prod.tagline,
      description: prod.description,
      image: prod.image,
      shareThumb: prod.shareThumb,
      gallery: initialGallery,
      domesticPrice: prod.domesticPrice,
      withBrandingDomesticPrice: prod.withBrandingDomesticPrice,
      exportPrice: prod.exportPrice,
      withBrandingExportPrice: prod.withBrandingExportPrice,
      comparePrice: prod.comparePrice || prod.domesticPrice,
      moq: prod.moq,
      diameter: prod.diameter,
      height: prod.height,
      wallThickness: prod.wallThickness,
      lid: prod.lid,
      foodGrade: prod.foodGrade,
      inStock: prod.inStock,
      stockCount: prod.stockCount,
      badge: prod.badge || '',
      exportBreakdown: prod.exportBreakdown,
    });
    setProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name.trim()) return;

    const cleanGallery = (productForm.gallery || []).filter(Boolean).slice(0, 10);
    const firstPhoto = cleanGallery.find((m) => !isVideoUrl(m));
    const coverImage =
      productForm.image && !isVideoUrl(productForm.image)
        ? productForm.image
        : firstPhoto || cleanGallery[0] || '/images/spec-100g-powder-box.jpg';
    const finalGallery =
      cleanGallery.length > 0 ? cleanGallery : [coverImage];

    const cleanForm = {
      ...productForm,
      image: coverImage,
      moq: Math.max(1, Number(productForm.moq) || 1),
      domesticPrice: Number(productForm.domesticPrice) || 10,
      exportPrice: Number(productForm.exportPrice) || 14,
      comparePrice: Number(productForm.comparePrice) || Number(productForm.domesticPrice),
      stockCount:
        productForm.stockCount !== undefined && String(productForm.stockCount) !== ''
          ? Math.max(0, Number(productForm.stockCount))
          : undefined,
      gallery: finalGallery,
    };

    if (productForm.category.trim()) {
      persistCategory(productForm.category);
    }

    if (editingProductId) {
      updateProduct(editingProductId, cleanForm);
    } else {
      addProduct(cleanForm);
    }
    setCategoryDropdownOpen(false);
    setProductModalOpen(false);
  };

  const handleMultiMediaUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;

    const currentGallery = (productForm.gallery || []).filter(Boolean);
    const remainingSlots = Math.max(0, 10 - currentGallery.length);
    if (remainingSlots === 0) {
      window.alert('Maximum 10 images/videos allowed per product. Remove one to add more.');
      return;
    }

    const toProcess = files.slice(0, remainingSlots);
    if (files.length > remainingSlots) {
      window.alert(`Only ${remainingSlots} more slot(s) available (max 10 images/videos per product).`);
    }

    setIsUploadingMedia(true);
    try {
      const uploadedItems: { url: string; shareThumb?: string }[] = [];
      for (const file of toProcess) {
        const res = await uploadOrStoreMediaWithThumb(file);
        if (res?.url) uploadedItems.push(res);
      }

      if (uploadedItems.length > 0) {
        const uploadedUrls = uploadedItems.map((u) => u.url);
        const firstThumb = uploadedItems.find((u) => u.shareThumb)?.shareThumb;

        setProductForm((prev) => {
          const isDefaultCover =
            !prev.image ||
            (prev.image === EMPTY_PRODUCT_FORM.image && prev.gallery.length <= 1);
          const base =
            isDefaultCover && prev.gallery[0] === EMPTY_PRODUCT_FORM.image
              ? []
              : prev.gallery;
          const merged = [...base, ...uploadedUrls].slice(0, 10);
          const nextCover =
            merged.find((m) => !isVideoUrl(m)) || prev.image || merged[0];
          const coverIndexInUploaded = uploadedUrls.indexOf(nextCover);
          const resolvedThumb =
            coverIndexInUploaded >= 0
              ? uploadedItems[coverIndexInUploaded]?.shareThumb
              : firstThumb || prev.shareThumb;

          return {
            ...prev,
            image: nextCover,
            shareThumb: resolvedThumb,
            gallery: merged,
          };
        });
      }
    } finally {
      setIsUploadingMedia(false);
    }
  };

  const addMediaItemToGallery = (url: string) => {
    const trimmed = url.trim();
    if (!trimmed) return;
    setProductForm((prev) => {
      if (prev.gallery.length >= 10) {
        window.alert('Maximum 10 images/videos allowed per product.');
        return prev;
      }
      const base =
        prev.gallery.length === 1 && prev.gallery[0] === EMPTY_PRODUCT_FORM.image && !editingProductId
          ? []
          : prev.gallery;
      const merged = Array.from(new Set([...base, trimmed])).slice(0, 10);
      const nextCover =
        prev.image && prev.image !== EMPTY_PRODUCT_FORM.image
          ? prev.image
          : merged.find((m) => !isVideoUrl(m)) || merged[0];
      return {
        ...prev,
        image: nextCover,
        gallery: merged,
      };
    });
  };

  const removeMediaItem = (idx: number) => {
    setProductForm((prev) => {
      const next = prev.gallery.filter((_, i) => i !== idx);
      const fallbackCover =
        next.find((m) => !isVideoUrl(m)) ||
        next[0] ||
        '/images/spec-100g-powder-box.jpg';
      const removedItem = prev.gallery[idx];
      return {
        ...prev,
        gallery: next,
        image: prev.image === removedItem ? fallbackCover : prev.image || fallbackCover,
      };
    });
  };

  const moveMediaItem = (idx: number, dir: -1 | 1) => {
    setProductForm((prev) => {
      const targetIdx = idx + dir;
      if (targetIdx < 0 || targetIdx >= prev.gallery.length) return prev;
      const copy = [...prev.gallery];
      const [moved] = copy.splice(idx, 1);
      copy.splice(targetIdx, 0, moved);
      return { ...prev, gallery: copy };
    });
  };

  // Password Lock Screen (100% English)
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
              Enter your authorized admin password to manage customer orders, invoices, revenue analytics, and storefront products.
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
                Incorrect password! Please enter the valid admin password.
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
              <span>Back to Public Storefront</span>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Admin Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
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
                Orders, Customer Details, GST Invoices &amp; Product Catalog
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'orders' ? 'bg-white text-amber-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Orders ({orders.length})
            </button>
            <button
              onClick={() => setActiveTab('products')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'products' ? 'bg-white text-amber-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Products ({products.length})
            </button>
            <button
              onClick={() => setActiveTab('moq')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 ${
                activeTab === 'moq' ? 'bg-white text-amber-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Package className="w-3.5 h-3.5 text-amber-600" />
              <span>Box-Wise MOQ ({products.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('customers')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'customers' ? 'bg-white text-amber-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Customers ({customerDirectory.length})
            </button>
            <button
              onClick={() => {
                setActiveTab('videocalls');
                refreshVideoCalls();
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 ${
                activeTab === 'videocalls' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              <span>Video Calls ({bookings.length})</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setActiveTab('products');
                openAddProductModal();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-black bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Product</span>
            </button>

            <button
              onClick={() => refreshOrders()}
              disabled={isSyncing}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition-colors cursor-pointer disabled:opacity-60"
              title="Sync live orders from Razorpay & server"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span className="hidden md:inline">{isSyncing ? 'Syncing...' : 'Sync Orders'}</span>
            </button>

            <button
              onClick={handleExportCSV}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>

            <Link
              href="/"
              className="px-3 py-2 rounded-xl text-xs font-bold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 transition-colors"
            >
              Storefront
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
      </header>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 flex-1 w-full">
        {/* Top KPI Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-1.5">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[11px] font-bold uppercase tracking-wider">Total Revenue (Incl. GST)</span>
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <DollarSign className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-950 font-mono">
              ₹{totalRevenue.toLocaleString('en-IN')}
            </div>
            <p className="text-[11px] text-slate-500">All-time cumulative order total</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border-2 border-emerald-400 shadow-sm space-y-1.5">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                This Month&apos;s Revenue
              </span>
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Calendar className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-emerald-800 font-mono">
              ₹{currentMonthRevenue.toLocaleString('en-IN')}
            </div>
            <p className="text-[11px] text-emerald-700">Current calendar month sales</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-1.5">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[11px] font-bold uppercase tracking-wider">Orders &amp; Volume</span>
              <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <Package className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-950 font-mono">
              {totalOrdersCount} <span className="text-sm font-normal text-slate-500">Orders</span>
            </div>
            <p className="text-[11px] text-slate-500">
              {totalPiecesCount.toLocaleString('en-IN')} total boxes ordered
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-1.5">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[11px] font-bold uppercase tracking-wider">Catalog Products</span>
              <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-950 font-mono">
              {products.length} <span className="text-sm font-normal text-slate-500">Items</span>
            </div>
            <button
              onClick={() => setActiveTab('products')}
              className="text-[11px] font-bold text-indigo-700 hover:underline cursor-pointer"
            >
              Manage / Add Products &rarr;
            </button>
          </div>
        </div>

        {/* Code & Cloud Sync Status Bar */}
        {syncCapabilities && (
          <div
            className={`rounded-2xl border p-4 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3 ${
              syncCapabilities.canWriteLocalCode || syncCapabilities.hasGitHub || syncCapabilities.hasRedis
                ? 'bg-emerald-50/80 border-emerald-300'
                : 'bg-amber-50/80 border-amber-300'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {syncCapabilities.canWriteLocalCode || syncCapabilities.hasGitHub || syncCapabilities.hasRedis ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <Database className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              )}
              <div className="text-xs space-y-0.5">
                <div className="font-black text-slate-900">
                  {syncCapabilities.canWriteLocalCode
                    ? 'Auto-Sync to Codebase Active (data/catalog-seed.json & data/settings-seed.json)'
                    : syncCapabilities.hasGitHub
                    ? 'GitHub Auto-Commit Sync Active (Admin changes auto-commit to repo)'
                    : syncCapabilities.hasRedis
                    ? 'Live Cloud Database Sync Active'
                    : 'Browser Persistence Mode (Add GITHUB_TOKEN + GITHUB_REPO or UPSTASH/BLOB in Vercel for cross-device live sync)'}
                </div>
                <p className="text-[11px] text-slate-600">
                  {syncCapabilities.canWriteLocalCode
                    ? 'Every product, uploaded image/video, category, and MOQ saved here automatically updates your local code files in data/ & public/uploads/. Just commit & push when ready!'
                    : 'Shared links carry a real compact image thumbnail automatically. You can also download the live seed JSONs below to update data/catalog-seed.json & data/settings-seed.json in your repo anytime.'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => exportCodeSyncJson('catalog-seed.json', products)}
                className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download catalog-seed.json</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  exportCodeSyncJson('settings-seed.json', {
                    minOrderQuantity: minOrderQty,
                    categories: availableCategories,
                  })
                }
                className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download settings-seed.json</span>
              </button>
            </div>
          </div>
        )}

        {/* Per-Box MOQ Quick Control Banner */}
        <div className="bg-white rounded-2xl border border-amber-300 p-4 sm:p-5 shadow-sm flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-black uppercase tracking-wider">
                Per-Box MOQ Control
              </span>
              <span className="text-xs font-bold text-slate-900">
                Set Different MOQ for Each Box Size &amp; Type ({products.length} Boxes)
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Every box type has its own independent MOQ (saved permanently across page refreshes). Select a box below or open the full Box-Wise MOQ table.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(() => {
              const activeQuickBox = products.find((p) => p.id === quickBoxId) ?? products[0];
              if (!activeQuickBox) return null;
              return (
                <>
                  <select
                    value={activeQuickBox.id}
                    onChange={(e) => {
                      const chosen = products.find((p) => p.id === e.target.value);
                      setQuickBoxId(e.target.value);
                      if (chosen) setQuickBoxMoqInput(chosen.moq);
                    }}
                    className="max-w-[230px] bg-slate-50 border border-slate-300 rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-900"
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} (MOQ: {p.moq})
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min={1}
                    value={quickBoxId ? quickBoxMoqInput : activeQuickBox.moq}
                    onChange={(e) => {
                      if (!quickBoxId) setQuickBoxId(activeQuickBox.id);
                      setQuickBoxMoqInput(Math.max(1, Number(e.target.value) || 1));
                    }}
                    className="w-20 bg-slate-50 border border-slate-300 rounded-xl px-2.5 py-1.5 text-xs font-black text-slate-900 text-center"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const targetId = activeQuickBox.id;
                      const nextVal = Math.max(1, quickBoxId ? quickBoxMoqInput : activeQuickBox.moq);
                      updateProduct(targetId, { moq: nextVal });
                      setBoxMoqDrafts((prev) => ({ ...prev, [targetId]: String(nextVal) }));
                      setQuickBoxSaved(true);
                      setTimeout(() => setQuickBoxSaved(false), 1800);
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs cursor-pointer"
                  >
                    {quickBoxSaved ? 'Saved!' : 'Save This Box MOQ'}
                  </button>
                </>
              );
            })()}
            <button
              type="button"
              onClick={() => setActiveTab('moq')}
              className="px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs cursor-pointer transition-colors"
            >
              Manage All Box MOQs &rarr;
            </button>
          </div>
        </div>

        {/* ==================== TAB 1: ORDERS & CUSTOMER INFO FIRST ==================== */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            {/* Monthly Breakdown */}
            {monthlyBreakdown.length > 0 && (
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                <div>
                  <h3 className="text-base font-black text-slate-950 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-amber-600" />
                    <span>Month-by-Month Revenue Summary</span>
                  </h3>
                  <p className="text-xs text-slate-500">Click any month card to filter orders below.</p>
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
                        {selectedMonth === m.monthKey ? 'Active Filter (Click to Clear)' : 'Click to filter'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Customer Orders Table (Customer Information First Column) */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-200 bg-slate-50/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-black text-slate-950 flex items-center gap-2">
                    <User className="w-5 h-5 text-amber-600" />
                    <span>Customer Orders &amp; Invoices ({filteredOrders.length})</span>
                  </h3>
                  <p className="text-xs text-slate-500">
                    Customer details displayed first for every order, followed by items, 18% GST totals, and printable Tax Bills.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-300 text-[11px] font-bold text-slate-700 cursor-pointer hover:border-amber-500">
                    <input
                      type="checkbox"
                      checked={includeAllRazorpay}
                      onChange={(e) => setIncludeAllRazorpay(e.target.checked)}
                      className="w-3.5 h-3.5 accent-amber-600"
                    />
                    <span>Show All Razorpay Payments</span>
                  </label>

                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search customer, phone, email, city..."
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
                        ? 'As soon as a customer places an order on the website, their complete contact information, shipping address, ordered items, 18% GST invoice, and payment status will appear here live.'
                        : 'No orders matched your current search or month filter. Try clearing the filters.'}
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
                    <thead className="bg-slate-100/70 border-b border-slate-200 text-slate-600 uppercase text-[10px] font-bold">
                      <tr>
                        <th className="py-3 px-4">1. Customer Information</th>
                        <th className="py-3 px-4">2. Order ID &amp; Date</th>
                        <th className="py-3 px-4">3. Ordered Items</th>
                        <th className="py-3 px-4 text-right">4. Total (Incl. 18% GST)</th>
                        <th className="py-3 px-4 text-center">5. Status</th>
                        <th className="py-3 px-4 text-center">6. Bill &amp; Dispatch</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredOrders.map((order) => {
                        const cleanPhone = order.phone.replace(/[^0-9]/g, '');
                        const codePrefix = (order.countryCode || '+91').replace('+', '');
                        const fullWaNumber = cleanPhone.startsWith(codePrefix) ? cleanPhone : `${codePrefix}${cleanPhone}`;
                        const waLink = `https://wa.me/${fullWaNumber}?text=${encodeURIComponent(
                          `Hello ${order.customerName}! This is Kabir from Paper Tube Boxes regarding your packaging order #${order.id}.`
                        )}`;

                        return (
                          <tr key={order.id} className="hover:bg-slate-50/80 transition-colors">
                            {/* 1. Customer Information FIRST */}
                            <td className="py-4 px-4 align-top space-y-1 min-w-[230px]">
                              <div className="font-black text-slate-950 text-sm flex items-center gap-1.5">
                                <span>{order.customerName}</span>
                                <span
                                  className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${
                                    order.pricingRegion === 'export'
                                      ? 'bg-blue-100 text-blue-800'
                                      : 'bg-emerald-100 text-emerald-800'
                                  }`}
                                >
                                  {order.pricingRegion === 'export' ? 'Export' : 'India'}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-slate-700 font-mono text-[11px] font-bold">
                                  {order.countryCode || '+91'} {order.phone}
                                </span>
                                <a
                                  href={waLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 text-[10px] font-bold"
                                  title="Message Customer on WhatsApp"
                                >
                                  <MessageSquare className="w-3 h-3 text-emerald-600" />
                                  <span>WhatsApp</span>
                                </a>
                              </div>
                              {order.email && (
                                <div className="text-[11px] text-slate-600">Email: {order.email}</div>
                              )}
                              <div className="text-[11px] text-slate-600 flex items-start gap-1">
                                <MapPin className="w-3 h-3 text-slate-400 shrink-0 mt-0.5" />
                                <span>
                                  {order.address}, {order.city}, {order.state} - {order.pincode}
                                </span>
                              </div>
                              {order.gstin && (
                                <div className="text-[10px] font-mono font-bold text-amber-800">
                                  GSTIN: {order.gstin}
                                </div>
                              )}
                            </td>

                            {/* 2. Order ID & Date */}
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

                            {/* 3. Ordered Items */}
                            <td className="py-4 px-4 align-top">
                              <div className="space-y-1.5 max-w-xs">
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

                            {/* 4. Order Amount with 18% GST breakdown */}
                            <td className="py-4 px-4 align-top text-right whitespace-nowrap">
                              <div className="text-base font-black text-slate-950 font-mono">
                                ₹{order.totalAmount.toLocaleString('en-IN')}
                              </div>
                              {typeof order.gstAmount === 'number' && (
                                <div className="text-[10px] text-slate-500">
                                  Sub: ₹{Number(order.subtotalAmount || 0).toLocaleString('en-IN')} + GST: ₹
                                  {Number(order.gstAmount || 0).toLocaleString('en-IN')}
                                </div>
                              )}
                              <div className="text-[10px] text-slate-500 font-semibold">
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

                            {/* 5. Status Dropdown */}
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

                              {(order.shippingPartner || order.transporterName) && (
                                <div className="mt-1 text-[10px] font-bold text-slate-700">
                                  {order.shippingPartner || order.transporterName}
                                </div>
                              )}
                              {order.biltyNumber && (
                                <div className="mt-0.5 text-[10px] font-mono text-amber-800 font-bold">
                                  LR: {order.biltyNumber}
                                </div>
                              )}
                              {order.dispatchAttachment && (
                                <div className="mt-0.5 text-[10px] font-bold text-emerald-700">
                                  Receipt Attached
                                </div>
                              )}
                            </td>

                            {/* 6. Actions: Print Bill + Shipping */}
                            <td className="py-4 px-4 align-top text-center space-y-1.5">
                              <button
                                onClick={() => setBillOrder(order)}
                                className="w-full px-3 py-1.5 rounded-lg text-[11px] font-bold bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center gap-1 cursor-pointer shadow-sm"
                              >
                                <Printer className="w-3 h-3" />
                                <span>Bill / PDF</span>
                              </button>
                              <button
                                onClick={() => setSelectedOrder(order)}
                                className="w-full px-3 py-1.5 rounded-lg text-[11px] font-bold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 cursor-pointer"
                              >
                                Shipping &amp; Bilty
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

            {/* Razorpay Settlement Guidance Card (100% English) */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1 max-w-2xl">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-emerald-600" />
                  <span className="font-bold text-xs uppercase tracking-wider text-slate-800">
                    Direct Bank Settlements via Razorpay
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  When customers pay online via UPI, cards, or net banking, funds are automatically settled into your verified bank account within T+1 working days. View live bank settlements and payouts on{' '}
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
          </div>
        )}

        {/* ==================== TAB 2: PRODUCTS MANAGER (ADD, QUICK EDIT, EDIT, DELETE) ==================== */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            {/* Store-style Top Controls Bar */}
            <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black text-slate-950 flex items-center gap-2">
                  <Package className="w-5 h-5 text-indigo-600" />
                  <span>Products Catalog ({filteredProducts.length})</span>
                </h2>
                <p className="text-xs text-slate-500">
                  Add new packaging boxes, update India (+91) &amp; Export prices, change MOQ, or remove products live.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search catalog products..."
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    className="bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 w-48 sm:w-56 focus:outline-none focus:border-indigo-600"
                  />
                </div>

                <button
                  onClick={() => {
                    if (window.confirm('Reset product catalog back to factory defaults?')) {
                      resetProducts();
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Defaults</span>
                </button>

                <button
                  onClick={openAddProductModal}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-black text-white bg-indigo-600 hover:bg-indigo-700 shadow-md cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ Add Product</span>
                </button>
              </div>
            </div>

            {/* Product Cards Grid (Clean Store Manager Style) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((prod) => {
                const isQuickEditing = quickEditId === prod.id;

                return (
                  <div
                    key={prod.id}
                    className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      {/* Image Header */}
                      <div className="relative h-48 bg-slate-50 border-b border-slate-100 overflow-hidden">
                        <MediaDisplay
                          src={prod.image}
                          alt={prod.name}
                          controls={false}
                          className="w-full h-full object-contain p-3"
                        />
                        {prod.gallery && prod.gallery.length > 1 && (
                          <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-slate-900/80 text-white text-[10px] font-bold">
                            {prod.gallery.length} Media
                          </span>
                        )}
                        <div className="absolute top-3 left-3 flex gap-1.5">
                          {prod.badge && (
                            <span className="px-2 py-0.5 rounded-md bg-emerald-500 text-white text-[10px] font-black">
                              {prod.badge}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => updateProduct(prod.id, { inStock: !prod.inStock })}
                            className={`px-2.5 py-0.5 rounded-md text-[10px] font-black cursor-pointer border transition-colors ${
                              prod.inStock
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                                : 'bg-red-600 text-white border-red-700 hover:bg-red-700'
                            }`}
                            title="Click to toggle In Stock / Out of Stock"
                          >
                            {prod.inStock ? 'In Stock (Toggle)' : 'Out of Stock (Toggle)'}
                          </button>
                        </div>
                        <span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-800 border border-indigo-200 text-[10px] font-bold">
                          Min {prod.moq}
                        </span>
                      </div>

                      {/* Details */}
                      <div className="p-5 space-y-3">
                        <div>
                          <div className="text-[10px] font-bold uppercase text-amber-700">{prod.category}</div>
                          <h4 className="font-black text-sm text-slate-950 line-clamp-1">{prod.name}</h4>
                          <p className="text-[11px] text-slate-500">
                            {prod.diameter} &times; {prod.height} &bull; {prod.lid}
                          </p>
                        </div>

                        {/* Quick Price & MOQ Editor OR Display */}
                        {isQuickEditing ? (
                          <div className="p-3 rounded-2xl bg-indigo-50 border border-indigo-200 space-y-2.5 text-xs">
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="block text-[10px] font-bold text-slate-700">India ₹/pc</label>
                                <input
                                  type="number"
                                  value={quickForm.domesticPrice}
                                  onChange={(e) =>
                                    setQuickForm({ ...quickForm, domesticPrice: Number(e.target.value) })
                                  }
                                  className="w-full bg-white border border-slate-300 rounded-lg px-2 py-1 font-bold"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold text-slate-700">Export ₹/pc</label>
                                <input
                                  type="number"
                                  value={quickForm.exportPrice}
                                  onChange={(e) =>
                                    setQuickForm({ ...quickForm, exportPrice: Number(e.target.value) })
                                  }
                                  className="w-full bg-white border border-slate-300 rounded-lg px-2 py-1 font-bold"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold text-slate-700">Compare ₹</label>
                                <input
                                  type="number"
                                  value={quickForm.comparePrice}
                                  onChange={(e) =>
                                    setQuickForm({ ...quickForm, comparePrice: Number(e.target.value) })
                                  }
                                  className="w-full bg-white border border-slate-300 rounded-lg px-2 py-1 font-bold"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold text-slate-700">Min Qty (Flexible)</label>
                                <input
                                  type="number"
                                  min={1}
                                  value={quickForm.moq}
                                  onChange={(e) =>
                                    setQuickForm({ ...quickForm, moq: Math.max(1, Number(e.target.value) || 1) })
                                  }
                                  className="w-full bg-white border border-slate-300 rounded-lg px-2 py-1 font-bold"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold text-slate-700">Stock Status</label>
                                <select
                                  value={quickForm.inStock ? 'in' : 'out'}
                                  onChange={(e) =>
                                    setQuickForm({ ...quickForm, inStock: e.target.value === 'in' })
                                  }
                                  className="w-full bg-white border border-slate-300 rounded-lg px-2 py-1 font-bold"
                                >
                                  <option value="in">In Stock</option>
                                  <option value="out">Out of Stock</option>
                                </select>
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold text-slate-700">Stock Units</label>
                                <input
                                  type="number"
                                  min={0}
                                  value={quickForm.stockCount}
                                  onChange={(e) =>
                                    setQuickForm({ ...quickForm, stockCount: Math.max(0, Number(e.target.value) || 0) })
                                  }
                                  className="w-full bg-white border border-slate-300 rounded-lg px-2 py-1 font-bold"
                                />
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={() => {
                                  updateProduct(prod.id, {
                                    domesticPrice: quickForm.domesticPrice,
                                    exportPrice: quickForm.exportPrice,
                                    comparePrice: quickForm.comparePrice,
                                    moq: quickForm.moq,
                                    inStock: quickForm.inStock,
                                    stockCount: quickForm.stockCount > 0 ? quickForm.stockCount : undefined,
                                  });
                                  setQuickEditId(null);
                                }}
                                className="flex-1 py-1.5 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center gap-1 cursor-pointer"
                              >
                                <Check className="w-3.5 h-3.5" /> Save
                              </button>
                              <button
                                onClick={() => setQuickEditId(null)}
                                className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 font-bold text-xs cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <div className="grid grid-cols-2 gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                              <div>
                                <div className="text-[10px] text-slate-500 font-semibold">India Price (+91)</div>
                                <div className="text-lg font-black text-slate-950">
                                  ₹{prod.domesticPrice}
                                  {prod.comparePrice && prod.comparePrice > prod.domesticPrice && (
                                    <span className="text-[11px] text-slate-400 line-through ml-1.5">
                                      ₹{prod.comparePrice}
                                    </span>
                                  )}
                                </div>
                                {typeof prod.withBrandingDomesticPrice === 'number' && (
                                  <div className="text-[10px] font-bold text-amber-800 mt-0.5">
                                    With Branding: ₹{prod.withBrandingDomesticPrice}/pc
                                  </div>
                                )}
                              </div>
                              <div className="text-right">
                                <div className="text-[10px] text-blue-700 font-semibold">Export Price</div>
                                <div className="text-lg font-black text-blue-800">₹{prod.exportPrice}</div>
                              </div>
                            </div>

                            {/* Per-Box Independent MOQ Inline Editor */}
                            <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-amber-50/70 border border-amber-200 text-xs">
                              <span className="text-[11px] font-bold text-amber-950">Box MOQ:</span>
                              <div className="flex items-center gap-1.5">
                                <input
                                  type="number"
                                  min={1}
                                  value={boxMoqDrafts[prod.id] ?? String(prod.moq)}
                                  onChange={(e) =>
                                    setBoxMoqDrafts((prev) => ({ ...prev, [prod.id]: e.target.value }))
                                  }
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      e.preventDefault();
                                      const nextMoq = Math.max(1, Number(boxMoqDrafts[prod.id] ?? prod.moq) || 1);
                                      updateProduct(prod.id, { moq: nextMoq });
                                      setBoxMoqDrafts((prev) => ({ ...prev, [prod.id]: String(nextMoq) }));
                                      setSavedBoxMoqId(prod.id);
                                      setTimeout(() => setSavedBoxMoqId(null), 1500);
                                    }
                                  }}
                                  className="w-20 bg-white border border-amber-300 rounded-lg px-2 py-1 text-xs font-black text-slate-900 text-center"
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    const nextMoq = Math.max(1, Number(boxMoqDrafts[prod.id] ?? prod.moq) || 1);
                                    updateProduct(prod.id, { moq: nextMoq });
                                    setBoxMoqDrafts((prev) => ({ ...prev, [prod.id]: String(nextMoq) }));
                                    setSavedBoxMoqId(prod.id);
                                    setTimeout(() => setSavedBoxMoqId(null), 1500);
                                  }}
                                  className="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-[10px] cursor-pointer"
                                >
                                  {savedBoxMoqId === prod.id ? 'Saved!' : 'Set'}
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action Bar: Quick | Edit | Share | Delete */}
                    <div className="px-5 pb-5 grid grid-cols-4 gap-2">
                      <button
                        onClick={() => {
                          setQuickEditId(prod.id);
                          setQuickForm({
                            domesticPrice: prod.domesticPrice,
                            exportPrice: prod.exportPrice,
                            comparePrice: prod.comparePrice || prod.domesticPrice,
                            moq: prod.moq,
                            inStock: prod.inStock,
                            stockCount: prod.stockCount || 0,
                          });
                        }}
                        className="py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Zap className="w-3.5 h-3.5" />
                        <span>Quick</span>
                      </button>
                      <button
                        onClick={() => openEditProductModal(prod)}
                        className="py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <ShareProductButton
                        title={prod.name}
                        path={`/products/${prod.slug}`}
                        product={prod}
                        description={`${prod.tagline} | India ₹${prod.domesticPrice}/pc`}
                        variant="compact"
                        className="w-full"
                      />
                      <button
                        onClick={() => {
                          if (window.confirm(`Delete "${prod.name}" from your storefront?`)) {
                            deleteProduct(prod.id);
                          }
                        }}
                        className="py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-bold text-xs flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== TAB 3: CUSTOMERS DIRECTORY ==================== */}
        {activeTab === 'customers' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-200 bg-slate-50/60">
              <h3 className="text-lg font-black text-slate-950 flex items-center gap-2">
                <Users className="w-5 h-5 text-amber-600" />
                <span>Customer Directory ({customerDirectory.length})</span>
              </h3>
              <p className="text-xs text-slate-500">
                Complete contact details, shipping addresses, and total spend for every customer who placed an order.
              </p>
            </div>

            {customerDirectory.length === 0 ? (
              <div className="p-12 text-center text-xs text-slate-500">
                No customers recorded yet. Customer profiles appear here automatically after orders are placed.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 border-b border-slate-200 text-slate-600 uppercase text-[10px] font-bold">
                    <tr>
                      <th className="py-3 px-4">Customer Name</th>
                      <th className="py-3 px-4">Phone &amp; Email</th>
                      <th className="py-3 px-4">Delivery Address</th>
                      <th className="py-3 px-4">GSTIN</th>
                      <th className="py-3 px-4 text-right">Orders</th>
                      <th className="py-3 px-4 text-right">Total Spend (Incl. GST)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {customerDirectory.map((c, idx) => (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="py-3.5 px-4 font-bold text-slate-950">{c.name}</td>
                        <td className="py-3.5 px-4">
                          <div className="font-mono font-bold text-slate-800">
                            {c.countryCode} {c.phone}
                          </div>
                          {c.email && <div className="text-slate-500">{c.email}</div>}
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">
                          {c.address}, {c.city}, {c.state} - {c.pincode}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-slate-700">
                          {c.gstin || 'Unregistered'}
                        </td>
                        <td className="py-3.5 px-4 text-right font-bold">
                          {c.orderCount} ({c.totalPieces.toLocaleString('en-IN')} pcs)
                        </td>
                        <td className="py-3.5 px-4 text-right font-black font-mono text-emerald-800">
                          ₹{c.totalSpent.toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB: BOX-WISE MOQ MANAGER ==================== */}
        {activeTab === 'moq' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-black text-slate-950 flex items-center gap-2">
                    <Package className="w-5 h-5 text-amber-600" />
                    <span>Per-Box MOQ Manager ({products.length} Box Types)</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Configure an independent Minimum Order Quantity (MOQ) for every box type and size. Changes save permanently and update the storefront, pricing tables, and cart validation immediately.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Filter box name, size, category..."
                      value={moqSearch}
                      onChange={(e) => setMoqSearch(e.target.value)}
                      className="pl-9 pr-4 py-2 rounded-xl border border-slate-300 bg-slate-50 text-xs font-medium text-slate-900 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const updates: Record<string, number> = {};
                      for (const p of products) {
                        const raw = boxMoqDrafts[p.id];
                        const parsed = raw !== undefined ? Math.max(1, Number(raw) || 1) : p.moq;
                        updates[p.id] = parsed;
                      }
                      batchUpdateMoqs(updates);
                      setBatchMoqSaved(true);
                      setTimeout(() => setBatchMoqSaved(false), 2500);
                    }}
                    className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-sm transition-colors"
                  >
                    <Check className="w-4 h-4" />
                    <span>{batchMoqSaved ? 'All Box MOQs Saved!' : 'Save All Box MOQs'}</span>
                  </button>
                </div>
              </div>

              <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
                {products
                  .filter((p) => {
                    const q = moqSearch.trim().toLowerCase();
                    if (!q) return true;
                    return (
                      p.name.toLowerCase().includes(q) ||
                      p.category.toLowerCase().includes(q) ||
                      p.diameter.toLowerCase().includes(q) ||
                      p.height.toLowerCase().includes(q)
                    );
                  })
                  .map((prod) => {
                    const draftStr = boxMoqDrafts[prod.id] ?? String(prod.moq);
                    const draftNum = Math.max(1, Number(draftStr) || 1);
                    const isDirty = draftNum !== prod.moq;
                    return (
                      <div
                        key={prod.id}
                        className="p-4 bg-white hover:bg-slate-50/70 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                            <MediaDisplay
                              src={prod.image}
                              alt={prod.name}
                              controls={false}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                                {prod.category}
                              </span>
                              <span className="text-[10px] font-bold text-slate-500">
                                {prod.diameter} &times; {prod.height} &bull; India ₹{prod.domesticPrice} / Export ₹{prod.exportPrice}
                              </span>
                            </div>
                            <h4 className="font-black text-sm text-slate-950 truncate mt-1">
                              {prod.name}
                            </h4>
                            <p className="text-[11px] text-slate-500">
                              Active Saved MOQ: <strong className="text-slate-900">{prod.moq} Pcs</strong>
                              {!prod.inStock && (
                                <span className="ml-2 text-red-600 font-bold">(Currently Out of Stock)</span>
                              )}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                          {[1, 100, 250, 500, 1000, 2000, 2500, 3000].map((preset) => (
                            <button
                              key={preset}
                              type="button"
                              onClick={() => {
                                setBoxMoqDrafts((prev) => ({ ...prev, [prod.id]: String(preset) }));
                                updateProduct(prod.id, { moq: preset });
                                setSavedBoxMoqId(prod.id);
                                setTimeout(() => setSavedBoxMoqId(null), 1500);
                              }}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer transition-colors ${
                                prod.moq === preset
                                  ? 'bg-amber-600 text-white border-amber-600'
                                  : 'bg-white text-slate-700 border-slate-200 hover:border-amber-400'
                              }`}
                            >
                              {preset}
                            </button>
                          ))}

                          <div className="flex items-center gap-1.5 ml-1">
                            <input
                              type="number"
                              min={1}
                              value={draftStr}
                              onChange={(e) =>
                                setBoxMoqDrafts((prev) => ({ ...prev, [prod.id]: e.target.value }))
                              }
                              className={`w-20 bg-white border rounded-lg px-2 py-1 text-xs font-black text-center ${
                                isDirty ? 'border-amber-500 ring-1 ring-amber-300' : 'border-slate-300'
                              }`}
                            />
                            <button
                              type="button"
                              onClick={() => {
                                updateProduct(prod.id, { moq: draftNum });
                                setBoxMoqDrafts((prev) => ({ ...prev, [prod.id]: String(draftNum) }));
                                setSavedBoxMoqId(prod.id);
                                setTimeout(() => setSavedBoxMoqId(null), 1500);
                              }}
                              className={`px-3 py-1.5 rounded-lg font-bold text-xs cursor-pointer transition-colors ${
                                savedBoxMoqId === prod.id
                                  ? 'bg-emerald-600 text-white'
                                  : isDirty
                                  ? 'bg-amber-600 hover:bg-amber-700 text-white'
                                  : 'bg-slate-900 hover:bg-slate-800 text-white'
                              }`}
                            >
                              {savedBoxMoqId === prod.id ? 'Saved!' : 'Save'}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Fallback MOQ for Custom 3D Configurator Orders */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-black text-slate-950">
                  Fallback MOQ for Unmatched 3D Custom Box Orders
                </h4>
                <p className="text-xs text-slate-500">
                  Used only when a customer creates a brand-new custom dimension in the 3D Configurator that does not match an existing catalog box. Active fallback: <strong>{minOrderQty} Pcs</strong>.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <input
                  type="number"
                  min={1}
                  value={moqDraft}
                  onChange={(e) => setMoqDraft(Math.max(1, Number(e.target.value) || 1))}
                  className="w-24 bg-slate-50 border border-slate-300 rounded-xl px-3 py-1.5 text-xs font-black text-slate-900 text-center"
                />
                <button
                  type="button"
                  onClick={() => {
                    updateMinOrderQty(moqDraft);
                    setMoqSavedMsg(true);
                    setTimeout(() => setMoqSavedMsg(false), 2000);
                  }}
                  className="px-4 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs cursor-pointer"
                >
                  {moqSavedMsg ? 'Saved!' : 'Save Fallback'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 4: VIDEO CALL APPOINTMENTS ==================== */}
        {activeTab === 'videocalls' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-200 bg-slate-50/60 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-black text-slate-950 flex items-center gap-2">
                  <Video className="w-5 h-5 text-indigo-600" />
                  <span>Scheduled Product Video Calls ({bookings.length})</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Customers who booked a live video call to inspect box size, lid quality, or printing samples.
                </p>
              </div>
              <button
                onClick={() => refreshVideoCalls()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Refresh Calls</span>
              </button>
            </div>

            {bookings.length === 0 ? (
              <div className="p-12 text-center text-xs text-slate-500">
                No video call appointments booked yet. Customers can schedule one directly from any product card or the top navigation bar.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 border-b border-slate-200 text-slate-600 uppercase text-[10px] font-bold">
                    <tr>
                      <th className="py-3 px-4">Booking ID</th>
                      <th className="py-3 px-4">Customer &amp; Phone</th>
                      <th className="py-3 px-4">Product to View</th>
                      <th className="py-3 px-4">Date &amp; Time Slot</th>
                      <th className="py-3 px-4">Platform &amp; Notes</th>
                      <th className="py-3 px-4 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {bookings.map((b) => {
                      const cleanPhone = b.phone.replace(/[^0-9]/g, '');
                      const code = (b.countryCode || '+91').replace('+', '');
                      const waNum = cleanPhone.startsWith(code) ? cleanPhone : `${code}${cleanPhone}`;
                      return (
                        <tr key={b.id} className="hover:bg-slate-50">
                          <td className="py-3.5 px-4 font-mono font-bold text-indigo-700">#{b.id}</td>
                          <td className="py-3.5 px-4">
                            <div className="font-black text-slate-950">{b.customerName}</div>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="font-mono text-slate-700">
                                {b.countryCode} {b.phone}
                              </span>
                              <a
                                href={`https://wa.me/${waNum}?text=${encodeURIComponent(
                                  `Hello ${b.customerName}, Kabir here from Paper Tube Boxes for your scheduled video call (#${b.id}) regarding ${b.productName}.`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-[10px]"
                              >
                                WhatsApp
                              </a>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-bold text-slate-900">{b.productName}</td>
                          <td className="py-3.5 px-4">
                            <div className="font-bold text-slate-900">{b.preferredDate}</div>
                            <div className="text-[11px] text-amber-800 font-semibold">{b.timeSlot}</div>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="font-bold text-indigo-800">{b.platform}</div>
                            {b.notes && <div className="text-[11px] text-slate-500 mt-0.5">{b.notes}</div>}
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            <select
                              value={b.status}
                              onChange={(e) =>
                                updateBookingStatus(b.id, e.target.value as VideoCallBooking['status'])
                              }
                              className="bg-white border border-slate-300 rounded-lg px-2 py-1 text-[11px] font-bold text-slate-800 cursor-pointer"
                            >
                              <option value="Scheduled">Scheduled</option>
                              <option value="Completed">Completed</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add / Edit Product Modal */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto space-y-5 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-indigo-700">
                  Catalog Manager
                </span>
                <h3 className="text-xl font-black text-slate-950">
                  {editingProductId ? 'Edit Product Details' : 'Add New Packaging Product'}
                </h3>
              </div>
              <button
                onClick={() => setProductModalOpen(false)}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Product Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 500gm Gold Lid Dry Fruit Box"
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-indigo-600"
                  />
                </div>
                <div className="relative">
                  <label className="block font-bold text-slate-700 mb-1">
                    Category * <span className="text-[10px] font-normal text-slate-500">(Click to select or add new)</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setCategoryDropdownOpen((prev) => !prev)}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-slate-900 bg-white hover:border-indigo-600 flex items-center justify-between gap-2 cursor-pointer text-left"
                  >
                    <span className="font-semibold truncate">
                      {productForm.category || 'Select a category...'}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        categoryDropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {categoryDropdownOpen && (
                    <div className="absolute left-0 right-0 top-full mt-1.5 z-30 bg-white border border-slate-300 rounded-2xl shadow-xl overflow-hidden">
                      <div className="max-h-48 overflow-y-auto divide-y divide-slate-100">
                        {availableCategories.map((cat) => {
                          const count = products.filter((p) => p.category === cat).length;
                          const isSelected = productForm.category === cat;
                          return (
                            <button
                              key={cat}
                              type="button"
                              onClick={() => {
                                setProductForm({ ...productForm, category: cat });
                                setCategoryDropdownOpen(false);
                              }}
                              className={`w-full px-3 py-2 text-left flex items-center justify-between gap-2 text-xs hover:bg-amber-50 cursor-pointer transition-colors ${
                                isSelected ? 'bg-amber-50 font-black text-amber-900' : 'text-slate-800 font-medium'
                              }`}
                            >
                              <span className="truncate">{cat}</span>
                              <span className="flex items-center gap-1.5 shrink-0">
                                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-bold">
                                  {count}
                                </span>
                                {isSelected && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="p-2.5 bg-slate-50 border-t border-slate-200 space-y-1.5">
                        <div className="text-[10px] font-bold uppercase text-slate-500">
                          Or Create New Category (Saved for Future)
                        </div>
                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            placeholder="Type new category name..."
                            value={newCategoryInput}
                            onChange={(e) => setNewCategoryInput(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                persistCategory(newCategoryInput);
                              }
                            }}
                            className="flex-1 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
                          />
                          <button
                            type="button"
                            onClick={() => persistCategory(newCategoryInput)}
                            className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-[11px] shrink-0 cursor-pointer"
                          >
                            + Add
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Short Tagline</label>
                <input
                  type="text"
                  placeholder="e.g. 83mm ID x 160mm H • Food Grade Foil Lined"
                  value={productForm.tagline}
                  onChange={(e) => setProductForm({ ...productForm, tagline: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-indigo-600"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-indigo-600"
                />
              </div>

              {/* Dual Pricing + Compare Price + MOQ */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">India Price (₹) *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    step="0.5"
                    value={productForm.domesticPrice}
                    onChange={(e) =>
                      setProductForm({ ...productForm, domesticPrice: Number(e.target.value) })
                    }
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 font-black text-slate-900"
                  />
                </div>
                <div>
                  <label className="block font-bold text-blue-800 mb-1">Export Price (₹) *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    step="0.5"
                    value={productForm.exportPrice}
                    onChange={(e) =>
                      setProductForm({ ...productForm, exportPrice: Number(e.target.value) })
                    }
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 font-black text-blue-800"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">MRP / Compare ₹</label>
                  <input
                    type="number"
                    min={0}
                    value={productForm.comparePrice || 0}
                    onChange={(e) =>
                      setProductForm({ ...productForm, comparePrice: Number(e.target.value) })
                    }
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 font-bold text-slate-700"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Min Qty (MOQ)</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={productForm.moq}
                    onChange={(e) =>
                      setProductForm({ ...productForm, moq: Math.max(1, Number(e.target.value) || 1) })
                    }
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 font-bold text-slate-900"
                  />
                </div>
              </div>

              {/* Dimensions & Specs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Diameter</label>
                  <input
                    type="text"
                    value={productForm.diameter}
                    onChange={(e) => setProductForm({ ...productForm, diameter: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Height</label>
                  <input
                    type="text"
                    value={productForm.height}
                    onChange={(e) => setProductForm({ ...productForm, height: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Closure Lid</label>
                  <input
                    type="text"
                    value={productForm.lid}
                    onChange={(e) => setProductForm({ ...productForm, lid: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Badge (e.g. 20% OFF)</label>
                  <input
                    type="text"
                    value={productForm.badge || ''}
                    onChange={(e) => setProductForm({ ...productForm, badge: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2"
                  />
                </div>
              </div>

              {/* Multi-Media Gallery Uploader (Up to 10 Images or Videos) */}
              <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <label className="block font-bold text-slate-800">
                      Product Photos &amp; Videos ({productForm.gallery.length}/10)
                    </label>
                    <p className="text-[11px] text-slate-500">
                      Select up to 10 images or product videos (MP4/WebM/MOV) at once, or mix with presets &amp; URLs.
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${
                      productForm.gallery.length >= 10
                        ? 'bg-amber-100 text-amber-900'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {10 - productForm.gallery.length} Slots Left
                  </span>
                </div>

                {/* Upload + Preset + URL Controls */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <label
                    className={`flex items-center justify-center gap-1.5 bg-white border-2 border-dashed border-indigo-400 rounded-xl px-3 py-2.5 text-indigo-700 font-bold cursor-pointer hover:bg-indigo-50 transition-colors ${
                      isUploadingMedia ? 'opacity-60 pointer-events-none' : ''
                    }`}
                  >
                    {isUploadingMedia ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Upload className="w-4 h-4" />
                    )}
                    <span>
                      {isUploadingMedia
                        ? 'Uploading Media...'
                        : 'Select Photos / Videos (Up to 10)'}
                    </span>
                    <input
                      type="file"
                      multiple
                      accept="image/*,video/*"
                      onChange={handleMultiMediaUpload}
                      className="hidden"
                    />
                  </label>

                  <select
                    value=""
                    onChange={(e) => {
                      if (e.target.value) addMediaItemToGallery(e.target.value);
                    }}
                    className="bg-white border border-slate-300 rounded-xl px-3 py-2.5 font-semibold text-slate-800"
                  >
                    <option value="">+ Add Factory Blueprint Image...</option>
                    {PRESET_PRODUCT_IMAGES.map((img) => (
                      <option key={img.path} value={img.path}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Or paste Image / Video URL (/images/... or https://...mp4)"
                    value={mediaUrlInput}
                    onChange={(e) => setMediaUrlInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addMediaItemToGallery(mediaUrlInput);
                        setMediaUrlInput('');
                      }
                    }}
                    className="flex-1 bg-white border border-slate-300 rounded-xl px-3 py-1.5 font-mono text-[11px]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      addMediaItemToGallery(mediaUrlInput);
                      setMediaUrlInput('');
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-[11px] shrink-0 cursor-pointer"
                  >
                    + Add URL
                  </button>
                </div>

                {/* Live Preview Grid of Added Photos & Videos */}
                {productForm.gallery.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-1">
                    {productForm.gallery.map((mediaSrc, idx) => {
                      const isVid = isVideoUrl(mediaSrc);
                      const isCover = productForm.image === mediaSrc;
                      return (
                        <div
                          key={`${mediaSrc.slice(0, 40)}-${idx}`}
                          className={`relative rounded-xl border bg-white overflow-hidden p-1.5 space-y-1.5 ${
                            isCover
                              ? 'border-amber-500 ring-2 ring-amber-300'
                              : 'border-slate-200'
                          }`}
                        >
                          <div className="relative h-20 w-full rounded-lg overflow-hidden bg-slate-100">
                            <MediaDisplay
                              src={mediaSrc}
                              alt={`Slide ${idx + 1}`}
                              controls={false}
                              muted
                              className="w-full h-full object-contain"
                            />
                            <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-slate-900/75 text-white text-[9px] font-bold">
                              #{idx + 1}
                            </span>
                            {isVid && (
                              <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-indigo-600 text-white text-[9px] font-bold inline-flex items-center gap-0.5">
                                <Film className="w-2.5 h-2.5" /> Video
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => removeMediaItem(idx)}
                              title="Remove media"
                              className="absolute top-1 right-1 p-1 rounded-full bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                            >
                              <X className="w-2.5 h-2.5" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between gap-1">
                            <button
                              type="button"
                              onClick={() => moveMediaItem(idx, -1)}
                              disabled={idx === 0}
                              className="p-1 rounded bg-slate-100 hover:bg-slate-200 disabled:opacity-30 cursor-pointer"
                              title="Move left"
                            >
                              <ChevronLeft className="w-3 h-3" />
                            </button>

                            {!isVid && (
                              <button
                                type="button"
                                onClick={() =>
                                  setProductForm((prev) => ({ ...prev, image: mediaSrc }))
                                }
                                className={`flex-1 py-0.5 rounded text-[9px] font-bold flex items-center justify-center gap-0.5 cursor-pointer ${
                                  isCover
                                    ? 'bg-amber-500 text-white'
                                    : 'bg-slate-100 hover:bg-amber-100 text-slate-700'
                                }`}
                                title="Set as main card cover photo"
                              >
                                <Star className="w-2.5 h-2.5" />
                                <span>{isCover ? 'Cover' : 'Set Cover'}</span>
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => moveMediaItem(idx, 1)}
                              disabled={idx === productForm.gallery.length - 1}
                              className="p-1 rounded bg-slate-100 hover:bg-slate-200 disabled:opacity-30 cursor-pointer"
                              title="Move right"
                            >
                              <ChevronRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Checkboxes & Stock Options */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1 items-center">
                <label className="flex items-center gap-2 font-bold text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.foodGrade}
                    onChange={(e) => setProductForm({ ...productForm, foodGrade: e.target.checked })}
                    className="w-4 h-4 accent-emerald-600"
                  />
                  <span>Food-Grade Certified</span>
                </label>

                <label className="flex items-center gap-2 font-bold text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.inStock}
                    onChange={(e) => setProductForm({ ...productForm, inStock: e.target.checked })}
                    className="w-4 h-4 accent-emerald-600"
                  />
                  <span>In Stock (Available to Order)</span>
                </label>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-0.5">
                    Stock Count (Optional Pcs)
                  </label>
                  <input
                    type="number"
                    min={0}
                    placeholder="e.g. 50000"
                    value={productForm.stockCount ?? ''}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        stockCount: e.target.value === '' ? undefined : Math.max(0, Number(e.target.value)),
                      })
                    }
                    className="w-full border border-slate-300 rounded-xl px-3 py-1.5 font-bold"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black uppercase tracking-wider shadow-md cursor-pointer"
                >
                  {editingProductId ? 'Save Product Changes' : 'Publish Product to Store'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Order Details & Bilty Update Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5 max-h-[92vh] overflow-y-auto animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-amber-700">Order &amp; Dispatch Dossier</span>
                <h3 className="text-xl font-black text-slate-900">Order #{selectedOrder.id}</h3>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
              <div className="font-bold text-slate-900 text-sm">{selectedOrder.customerName}</div>
              <div className="text-slate-600">
                Phone: {selectedOrder.countryCode || '+91'} {selectedOrder.phone}
              </div>
              {selectedOrder.email && <div className="text-slate-600">Email: {selectedOrder.email}</div>}
              <div className="text-slate-600">
                Address: {selectedOrder.address}, {selectedOrder.city}, {selectedOrder.state} - {selectedOrder.pincode}
              </div>
              {selectedOrder.gstin && (
                <div className="text-emerald-700 font-bold">GSTIN: {selectedOrder.gstin}</div>
              )}
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase text-slate-700 tracking-wider">
                Ordered Items ({selectedOrder.totalPieces} Pcs):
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

            <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-300 space-y-3">
              <h4 className="text-xs font-bold uppercase text-amber-900 tracking-wider flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-amber-700" />
                <span>Shipping Partner, Bilty &amp; Attachment</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-600 mb-1">
                    Select / Enter Shipping Partner:
                  </label>
                  <select
                    value={
                      ['Delhivery', 'VRL Logistics', 'TCI Freight', 'BlueDart', 'DTDC', 'Safexpress', 'Trackon', 'Porter'].includes(
                        dispatchForm.shippingPartner
                      )
                        ? dispatchForm.shippingPartner
                        : 'CUSTOM'
                    }
                    onChange={(e) => {
                      if (e.target.value !== 'CUSTOM') {
                        setDispatchForm((prev) => ({ ...prev, shippingPartner: e.target.value }));
                      }
                    }}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-900 mb-1.5"
                  >
                    <option value="CUSTOM">Custom / Other Partner</option>
                    <option value="Delhivery">Delhivery</option>
                    <option value="VRL Logistics">VRL Logistics</option>
                    <option value="TCI Freight">TCI Freight</option>
                    <option value="BlueDart">BlueDart</option>
                    <option value="DTDC">DTDC</option>
                    <option value="Safexpress">Safexpress</option>
                    <option value="Trackon">Trackon</option>
                    <option value="Porter">Porter</option>
                  </select>
                  <input
                    type="text"
                    placeholder="e.g. VRL Logistics / Custom Transport"
                    value={dispatchForm.shippingPartner}
                    onChange={(e) =>
                      setDispatchForm((prev) => ({ ...prev, shippingPartner: e.target.value }))
                    }
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-1.5 text-xs text-slate-900"
                  />
                </div>

                <div className="space-y-2">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-600 mb-1">
                      Bilty / LR / AWB Tracking Number:
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. KAN-94821"
                      value={dispatchForm.biltyNumber}
                      onChange={(e) =>
                        setDispatchForm((prev) => ({ ...prev, biltyNumber: e.target.value }))
                      }
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-1.5 text-xs text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-600 mb-1">
                      Tracking URL (Optional):
                    </label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={dispatchForm.trackingUrl}
                      onChange={(e) =>
                        setDispatchForm((prev) => ({ ...prev, trackingUrl: e.target.value }))
                      }
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-1.5 text-xs text-slate-900"
                    />
                  </div>
                </div>
              </div>

              {/* Attach Bilty / Shipping Receipt File */}
              <div className="bg-white rounded-xl border border-amber-200 p-3 space-y-2 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-slate-700">
                    Attach Shipping Receipt / Bilty Slip / Label (Image or PDF):
                  </span>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-[11px] cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{dispatchForm.dispatchAttachment ? 'Replace File' : 'Attach File'}</span>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={handleDispatchAttachment}
                      className="hidden"
                    />
                  </label>
                </div>

                {dispatchForm.dispatchAttachment && (
                  <div className="flex items-center justify-between gap-2 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5 text-[11px]">
                    <span className="font-bold text-emerald-800 truncate">
                      Attached: {dispatchForm.dispatchAttachmentName || 'dispatch-receipt'}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={dispatchForm.dispatchAttachment}
                        download={dispatchForm.dispatchAttachmentName || `bilty-${selectedOrder.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-blue-700 underline"
                      >
                        View
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          setDispatchForm((prev) => ({
                            ...prev,
                            dispatchAttachment: '',
                            dispatchAttachmentName: '',
                          }))
                        }
                        className="font-bold text-red-600 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    updateBilty(
                      selectedOrder.id,
                      dispatchForm.biltyNumber,
                      dispatchForm.shippingPartner,
                      {
                        shippingPartner: dispatchForm.shippingPartner,
                        trackingUrl: dispatchForm.trackingUrl,
                        dispatchAttachment: dispatchForm.dispatchAttachment,
                        dispatchAttachmentName: dispatchForm.dispatchAttachmentName,
                      }
                    );
                    setSelectedOrder({
                      ...selectedOrder,
                      biltyNumber: dispatchForm.biltyNumber,
                      transporterName: dispatchForm.shippingPartner,
                      shippingPartner: dispatchForm.shippingPartner,
                      trackingUrl: dispatchForm.trackingUrl,
                      dispatchAttachment: dispatchForm.dispatchAttachment,
                      dispatchAttachmentName: dispatchForm.dispatchAttachmentName,
                      orderStatus:
                        dispatchForm.biltyNumber || dispatchForm.shippingPartner || dispatchForm.dispatchAttachment
                          ? 'Dispatched (Bilty)'
                          : selectedOrder.orderStatus,
                    });
                    alert('Shipping partner, Bilty & attachment saved!');
                  }}
                  className="flex-1 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 cursor-pointer shadow-sm"
                >
                  Save Shipping &amp; Mark Dispatched
                </button>
                <button
                  onClick={() => {
                    setBillOrder(selectedOrder);
                  }}
                  className="px-4 py-2.5 rounded-xl font-bold text-xs text-white bg-slate-900 hover:bg-slate-800 cursor-pointer flex items-center gap-1"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Bill / PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Printable Tax Invoice Modal */}
      <InvoiceBillModal order={billOrder} onClose={() => setBillOrder(null)} />
    </main>
  );
}
