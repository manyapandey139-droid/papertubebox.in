'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Sparkles, ShieldCheck, Check, ShoppingBag, MessageSquare, ChevronLeft, ChevronRight } from 'lucide-react';
import { NEW_FLAGSHIP_PRODUCT, COMPANY_INFO } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { useRegion } from '@/contexts/RegionContext';
import { useProducts } from '@/contexts/ProductContext';
import ShareProductButton from '@/components/ShareProductButton';

export default function NewProductBanner() {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const { addToCart } = useCart();
  const { isExport, getPrice } = useRegion();
  const { getBoxMoq } = useProducts();
  const flagshipRate = getPrice(15, 28);
  const flagshipMoq = getBoxMoq('eoe-pp-flagship', 500);

  return (
    <section className="py-14 bg-gradient-to-r from-amber-50 via-white to-amber-50/50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border-2 border-amber-400 p-6 sm:p-10 shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Product Images with thumbnail selector (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 shadow-md">
                <Image
                  src={NEW_FLAGSHIP_PRODUCT.images[activeImgIdx]}
                  alt="Easy Open EoE Canister with PP Cap"
                  fill
                  className="object-contain p-2 transition-all duration-300"
                />
                <div className="absolute top-3 left-3 bg-amber-600 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                  ★ NEW LAUNCH
                </div>

                {/* Arrow navigation */}
                <button
                  onClick={() =>
                    setActiveImgIdx(
                      (prev) => (prev - 1 + NEW_FLAGSHIP_PRODUCT.images.length) % NEW_FLAGSHIP_PRODUCT.images.length
                    )
                  }
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 shadow text-slate-800"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    setActiveImgIdx((prev) => (prev + 1) % NEW_FLAGSHIP_PRODUCT.images.length)
                  }
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 shadow text-slate-800"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Thumbnails */}
              <div className="flex gap-2 overflow-x-auto pb-1">
                {NEW_FLAGSHIP_PRODUCT.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImgIdx(idx)}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 bg-slate-50 transition-all cursor-pointer ${
                      activeImgIdx === idx ? 'border-amber-600 scale-105 shadow-sm' : 'border-slate-200 opacity-70'
                    }`}
                  >
                    <Image src={img} alt={`thumb ${idx}`} fill className="object-contain p-1" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Technical Features & Direct Actions (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                  <span>Dual Closure Innovation</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                  {NEW_FLAGSHIP_PRODUCT.title}
                </h2>
                <p className="text-xs sm:text-sm font-bold text-amber-700 mt-1">
                  {NEW_FLAGSHIP_PRODUCT.tagline}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  {NEW_FLAGSHIP_PRODUCT.description}
                </p>
              </div>

              {/* Key Points Checklist */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="text-xs font-bold uppercase text-slate-800 tracking-wider">
                  Key Technical Advantages:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  {NEW_FLAGSHIP_PRODUCT.keyPoints.map((pt, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing & MOQ Badges */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <div className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] uppercase font-bold text-slate-500">
                    Starting Price ({isExport ? 'Export' : '+91 India'})
                  </div>
                  <div className="text-lg font-black text-amber-700">₹{flagshipRate} / pc</div>
                </div>
                <div className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] uppercase font-bold text-slate-500">Box MOQ</div>
                  <div className="text-lg font-black text-slate-900">{flagshipMoq.toLocaleString('en-IN')} Pcs</div>
                </div>
                <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-xs flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Food-Grade Aluminium Foil Lined</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-3">
                <button
                  onClick={() =>
                    addToCart({
                      id: 'eoe-pp-flagship',
                      name: 'Easy Open (EoE) Canister with PP Cap',
                      size: '76mm Dia x 150mm H',
                      quantity: flagshipMoq,
                      minMoq: flagshipMoq,
                      unitPrice: flagshipRate,
                      image: '/images/product-dual-canisters.jpg',
                      finish: 'Full CMYK Custom Print + Foil',
                      lid: 'EoE Pull Tab + PP Plastic Cap',
                    })
                  }
                  className="flex-1 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 shadow-md flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add {flagshipMoq} Pcs to Cart (₹{(flagshipRate * flagshipMoq).toLocaleString('en-IN')})</span>
                </button>

                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                    'Hello Kabir, I am inquiring about the new *Aluminium Easy Open (EoE) Canister with PP Plastic Over-Cap*. Please send size chart & rates.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 px-5 rounded-xl font-bold text-xs text-emerald-800 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-700" />
                  <span>WhatsApp Kabir</span>
                </a>

                <ShareProductButton
                  title={NEW_FLAGSHIP_PRODUCT.title}
                  path="/products/eoe-aluminium-pp-cap-canister"
                  description={NEW_FLAGSHIP_PRODUCT.tagline}
                  variant="button"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
