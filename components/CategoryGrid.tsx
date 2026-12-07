'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Package,
  ArrowRight,
  Check,
  MessageSquare,
  Sparkles,
  Heart,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  Zap,
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/products';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCart, MIN_ORDER_QUANTITY } from '@/contexts/CartContext';
import { useProducts } from '@/contexts/ProductContext';

interface CategoryGridProps {
  onOpenQuoteModal?: () => void;
}

export default function CategoryGrid({ onOpenQuoteModal }: CategoryGridProps) {
  const { products } = useProducts();
  const [activeTab, setActiveTab] = useState('All');
  const [activeSlideMap, setActiveSlideMap] = useState<Record<string, number>>({});
  const [qtyMap, setQtyMap] = useState<Record<string, number>>({});

  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToCart, items, setIsCartOpen, setIsCheckoutOpen, triggerMoqAlert } = useCart();

  const activeProducts = products.filter((p) => p.inStock !== false);
  const categories = ['All', ...Array.from(new Set(activeProducts.map((p) => p.category)))];

  const handleSlideChange = (prodId: string, total: number, dir: 'next' | 'prev', e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const curr = activeSlideMap[prodId] || 0;
    const nextIdx = dir === 'next' ? (curr + 1) % total : (curr - 1 + total) % total;
    setActiveSlideMap((prev) => ({ ...prev, [prodId]: nextIdx }));
  };

  const filteredProducts = activeProducts.filter(
    (p) => activeTab === 'All' || p.category === activeTab
  );

  const getQty = (id: string) => qtyMap[id] ?? 500;
  const currentCartTotal = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <section id="categories" className="py-16 lg:py-20 bg-white text-slate-900 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider border border-amber-300">
            <Package className="w-3.5 h-3.5 text-amber-700" />
            <span>Complete Product Catalog</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950">
            Browse by <span className="gold-gradient-text">Packaging Category</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Direct Kanpur factory products across every industry. Add to cart or buy online with 18% GST invoicing.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === cat
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => {
            const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
            const currentSlide = activeSlideMap[product.id] || 0;
            const currentImg = gallery[currentSlide % gallery.length] || product.image;
            const inWishlist = isInWishlist(product.id);
            const selectedQty = getQty(product.id);

            return (
              <div
                key={product.id}
                id={product.slug}
                className="bg-white rounded-3xl border border-slate-200 hover:border-amber-500 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group"
              >
                <div className="relative w-full h-56 bg-slate-50 overflow-hidden">
                  <Image
                    src={currentImg}
                    alt={product.name}
                    fill
                    className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                  />

                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      toggleWishlist({
                        id: product.id,
                        name: product.name,
                        tagline: product.tagline,
                        priceRange: `₹${product.unitPrice} / piece`,
                        image: product.image,
                        moq: `${product.moq} Pcs`,
                      });
                    }}
                    aria-label="Save to Wishlist"
                    className="absolute top-3 right-3 z-20 p-2 rounded-full bg-white/90 hover:bg-white shadow-md text-slate-600 hover:text-red-500 transition-colors cursor-pointer"
                  >
                    <Heart className={`w-4 h-4 ${inWishlist ? 'text-red-500 fill-red-500' : ''}`} />
                  </button>

                  {gallery.length > 1 && (
                    <>
                      <button
                        onClick={(e) => handleSlideChange(product.id, gallery.length, 'prev', e)}
                        className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/90 shadow text-slate-700 z-10 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => handleSlideChange(product.id, gallery.length, 'next', e)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/90 shadow text-slate-700 z-10 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
                        {gallery.map((_, i) => (
                          <span
                            key={i}
                            className={`h-1.5 rounded-full transition-all ${
                              i === currentSlide % gallery.length ? 'w-4 bg-amber-600' : 'w-1.5 bg-slate-300'
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}

                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
                    {product.foodGrade && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300">
                        Food Safe
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-white text-amber-800 border border-amber-300 shadow-sm">
                      Min Order: 500 Pcs
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 z-10">
                    <span className="text-xs font-black text-amber-900 bg-white/95 px-2.5 py-1 rounded-md border border-slate-200 shadow-sm">
                      ₹{product.unitPrice} / piece (+18% GST)
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-black text-slate-900 group-hover:text-amber-700 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-amber-800 font-semibold">{product.tagline}</p>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="space-y-1 pt-2 border-t border-slate-100">
                    {product.features.slice(0, 2).map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-100 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-slate-600">Select Qty:</span>
                      <select
                        value={selectedQty}
                        onChange={(e) =>
                          setQtyMap((prev) => ({
                            ...prev,
                            [product.id]: parseInt(e.target.value, 10),
                          }))
                        }
                        className="flex-1 bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-900 cursor-pointer"
                      >
                        {[100, 200, 300, 400, 500, 1000, 2000, 2500, 3000, 5000].map((q) => (
                          <option key={q} value={q}>
                            {q.toLocaleString('en-IN')} Pcs (₹{(q * product.unitPrice).toLocaleString('en-IN')})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          addToCart({
                            id: product.id,
                            name: product.name,
                            size: product.size,
                            quantity: selectedQty,
                            unitPrice: product.unitPrice,
                            image: product.image,
                            finish: product.wallThickness,
                            lid: product.lidType,
                          })
                        }
                        className="flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 shadow-sm flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add to Cart</span>
                      </button>

                      <button
                        onClick={() => {
                          const projected = currentCartTotal + selectedQty;
                          if (projected < MIN_ORDER_QUANTITY) {
                            triggerMoqAlert(projected);
                            return;
                          }
                          addToCart(
                            {
                              id: product.id,
                              name: product.name,
                              size: product.size,
                              quantity: selectedQty,
                              unitPrice: product.unitPrice,
                              image: product.image,
                              finish: product.wallThickness,
                              lid: product.lidType,
                            },
                            false
                          );
                          setIsCartOpen(false);
                          setIsCheckoutOpen(true);
                        }}
                        className="px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <Zap className="w-3.5 h-3.5 text-amber-400" />
                        <span>Buy</span>
                      </button>

                      <Link
                        href={`/products/${product.slug}`}
                        className="p-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
                        title="View Details"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>

                    <a
                      href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                        `Hello Kabir, I am inquiring about *${product.name}*. Please send size chart & rates.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-700" />
                      <span>WhatsApp Kabir</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-14 p-6 rounded-3xl bg-gradient-to-r from-amber-50 via-amber-100/40 to-amber-50 border-2 border-amber-300 text-center space-y-2">
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-700" />
            <h4 className="text-lg sm:text-xl font-black uppercase tracking-wider text-slate-900">
              CUSTOMISED PACKAGING BY PAPER TUBE BOXES
            </h4>
          </div>
          <p className="text-xs sm:text-sm font-bold text-amber-900 flex flex-wrap items-center justify-center gap-3">
            <span>Any Size</span>
            <span>&bull;</span>
            <span>Any Design</span>
            <span>&bull;</span>
            <span>Custom Printing</span>
            <span>&bull;</span>
            <span>Bulk Orders</span>
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenQuoteModal}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider bg-amber-600 text-white hover:bg-amber-700 shadow-md transition-all cursor-pointer"
            >
              Get Custom Manufacturing Quote &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
