'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import ShareProductButton from '@/components/ShareProductButton';
import MediaDisplay from '@/components/MediaDisplay';
import { isVideoUrl } from '@/lib/clientDb';
import {
  ShoppingBag,
  Zap,
  Globe,
  Search,
  Check,
  Heart,
  Package,
  SlidersHorizontal,
  Ban,
  Video,
  ChevronLeft,
  ChevronRight,
  Film,
} from 'lucide-react';
import { useProducts } from '@/contexts/ProductContext';
import { useRegion } from '@/contexts/RegionContext';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useVideoCalls } from '@/contexts/VideoCallContext';
import { COMPANY_INFO, QUANTITY_OPTIONS } from '@/data/products';
import { openSampleKitPopup } from '@/components/SampleKitPopup';

export default function QuickStorefront() {
  const { products } = useProducts();
  const { isExport, customer, setIsLoginModalOpen, getPrice } = useRegion();
  const { addToCart, buyNow, minOrderQty } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { openVideoCallModal } = useVideoCalls();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [qtyByProduct, setQtyByProduct] = useState<Record<string, number>>({});
  const [slideByProduct, setSlideByProduct] = useState<Record<string, number>>({});
  const [brandingByProduct, setBrandingByProduct] = useState<Record<string, boolean>>({});

  const categories = [
    'All',
    ...Array.from(new Set(products.map((p) => p.category))).sort((a, b) => {
      if (a === 'Sample Kits') return -1;
      if (b === 'Sample Kits') return 1;
      return 0;
    }),
  ];

  const filtered = products
    .filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.diameter.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    })
    .sort((a, b) => {
      const aSample = a.category === 'Sample Kits' || a.id.startsWith('prod-sample-kit-') ? 0 : 1;
      const bSample = b.category === 'Sample Kits' || b.id.startsWith('prod-sample-kit-') ? 0 : 1;
      return aSample - bSample;
    });

  const getProductQty = (id: string, defaultMoq: number) => {
    const minFallback = Math.max(1, defaultMoq || minOrderQty);
    return qtyByProduct[id] ?? minFallback;
  };

  return (
    <section id="shop" className="py-10 lg:py-14 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Friendly Storefront Header + Region Pricing Banner */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold uppercase tracking-wider">
                <Package className="w-3.5 h-3.5 text-amber-700" />
                <span>Direct Factory Catalog ({filtered.length} Boxes)</span>
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                  isExport
                    ? 'bg-blue-50 text-blue-800 border-blue-200'
                    : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                }`}
              >
                <Globe className="w-3 h-3" />
                <span>
                  {isExport
                    ? `International Export Pricing (${customer.countryCode})`
                    : 'India Domestic Pricing (+91)'}
                </span>
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Shop Paper Tube Boxes
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Select box size &amp; quantity (bulk orders start from <strong>5,000 pcs</strong>; Sample Kits start from <strong>1 kit</strong>) &bull; <strong>18% GST</strong> applied at checkout.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            {/* Search Box */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search 100g, 500g, 65mm, dhoop..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
              />
            </div>

            {/* Sample Kit Trial CTA */}
            <button
              type="button"
              onClick={openSampleKitPopup}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 shadow-sm cursor-pointer transition-colors shrink-0"
            >
              <Package className="w-4 h-4 text-amber-700" />
              <span>Try Sample Kit (₹999)</span>
            </button>

            {/* Book Video Call CTA */}
            <button
              onClick={() => openVideoCallModal()}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm cursor-pointer transition-colors shrink-0"
            >
              <Video className="w-4 h-4" />
              <span>Book Video Call</span>
            </button>

            {/* Region Phone Login CTA */}
            <button
              onClick={() => setIsLoginModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white shadow-sm cursor-pointer transition-colors shrink-0"
            >
              <Globe className="w-4 h-4 text-amber-400" />
              <span>
                {customer.isLoggedIn
                  ? `${customer.countryCode} ${customer.phone} (Switch)`
                  : 'Login (+91 / Global Rates)'}
              </span>
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 mr-1 shrink-0">
            <SlidersHorizontal className="w-3.5 h-3.5" /> Filter:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-amber-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Clean User-Friendly E-Commerce Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => {
            const hasBrandingOption = typeof product.withBrandingDomesticPrice === 'number';
            const isBranded = hasBrandingOption ? Boolean(brandingByProduct[product.id]) : false;
            const unitDom = isBranded
              ? product.withBrandingDomesticPrice!
              : product.domesticPrice;
            const unitExp = isBranded
              ? product.withBrandingExportPrice ?? product.exportPrice
              : product.exportPrice;
            const activePrice = Number(getPrice(unitDom, unitExp) || 0);
            const qty = getProductQty(product.id, product.moq);
            const inWishlist = isInWishlist(product.id);
            const lineEstimate = activePrice * qty;
            const isOutOfStock = product.inStock === false;
            const selectedFinishLabel = hasBrandingOption
              ? isBranded
                ? 'With Branding (Custom Print)'
                : 'Non-Print (Plain Kraft)'
              : isExport
              ? 'Export Standard'
              : 'Kraft / Custom Print';
            const cartItemId = hasBrandingOption
              ? `${product.id}::${isBranded ? 'branded' : 'nonprint'}`
              : product.id;

            const minAllowedBulk = Math.max(1, product.moq);
            const qtyValues =
              product.moq <= 10
                ? Array.from(new Set([product.moq, 1, 2, 3, 5, 10])).sort((a, b) => a - b)
                : Array.from(
                    new Set([
                      minAllowedBulk,
                      ...(minAllowedBulk <= 2000 ? [3000, 4000] : []),
                      ...QUANTITY_OPTIONS.map((o) => o.value).filter((v) => v >= minAllowedBulk),
                    ])
                  ).sort((a, b) => a - b);

            const mediaList =
              product.gallery && product.gallery.length > 0
                ? product.gallery
                : [product.image];
            const activeSlide = (slideByProduct[product.id] ?? 0) % mediaList.length;
            const currentMedia = mediaList[activeSlide] || product.image;

            return (
              <div
                key={product.id}
                className={`bg-white rounded-2xl border shadow-sm transition-all flex flex-col overflow-hidden group ${
                  isOutOfStock
                    ? 'border-red-200 opacity-90'
                    : 'border-slate-200 hover:border-amber-500 hover:shadow-lg'
                }`}
              >
                {/* Clean Media Area (Supports up to 10 Photos & Videos) */}
                <div className="relative w-full h-56 bg-slate-50 border-b border-slate-100">
                  <Link href={`/products/${product.slug}`} className="block relative w-full h-full">
                    <MediaDisplay
                      src={currentMedia}
                      alt={product.name}
                      controls={isVideoUrl(currentMedia)}
                      className={`w-full h-full object-contain p-3 transition-transform duration-300 ${
                        isOutOfStock ? 'grayscale opacity-70' : 'group-hover:scale-105'
                      }`}
                    />
                  </Link>

                  {mediaList.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setSlideByProduct((prev) => ({
                            ...prev,
                            [product.id]:
                              (activeSlide - 1 + mediaList.length) % mediaList.length,
                          }));
                        }}
                        aria-label="Previous slide"
                        className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/90 hover:bg-white shadow text-slate-800 z-10 cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setSlideByProduct((prev) => ({
                            ...prev,
                            [product.id]: (activeSlide + 1) % mediaList.length,
                          }));
                        }}
                        aria-label="Next slide"
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/90 hover:bg-white shadow text-slate-800 z-10 cursor-pointer"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                      <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-slate-900/75 text-white text-[10px] font-bold z-10 inline-flex items-center gap-1">
                        {isVideoUrl(currentMedia) && <Film className="w-3 h-3" />}
                        <span>
                          {activeSlide + 1}/{mediaList.length}
                        </span>
                      </span>
                    </>
                  )}

                  {/* Top-left discount/stock badge */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {isOutOfStock ? (
                      <span className="px-2.5 py-0.5 rounded-md bg-red-600 text-white text-[10px] font-black uppercase tracking-wider shadow-sm">
                        OUT OF STOCK
                      </span>
                    ) : (
                      product.badge && (
                        <span className="px-2.5 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-black uppercase tracking-wider shadow-sm">
                          {product.badge}
                        </span>
                      )
                    )}
                    <span className="px-2 py-0.5 rounded-md bg-white/95 text-slate-800 border border-slate-200 text-[10px] font-bold">
                      Min {product.moq} Pcs
                    </span>
                  </div>

                  {/* Share + Wishlist Heart */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
                    <ShareProductButton
                      title={product.name}
                      path={`/products/${product.slug}`}
                      product={product}
                      description={`${product.tagline} | Starting ₹${activePrice}/pc`}
                      variant="icon"
                    />
                    <button
                      onClick={() =>
                        toggleWishlist({
                          id: product.id,
                          name: product.name,
                          tagline: product.tagline,
                          priceRange: `₹${activePrice} / pc`,
                          image: product.image,
                          moq: `${product.moq} Pcs`,
                        })
                      }
                      aria-label="Toggle wishlist"
                      className="p-2 rounded-full bg-white/95 hover:bg-white shadow-sm border border-slate-200 text-slate-500 hover:text-red-500 cursor-pointer"
                    >
                      <Heart className={`w-4 h-4 ${inWishlist ? 'text-red-500 fill-red-500' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Card Details & Direct Actions */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                        {product.category}
                      </span>
                      <span
                        className={`text-[10px] font-bold ${
                          isOutOfStock ? 'text-red-600' : 'text-emerald-700'
                        }`}
                      >
                        {isOutOfStock
                          ? 'Currently Out of Stock'
                          : product.stockCount !== undefined
                          ? `${product.stockCount.toLocaleString('en-IN')} pcs in stock`
                          : 'In Stock'}
                      </span>
                    </div>
                    <Link
                      href={`/products/${product.slug}`}
                      className="block text-base font-black text-slate-950 hover:text-amber-700 leading-snug transition-colors"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs text-slate-500">{product.tagline}</p>

                    {/* Price Row (Dynamic +91 Domestic vs Export Price) */}
                    <div className="pt-2 flex items-baseline justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-black text-slate-950">
                          ₹{activePrice.toFixed(0)}
                        </span>
                        <span className="text-xs text-slate-500">/ pc</span>
                        {!isExport && product.comparePrice && product.comparePrice > activePrice && (
                          <span className="text-xs text-slate-400 line-through">
                            ₹{product.comparePrice}
                          </span>
                        )}
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          isExport
                            ? 'bg-blue-50 text-blue-800 border border-blue-200'
                            : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        }`}
                      >
                        {isExport ? 'Export Rate' : 'India Rate (+91)'}
                      </span>
                    </div>

                    {hasBrandingOption && (
                      <div className="pt-2 grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setBrandingByProduct((prev) => ({ ...prev, [product.id]: false }))
                          }
                          className={`py-1.5 px-2 rounded-xl text-[11px] font-bold border cursor-pointer transition-colors ${
                            !isBranded
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-amber-400'
                          }`}
                        >
                          Non-Print: ₹{getPrice(product.domesticPrice, product.exportPrice)}/pc
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setBrandingByProduct((prev) => ({ ...prev, [product.id]: true }))
                          }
                          className={`py-1.5 px-2 rounded-xl text-[11px] font-bold border cursor-pointer transition-colors ${
                            isBranded
                              ? 'bg-amber-600 text-white border-amber-600'
                              : 'bg-amber-50 text-amber-900 border-amber-200 hover:border-amber-400'
                          }`}
                        >
                          With Branding: ₹
                          {getPrice(
                            product.withBrandingDomesticPrice!,
                            product.withBrandingExportPrice ?? product.exportPrice
                          )}
                          /pc
                        </button>
                      </div>
                    )}

                    {hasBrandingOption && isBranded && (
                      <p className="text-[10px] text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 mt-1.5 leading-snug font-medium">
                        For custom printing, please send your design on{' '}
                        <a
                          href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                            `Hello Kabir, I want custom printing on "${product.name}". Sharing my artwork/logo here.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-emerald-700 font-bold underline"
                        >
                          WhatsApp: +91 7007832410
                        </a>
                      </p>
                    )}

                    {isExport && product.exportBreakdown && (
                      <div className="mt-2 p-2.5 rounded-xl bg-blue-50/70 border border-blue-200 text-[10px] text-blue-950 space-y-0.5">
                        <div className="font-bold">Export Finish Options ({product.diameter}):</div>
                        <div className="flex justify-between">
                          <span>Plain: ₹{product.exportBreakdown.plain}</span>
                          <span>Printed: ₹{product.exportBreakdown.printed}</span>
                          <span>Premium: ₹{product.exportBreakdown.premiumFull}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Specs summary pills */}
                  <div className="flex flex-wrap gap-1.5 text-[10px] text-slate-600">
                    <span className="px-2 py-0.5 rounded bg-slate-100 font-semibold">
                      {product.diameter} &times; {product.height}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 font-semibold">
                      {product.lid}
                    </span>
                    {product.foodGrade && (
                      <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-semibold inline-flex items-center gap-0.5">
                        <Check className="w-3 h-3" /> Food Safe
                      </span>
                    )}
                  </div>

                  {/* Quantity Dropdown + Direct Add to Cart / Buy Now */}
                  <div className="space-y-2.5 pt-2 border-t border-slate-100">
                    <div className="flex items-center justify-between gap-2">
                      <label className="text-[11px] font-bold text-slate-700 shrink-0">
                        Order Qty:
                      </label>
                      <select
                        disabled={isOutOfStock}
                        value={qty}
                        onChange={(e) =>
                          setQtyByProduct((prev) => ({
                            ...prev,
                            [product.id]: Number(e.target.value),
                          }))
                        }
                        className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-900 focus:outline-none focus:border-amber-600 cursor-pointer disabled:opacity-50"
                      >
                        {qtyValues.map((val) => (
                          <option key={val} value={val}>
                            {val.toLocaleString('en-IN')} Pcs
                          </option>
                        ))}
                      </select>
                      <span className="text-xs font-black text-amber-800 shrink-0">
                        ₹{lineEstimate.toLocaleString('en-IN')}
                      </span>
                    </div>

                    {product.moq > 10 && (
                      <p className="text-[10px] text-slate-500 leading-snug">
                        Need fewer than {minAllowedBulk.toLocaleString('en-IN')} pcs?{' '}
                        <a
                          href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                            `Hello Kabir, I need fewer than ${minAllowedBulk.toLocaleString('en-IN')} pcs of "${product.name}". Please assist.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-emerald-700 font-bold hover:underline"
                        >
                          WhatsApp us on +91 7007832410
                        </a>
                      </p>
                    )}

                    {isOutOfStock ? (
                      <div className="w-full py-2.5 px-3 rounded-xl font-bold text-xs text-red-700 bg-red-50 border border-red-200 flex items-center justify-center gap-1.5">
                        <Ban className="w-3.5 h-3.5" />
                        <span>Out of Stock — Check Back Soon</span>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() =>
                            addToCart({
                              id: cartItemId,
                              name: product.name,
                              size: `${product.diameter} x ${product.height}`,
                              quantity: qty,
                              unitPrice: activePrice,
                              minMoq: product.moq,
                              image: product.image,
                              finish: selectedFinishLabel,
                              lid: product.lid,
                            })
                          }
                          className="py-2.5 px-3 rounded-xl font-bold text-xs text-amber-900 bg-amber-100 hover:bg-amber-200 border border-amber-300 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>+ Add to Cart</span>
                        </button>

                        <button
                          onClick={() =>
                            buyNow({
                              id: cartItemId,
                              name: product.name,
                              size: `${product.diameter} x ${product.height}`,
                              quantity: qty,
                              unitPrice: activePrice,
                              minMoq: product.moq,
                              image: product.image,
                              finish: selectedFinishLabel,
                              lid: product.lid,
                            })
                          }
                          className="py-2.5 px-3 rounded-xl font-black text-xs text-white bg-amber-600 hover:bg-amber-700 shadow-sm flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <Zap className="w-3.5 h-3.5" />
                          <span>Buy Now</span>
                        </button>
                      </div>
                    )}

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openVideoCallModal(product.name)}
                        className="flex-1 py-2 px-3 rounded-xl font-bold text-[11px] text-indigo-800 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <Video className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Video Call</span>
                      </button>

                      <ShareProductButton
                        title={product.name}
                        path={`/products/${product.slug}`}
                        product={product}
                        description={`${product.tagline} | Starting ₹${activePrice}/pc`}
                        variant="compact"
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
