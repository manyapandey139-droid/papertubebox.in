'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Package,
  ArrowRight,
  ShieldCheck,
  Check,
  MessageSquare,
  Sparkles,
  Heart,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PRODUCT_CATEGORIES, COMPANY_INFO } from '@/data/products';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCart } from '@/contexts/CartContext';
import { useRegion } from '@/contexts/RegionContext';
import { useProducts } from '@/contexts/ProductContext';
import ShareProductButton from '@/components/ShareProductButton';

interface CategoryGridProps {
  onOpenQuoteModal?: () => void;
}

const FILTER_TABS = [
  { id: 'all', label: 'All 12 Categories' },
  { id: 'eoe', label: '🥫 Easy-Open (EoE)' },
  { id: 'incense', label: '🔥 Incense & Dhoop' },
  { id: 'food', label: '🥜 Food & Makhana' },
  { id: 'tea-spice', label: '🌱 Tea & Spices' },
  { id: 'cosmetics', label: '💄 Cosmetics & Gifts' },
];

export default function CategoryGrid({ onOpenQuoteModal }: CategoryGridProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [activeSlideMap, setActiveSlideMap] = useState<Record<string, number>>({});

  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { isExport, getPrice } = useRegion();
  const { getBoxMoq } = useProducts();

  const handleSlideChange = (catId: string, total: number, dir: 'next' | 'prev', e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const curr = activeSlideMap[catId] || 0;
    const nextIdx = dir === 'next' ? (curr + 1) % total : (curr - 1 + total) % total;
    setActiveSlideMap((prev) => ({ ...prev, [catId]: nextIdx }));
  };

  const filteredCategories = PRODUCT_CATEGORIES.filter((cat) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'eoe') return cat.id === 'eoe-canisters' || cat.id === 'dry-fruit-boxes' || cat.id === 'makhana-boxes';
    if (activeTab === 'incense') return cat.id === 'dhoopbatti-boxes' || cat.id === 'agarbatti-boxes';
    if (activeTab === 'food') return cat.id === 'eoe-canisters' || cat.id === 'dry-fruit-boxes' || cat.id === 'makhana-boxes' || cat.id === 'food-packaging';
    if (activeTab === 'tea-spice') return cat.id === 'tea-packaging' || cat.id === 'masala-packaging';
    if (activeTab === 'cosmetics') return cat.id === 'cosmetic-packaging' || cat.id === 'gift-packaging' || cat.id === 'multani-mitti-boxes';
    return true;
  });

  return (
    <section id="categories" className="py-16 lg:py-24 bg-white text-slate-900 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider border border-amber-300">
            <Package className="w-3.5 h-3.5 text-amber-700" />
            <span>Master Packaging Catalog</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950">
            Our Product <span className="gold-gradient-text">Categories</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Custom engineered round cardboard packaging for every commercial sector. Manufactured directly at Kanpur with multi-image slides &amp; instant cart orders.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 12 Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredCategories.map((category) => {
            const currentSlide = activeSlideMap[category.id] || 0;
            const currentImg = category.gallery?.[currentSlide] || category.image;
            const inWishlist = isInWishlist(category.id);
            const liveMoq = getBoxMoq(category.id, 500);

            return (
              <div
                key={category.id}
                id={category.slug}
                className="bg-white rounded-3xl border border-slate-200 hover:border-amber-500 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group"
              >
                {/* Product Image Slider Container */}
                <div className="relative w-full h-60 bg-slate-50 overflow-hidden">
                  <Image
                    src={currentImg}
                    alt={category.name}
                    fill
                    className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Share + Wishlist Heart Buttons */}
                  <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
                    <ShareProductButton
                      title={category.name}
                      path={`/products/${category.slug}`}
                      description={category.tagline}
                      variant="icon"
                    />
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        toggleWishlist({
                          id: category.id,
                          name: category.name,
                          tagline: category.tagline,
                          priceRange: category.priceRange,
                          image: category.image,
                          moq: category.moq,
                        });
                      }}
                      aria-label="Save to Wishlist"
                      className="p-2 rounded-full bg-white/90 hover:bg-white shadow-md text-slate-600 hover:text-red-500 transition-colors"
                    >
                      <Heart className={`w-4 h-4 ${inWishlist ? 'text-red-500 fill-red-500' : ''}`} />
                    </button>
                  </div>

                  {/* Multi-Slide Navigation Arrows */}
                  {category.gallery && category.gallery.length > 1 && (
                    <>
                      <button
                        onClick={(e) => handleSlideChange(category.id, category.gallery.length, 'prev', e)}
                        className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/90 shadow text-slate-700 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => handleSlideChange(category.id, category.gallery.length, 'next', e)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/90 shadow text-slate-700 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
                        {category.gallery.map((_, i) => (
                          <span
                            key={i}
                            className={`h-1.5 rounded-full transition-all ${
                              i === currentSlide ? 'w-4 bg-amber-600' : 'w-1.5 bg-slate-300'
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
                    {category.foodGrade && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300">
                        Food Safe
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-white text-amber-800 border border-amber-300 shadow-sm">
                      MOQ: {liveMoq.toLocaleString('en-IN')} Pcs
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 z-10">
                    <span className="text-[11px] font-black text-amber-900 bg-white/95 px-2.5 py-1 rounded-md border border-slate-200 shadow-sm">
                      {isExport && category.exportPriceRange ? category.exportPriceRange : category.priceRange}
                    </span>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-black text-slate-900 group-hover:text-amber-700 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-xs text-amber-800 font-semibold">{category.tagline}</p>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {category.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="space-y-1 pt-2 border-t border-slate-100">
                    {category.features.slice(0, 2).map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons: Add 500 Pcs to Cart & WhatsApp */}
                  <div className="pt-2 border-t border-slate-100 space-y-2">
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          addToCart({
                            id: category.id,
                            name: category.name,
                            size: category.diameterOptions[0] + ' Dia Standard',
                            quantity: liveMoq,
                            minMoq: liveMoq,
                            unitPrice: getPrice(
                              category.id.includes('food') || category.id.includes('eoe') ? 15 : 10,
                              category.id.includes('food') || category.id.includes('eoe') ? 28 : 17
                            ),
                            image: category.image,
                            finish: 'Matte Lamination / Offset Print',
                            lid: category.lidCompatibility[0],
                          })
                        }
                        className="flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 shadow-sm flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add {liveMoq} Pcs to Cart</span>
                      </button>

                      <Link
                        href={`/products/${category.slug}`}
                        className="p-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
                        title="View Details"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>

                    <div className="flex gap-2">
                      <a
                        href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                          `Hello Kabir, I am inquiring about *${category.name}*. Please send size chart & rates.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-emerald-700" />
                        <span>WhatsApp Kabir</span>
                      </a>

                      <ShareProductButton
                        title={category.name}
                        path={`/products/${category.slug}`}
                        description={category.tagline}
                        variant="compact"
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Master Bottom Banner */}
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
