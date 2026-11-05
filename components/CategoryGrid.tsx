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
  Layers,
} from 'lucide-react';
import { PRODUCT_CATEGORIES, COMPANY_INFO } from '@/data/products';

interface CategoryGridProps {
  onOpenQuoteModal?: () => void;
}

const FILTER_TABS = [
  { id: 'all', label: 'All 12 Categories' },
  { id: 'incense', label: 'Incense & Spiritual' },
  { id: 'food', label: 'Food & Dry Fruits' },
  { id: 'tea-spice', label: 'Tea & Spices' },
  { id: 'cosmetics', label: 'Cosmetics & Gifting' },
  { id: 'industrial', label: 'Industrial & Postal' },
];

export default function CategoryGrid({ onOpenQuoteModal }: CategoryGridProps) {
  const [activeTab, setActiveTab] = useState('all');

  const filteredCategories = PRODUCT_CATEGORIES.filter((cat) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'incense')
      return cat.id === 'dhoopbatti-boxes' || cat.id === 'agarbatti-boxes';
    if (activeTab === 'food')
      return cat.id === 'dry-fruit-boxes' || cat.id === 'makhana-boxes' || cat.id === 'food-packaging';
    if (activeTab === 'tea-spice')
      return cat.id === 'tea-packaging' || cat.id === 'masala-packaging';
    if (activeTab === 'cosmetics')
      return cat.id === 'cosmetic-packaging' || cat.id === 'gift-packaging' || cat.id === 'multani-mitti-boxes';
    if (activeTab === 'industrial')
      return cat.id === 'custom-paper-tubes' || cat.id === 'paper-tube-boxes';
    return true;
  });

  return (
    <section id="categories" className="py-16 lg:py-24 bg-slate-950 text-white relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
            <Package className="w-3.5 h-3.5 text-amber-400" />
            <span>Full Packaging Solutions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            Our Product <span className="gold-gradient-text">Categories</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Custom engineered round cardboard packaging for every commercial sector. Manufactured directly at Kanpur with precision spiral winding.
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
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 12 Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => (
            <div
              key={category.id}
              id={category.slug}
              className="bg-slate-900/90 rounded-2xl border border-slate-800 hover:border-amber-500/50 shadow-xl hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-300 flex flex-col overflow-hidden group"
            >
              {/* Product Category Thumbnail Image */}
              <div className="relative w-full h-52 bg-slate-950 overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  {category.foodGrade && (
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-extrabold bg-emerald-950/90 text-emerald-400 border border-emerald-700/80 backdrop-blur-sm">
                      Food-Grade Lined
                    </span>
                  )}
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-slate-950/80 text-amber-300 border border-amber-500/30 backdrop-blur-sm">
                    MOQ: {category.moq.split('/')[0]}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-amber-400 bg-slate-950/80 px-2 py-0.5 rounded backdrop-blur-sm">
                    {category.priceRange}
                  </span>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2">
                    {category.description}
                  </p>
                </div>

                {/* Popular Uses Tags */}
                <div className="space-y-1.5">
                  <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                    Popular Uses:
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {category.popularUses.slice(0, 3).map((use, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] bg-slate-950 text-slate-300 border border-slate-800"
                      >
                        {use}
                      </span>
                    ))}
                    {category.popularUses.length > 3 && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-slate-950 text-slate-500">
                        +{category.popularUses.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Features Checklist */}
                <div className="pt-2 border-t border-slate-800/80 space-y-1">
                  {category.features.slice(0, 2).map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-300">
                      <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center gap-2">
                  <a
                    href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                      `Hello Deepak Ji, I am inquiring about *${category.name}*. Please send size chart & rates.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Inquire Rates</span>
                  </a>

                  <Link
                    href={`/products/${category.slug}`}
                    className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
                    title="View Full Technical Details"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Master Bottom Banner from Reference Image */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/20 to-amber-500/10 border-2 border-amber-500/40 text-center space-y-2">
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h4 className="text-lg sm:text-xl font-black uppercase tracking-wider text-white">
              CUSTOMISED PACKAGING
            </h4>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-amber-300 flex flex-wrap items-center justify-center gap-3">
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
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-md transition-all cursor-pointer"
            >
              Get Custom Manufacturing Quote &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
