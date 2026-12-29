'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import ShareProductButton from '@/components/ShareProductButton';
import MediaDisplay from '@/components/MediaDisplay';
import { isVideoUrl } from '@/lib/clientDb';
import { decodeProductShareParam } from '@/lib/shareProductCodec';
import { PRODUCT_CATEGORIES, COMPANY_INFO, QUANTITY_OPTIONS } from '@/data/products';
import { useProducts } from '@/contexts/ProductContext';
import { useRegion } from '@/contexts/RegionContext';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useVideoCalls } from '@/contexts/VideoCallContext';
import {
  Check,
  MessageSquare,
  Package,
  Ruler,
  ShoppingBag,
  Zap,
  Globe,
  Heart,
  Mail,
  Video,
  Ban,
  ArrowLeft,
  Film,
  Loader2,
} from 'lucide-react';

export default function ProductDetailView({ slug }: { slug: string }) {
  const searchParams = useSearchParams();
  const { products, getBoxMoq, isHydrated, hasPersistedCatalog } = useProducts();
  const { isExport, customer, setIsLoginModalOpen, getPrice } = useRegion();
  const { addToCart, buyNow } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { openVideoCallModal } = useVideoCalls();

  const sharedProduct = decodeProductShareParam(searchParams.get('p'));
  const localMatch = products.find((p) => p.slug === slug || p.id === slug);
  // If client device only has unedited defaults while Admin shared a live snapshot (?p=), prefer the shared snapshot;
  // if this device/server has persisted richer catalog media, prefer localMatch.
  const product =
    localMatch && (hasPersistedCatalog || !sharedProduct)
      ? localMatch
      : sharedProduct || localMatch;
  const category = PRODUCT_CATEGORIES.find((c) => c.slug === slug || c.id === slug);

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedQty, setSelectedQty] = useState<number | null>(null);
  const [isBrandedSelected, setIsBrandedSelected] = useState(false);

  if (!product && !category && !isHydrated) {
    return (
      <main className="min-h-screen bg-white text-slate-900 flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-3">
          <Loader2 className="w-8 h-8 text-amber-600 animate-spin" />
          <p className="text-sm font-bold text-slate-600">Loading packaging product details...</p>
        </div>
        <Footer />
      </main>
    );
  }

  if (!product && !category) {
    return (
      <main className="min-h-screen bg-white text-slate-900 flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
          <Package className="w-12 h-12 text-amber-600" />
          <h1 className="text-2xl font-black text-slate-950">Product Not Found</h1>
          <p className="text-sm text-slate-600 max-w-md">
            This product link may have been moved or updated. Browse our full live factory catalog below.
          </p>
          <div className="flex gap-3">
            <Link
              href="/#shop"
              className="px-5 py-2.5 rounded-xl bg-amber-600 text-white font-bold text-xs uppercase tracking-wider"
            >
              Browse Shop Catalog
            </Link>
            <Link
              href="/products"
              className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-800 font-bold text-xs"
            >
              All Categories
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  // ==================== INDIVIDUAL SHOP PRODUCT VIEW ====================
  if (product) {
    const hasBrandingOption = typeof product.withBrandingDomesticPrice === 'number';
    const unitDom =
      hasBrandingOption && isBrandedSelected
        ? product.withBrandingDomesticPrice!
        : product.domesticPrice;
    const unitExp =
      hasBrandingOption && isBrandedSelected
        ? product.withBrandingExportPrice ?? product.exportPrice
        : product.exportPrice;
    const activePrice = Number(getPrice(unitDom, unitExp) || 0);
    const liveMoq = Math.max(1, Number(product.moq) || 5000);
    const effectiveMinBulk = liveMoq;
    const qty = selectedQty ?? effectiveMinBulk;
    const selectedFinishLabel = hasBrandingOption
      ? isBrandedSelected
        ? 'With Branding (Custom Print)'
        : 'Non-Print (Plain Kraft)'
      : isExport
      ? 'Export Standard'
      : 'Kraft / Custom Print';
    const cartItemId = hasBrandingOption
      ? `${product.id}::${isBrandedSelected ? 'branded' : 'nonprint'}`
      : product.id;
    const galleryImages =
      product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
    const currentImage = galleryImages[activeImgIdx] || product.image;
    const isOutOfStock = product.inStock === false;
    const inWishlist = isInWishlist(product.id);
    const qtyValues =
      liveMoq <= 10
        ? Array.from(new Set([liveMoq, 1, 2, 3, 5, 10])).sort((a, b) => a - b)
        : Array.from(
            new Set([
              effectiveMinBulk,
              ...(effectiveMinBulk <= 2000 ? [3000, 4000] : []),
              ...QUANTITY_OPTIONS.map((o) => o.value).filter((v) => v >= effectiveMinBulk),
            ])
          ).sort((a, b) => a - b);
    const otherProducts = products.filter((p) => p.id !== product.id).slice(0, 3);
    const productPath = `/products/${product.slug}`;

    return (
      <main className="min-h-screen bg-white text-slate-900 flex flex-col">
        <Navbar />

        <div className="bg-slate-50 border-b border-slate-200 py-3 px-4 text-xs text-slate-500">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Link href="/" className="hover:text-amber-700">
                Home
              </Link>
              <span>/</span>
              <Link href="/#shop" className="hover:text-amber-700">
                Shop
              </Link>
              <span>/</span>
              <span className="text-amber-800 font-bold">{product.name}</span>
            </div>

            <ShareProductButton
              title={product.name}
              path={productPath}
              product={product}
              description={`${product.tagline} | Starting Rs. ${activePrice}/pc`}
              variant="compact"
            />
          </div>
        </div>

        <section className="py-10 lg:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Gallery */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative w-full aspect-square rounded-3xl overflow-hidden border border-slate-200 bg-slate-50 shadow-md">
                <MediaDisplay
                  src={currentImage}
                  alt={product.name}
                  controls={true}
                  className={`w-full h-full object-contain p-4 ${isOutOfStock ? 'grayscale opacity-75' : ''}`}
                />
                <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                  {isOutOfStock ? (
                    <span className="px-3 py-1 rounded-full bg-red-600 text-white text-xs font-black uppercase">
                      OUT OF STOCK
                    </span>
                  ) : (
                    product.foodGrade && (
                      <span className="bg-emerald-100 border border-emerald-300 text-emerald-900 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                        Food Grade Certified
                      </span>
                    )
                  )}
                </div>

                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <ShareProductButton
                    title={product.name}
                    path={productPath}
                    product={product}
                    description={product.tagline}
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
                        moq: `${liveMoq} Pcs`,
                      })
                    }
                    aria-label="Toggle wishlist"
                    className="p-2 rounded-full bg-white/95 shadow border border-slate-200 text-slate-600 hover:text-red-500 cursor-pointer"
                  >
                    <Heart className={`w-4 h-4 ${inWishlist ? 'text-red-500 fill-red-500' : ''}`} />
                  </button>
                </div>
              </div>

              {galleryImages.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {galleryImages.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImgIdx(idx)}
                      className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 bg-slate-50 shrink-0 cursor-pointer ${
                        activeImgIdx === idx ? 'border-amber-600' : 'border-slate-200 opacity-75'
                      }`}
                    >
                      <MediaDisplay
                        src={img}
                        alt={`Slide ${idx + 1}`}
                        controls={false}
                        className="w-full h-full object-contain p-1"
                      />
                      {isVideoUrl(img) && (
                        <span className="absolute bottom-1 right-1 px-1 py-0.5 rounded bg-indigo-600 text-white text-[8px] font-bold inline-flex items-center">
                          <Film className="w-2.5 h-2.5" />
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs text-slate-700">
                <div className="flex justify-between">
                  <span className="text-slate-500">Dimensions:</span>
                  <span className="font-bold text-slate-900">
                    {product.diameter} &times; {product.height}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Wall Thickness:</span>
                  <span className="font-bold text-slate-900">{product.wallThickness}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Closure / Lid:</span>
                  <span className="font-bold text-slate-900">{product.lid}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">GST Tax Credit:</span>
                  <span className="font-bold text-emerald-700">18% GST Invoice Provided</span>
                </div>
              </div>
            </div>

            {/* Right Specs & Order Controls */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider border border-amber-300">
                    <Package className="w-3.5 h-3.5 text-amber-700" />
                    <span>{product.category}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsLoginModalOpen(true)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border cursor-pointer ${
                      isExport
                        ? 'bg-blue-50 text-blue-800 border-blue-200'
                        : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>
                      {isExport
                        ? `Export Pricing (${customer.countryCode})`
                        : 'India Domestic Pricing (+91)'}
                    </span>
                  </button>
                </div>

                <h1 className="text-3xl sm:text-4xl font-black text-slate-950">{product.name}</h1>
                <p className="text-sm font-bold text-amber-800 mt-1">{product.tagline}</p>
                {product.description && (
                  <p className="text-slate-600 text-sm mt-3 leading-relaxed">{product.description}</p>
                )}
              </div>

              {/* Rate & MOQ Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] uppercase font-bold text-slate-500">
                    Unit Rate ({isExport ? 'Export' : 'India'})
                  </div>
                  <div className="text-2xl font-black text-amber-800 mt-0.5">
                    ₹{activePrice.toFixed(0)} <span className="text-xs text-slate-500">/ pc</span>
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] uppercase font-bold text-slate-500">Box MOQ</div>
                  <div className="text-xl font-black text-slate-900 mt-0.5">
                    {liveMoq.toLocaleString('en-IN')} Pcs
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 col-span-2 sm:col-span-1">
                  <div className="text-[10px] uppercase font-bold text-slate-500">Availability</div>
                  <div
                    className={`text-sm font-black mt-1.5 ${
                      isOutOfStock ? 'text-red-600' : 'text-emerald-700'
                    }`}
                  >
                    {isOutOfStock ? 'Out of Stock' : 'Ready / Dispatch'}
                  </div>
                </div>
              </div>

              {hasBrandingOption && (
                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2">
                  <div className="text-xs font-black uppercase tracking-wider text-amber-950">
                    Select Finish / Branding Option:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setIsBrandedSelected(false)}
                      className={`py-2.5 px-4 rounded-xl text-xs font-bold border cursor-pointer transition-all text-left flex items-center justify-between ${
                        !isBrandedSelected
                          ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                          : 'bg-white text-slate-800 border-slate-300 hover:border-amber-400'
                      }`}
                    >
                      <span>Non-Print (Plain Kraft)</span>
                      <span className="font-black">
                        ₹{getPrice(product.domesticPrice, product.exportPrice)}/pc
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsBrandedSelected(true)}
                      className={`py-2.5 px-4 rounded-xl text-xs font-bold border cursor-pointer transition-all text-left flex items-center justify-between ${
                        isBrandedSelected
                          ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                          : 'bg-white text-amber-950 border-amber-300 hover:border-amber-500'
                      }`}
                    >
                      <span>With Branding (Custom Print)</span>
                      <span className="font-black">
                        ₹
                        {getPrice(
                          product.withBrandingDomesticPrice!,
                          product.withBrandingExportPrice ?? product.exportPrice
                        )}
                        /pc
                      </span>
                    </button>
                  </div>
                  {isBrandedSelected && (
                    <p className="text-xs text-amber-950 bg-white border border-amber-300 rounded-xl px-3 py-2 font-medium">
                      Selected custom printing! Please send your print artwork/logo on{' '}
                      <a
                        href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                          `Hello Kabir, I want custom printing for "${product.name}". Sharing my design/artwork here.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-700 font-bold underline"
                      >
                        WhatsApp: +91 7007832410
                      </a>
                      .
                    </p>
                  )}
                </div>
              )}

              {/* Order Box */}
              <div className="p-5 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Select Order Quantity
                    </label>
                    <select
                      disabled={isOutOfStock}
                      value={qty}
                      onChange={(e) => setSelectedQty(Number(e.target.value))}
                      className="bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-900 focus:outline-none focus:border-amber-600"
                    >
                      {qtyValues.map((val) => (
                        <option key={val} value={val}>
                          {val.toLocaleString('en-IN')} Pcs
                        </option>
                      ))}
                    </select>
                    {liveMoq > 10 && (
                      <p className="text-[11px] text-slate-600 mt-1.5 font-medium">
                        Need fewer than {effectiveMinBulk.toLocaleString('en-IN')} pcs?{' '}
                        <a
                          href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                            `Hello Kabir, I need fewer than ${effectiveMinBulk.toLocaleString('en-IN')} pcs of "${product.name}".`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-emerald-700 font-bold hover:underline"
                        >
                          Please WhatsApp us on +91 7007832410
                        </a>
                      </p>
                    )}
                  </div>
                  <div className="sm:text-right">
                    <div className="text-[10px] uppercase font-bold text-slate-500">
                      Estimated Lot Subtotal (+18% GST at checkout)
                    </div>
                    <div className="text-2xl font-black text-slate-950 font-mono">
                      ₹{(activePrice * qty).toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>

                {isOutOfStock ? (
                  <div className="py-3 px-4 rounded-xl bg-red-50 border border-red-200 text-red-700 font-bold text-xs flex items-center justify-center gap-2">
                    <Ban className="w-4 h-4" />
                    <span>Currently Out of Stock — Contact us on WhatsApp or Email for restock lead time</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          id: cartItemId,
                          name: product.name,
                          size: `${product.diameter} x ${product.height}`,
                          quantity: qty,
                          unitPrice: activePrice,
                          minMoq: liveMoq,
                          image: product.image,
                          finish: selectedFinishLabel,
                          lid: product.lid,
                        })
                      }
                      className="py-3.5 px-5 rounded-xl font-bold text-xs uppercase tracking-wider text-amber-950 bg-amber-100 hover:bg-amber-200 border border-amber-300 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Cart</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        buyNow({
                          id: cartItemId,
                          name: product.name,
                          size: `${product.diameter} x ${product.height}`,
                          quantity: qty,
                          unitPrice: activePrice,
                          minMoq: liveMoq,
                          image: product.image,
                          finish: selectedFinishLabel,
                          lid: product.lid,
                        })
                      }
                      className="py-3.5 px-5 rounded-xl font-black text-xs uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Zap className="w-4 h-4" />
                      <span>Buy Now</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Share, Video Call, WhatsApp & Direct Email CTAs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                <ShareProductButton
                  title={product.name}
                  path={productPath}
                  product={product}
                  description={`${product.tagline} | Starting ₹${activePrice}/pc`}
                  variant="button"
                />

                <button
                  type="button"
                  onClick={() => openVideoCallModal(product.name)}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-bold text-xs text-indigo-800 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 cursor-pointer"
                >
                  <Video className="w-4 h-4 text-indigo-600" />
                  <span>Video Call</span>
                </button>

                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                    `Hello Kabir (Paper Tube Boxes), I am inquiring about *${product.name}* (${product.diameter} x ${product.height}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-bold text-xs text-white bg-emerald-600 hover:bg-emerald-700"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Kabir</span>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                    `Product Inquiry: ${product.name}`
                  )}&body=${encodeURIComponent(
                    `Hello Paper Tube Boxes Team,\n\nI would like pricing & sample details for:\n${product.name} (${product.diameter} x ${product.height})\nQuantity: ${qty} pcs\n`
                  )}`}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-bold text-xs text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-300"
                >
                  <Mail className="w-4 h-4 text-amber-700" />
                  <span>Email Inquiry</span>
                </a>
              </div>
            </div>
          </div>

          {/* More Boxes */}
          {otherProducts.length > 0 && (
            <div className="mt-14 pt-10 border-t border-slate-200 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-black text-slate-900">More Packaging Boxes</h2>
                <Link href="/#shop" className="text-xs font-bold text-amber-700 hover:underline inline-flex items-center gap-1">
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to Shop Catalog
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {otherProducts.map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.slug}`}
                    className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 transition-all flex items-center gap-4 group shadow-sm"
                  >
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-slate-50 shrink-0 border border-slate-100">
                      <Image src={p.image} alt={p.name} fill className="object-contain p-1" unoptimized />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-sm text-slate-900 group-hover:text-amber-700 truncate">
                        {p.name}
                      </h4>
                      <p className="text-[11px] text-slate-500 truncate">{p.tagline}</p>
                      <span className="text-[11px] text-amber-800 font-bold">
                        ₹{getPrice(p.domesticPrice, p.exportPrice)}/pc &bull; MOQ {p.moq}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>

        <Footer />
        <FloatingWhatsApp />
      </main>
    );
  }

  // ==================== CATEGORY DETAIL VIEW ====================
  const liveCatMoq = getBoxMoq(category!.id, 500);
  const otherCategories = PRODUCT_CATEGORIES.filter((c) => c.id !== category!.id).slice(0, 3);
  const categoryPath = `/products/${category!.slug}`;

  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar />

      <div className="bg-slate-50 border-b border-slate-200 py-3 px-4 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-amber-700">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-amber-700">
              Products
            </Link>
            <span>/</span>
            <span className="text-amber-800 font-bold">{category!.name}</span>
          </div>

          <ShareProductButton
            title={category!.name}
            path={categoryPath}
            description={category!.tagline}
            variant="compact"
          />
        </div>
      </div>

      <section className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="relative w-full aspect-square rounded-3xl overflow-hidden border border-slate-200 bg-slate-50 shadow-md">
              <Image
                src={category!.gallery?.[activeImgIdx] || category!.image}
                alt={category!.name}
                fill
                className="object-contain p-4"
                priority
              />
              {category!.foodGrade && (
                <div className="absolute top-4 left-4 bg-emerald-100 border border-emerald-300 text-emerald-900 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                  Food Grade Certified
                </div>
              )}
              <div className="absolute top-4 right-4">
                <ShareProductButton
                  title={category!.name}
                  path={categoryPath}
                  description={category!.tagline}
                  variant="icon"
                />
              </div>
            </div>

            {category!.gallery && category!.gallery.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {category!.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 bg-slate-50 shrink-0 cursor-pointer ${
                      activeImgIdx === idx ? 'border-amber-600' : 'border-slate-200 opacity-75'
                    }`}
                  >
                    <Image src={img} alt={`Gallery ${idx}`} fill className="object-contain p-1" />
                  </button>
                ))}
              </div>
            )}

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs text-slate-700">
              <div className="flex justify-between">
                <span className="text-slate-500">Plant Location:</span>
                <span className="font-bold text-slate-900">Kanpur (Machhariya Rd)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Core Thickness:</span>
                <span className="font-bold text-slate-900">2.0 mm to 3.0 mm Multi-Ply Board</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">GST Invoice:</span>
                <span className="font-bold text-emerald-700">100% Tax Credit Available</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-2 border border-amber-300">
                <Package className="w-3.5 h-3.5 text-amber-700" />
                <span>Paper Tube Boxes Standard</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-950">{category!.name}</h1>
              <p className="text-sm font-bold text-amber-800 mt-1">{category!.tagline}</p>
              <p className="text-slate-600 text-sm mt-3 leading-relaxed">{category!.description}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] uppercase font-bold text-slate-500">Estimated Price</div>
                <div className="text-xl font-black text-amber-800 mt-0.5">{category!.priceRange}</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] uppercase font-bold text-slate-500">Box MOQ</div>
                <div className="text-base font-black text-slate-900 mt-0.5">
                  {liveCatMoq.toLocaleString('en-IN')} Pieces
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 col-span-2 sm:col-span-1">
                <div className="text-[10px] uppercase font-bold text-slate-500">Sample Dispatch</div>
                <div className="text-sm font-bold text-emerald-700 mt-1">24 to 48 Hours</div>
              </div>
            </div>

            <div className="space-y-3 bg-slate-50 p-5 rounded-3xl border border-slate-200">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <Ruler className="w-4 h-4 text-amber-700" />
                <span>Standard Tooling Diameters &amp; Closures</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-500 block mb-1">Standard Diameters:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {category!.diameterOptions.map((dia, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-white text-slate-900 font-bold border border-slate-200 shadow-sm"
                      >
                        {dia}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-slate-500 block mb-1">Compatible Closures:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {category!.lidCompatibility.map((lid, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-white text-amber-800 font-semibold border border-slate-200 shadow-sm"
                      >
                        {lid}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Packaging Highlights:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {category!.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-3">
              <ShareProductButton
                title={category!.name}
                path={categoryPath}
                description={category!.tagline}
                variant="button"
              />

              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Hello Kabir (Paper Tube Boxes), I am interested in placing an order for ${category!.name}. Please share detailed rate card.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 shadow-md transition-all cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Kabir</span>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                  `Quote Request: ${category!.name}`
                )}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-xs text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-300"
              >
                <Mail className="w-4 h-4 text-amber-700" />
                <span>Email Us</span>
              </a>

              <Link
                href="/#customizer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-xs text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 shadow-sm transition-colors"
              >
                <span>Customize in 3D</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-10 border-t border-slate-200 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-900">Explore Other Packaging Categories</h2>
            <Link href="/products" className="text-xs font-bold text-amber-700 hover:underline">
              View All 12 Categories &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherCategories.map((c) => (
              <Link
                key={c.id}
                href={`/products/${c.slug}`}
                className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 transition-all flex items-center gap-4 group shadow-sm"
              >
                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-slate-50 shrink-0 border border-slate-100">
                  <Image src={c.image} alt={c.name} fill className="object-contain p-1" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 group-hover:text-amber-700 transition-colors">
                    {c.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 line-clamp-1">{c.tagline}</p>
                  <span className="text-[10px] text-amber-800 font-bold">{c.priceRange}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
