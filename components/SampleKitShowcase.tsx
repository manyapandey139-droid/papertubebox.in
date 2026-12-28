'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Check,
  ShoppingBag,
  Zap,
  ArrowDown,
  ZoomIn,
  X,
  ShieldCheck,
} from 'lucide-react';
import { SAMPLE_KITS } from '@/data/sampleKits';
import { useCart } from '@/contexts/CartContext';
import { useRegion } from '@/contexts/RegionContext';
import ShareProductButton from '@/components/ShareProductButton';
import { openSampleKitPopup } from '@/components/SampleKitPopup';

export default function SampleKitShowcase() {
  const { addToCart, buyNow } = useCart();
  const { isExport, getPrice } = useRegion();
  const [zoomImage, setZoomImage] = useState<string | null>(null);

  return (
    <section
      id="sample-kits"
      className="bg-gradient-to-b from-amber-50/90 via-amber-50/40 to-white border-b border-amber-200 py-7 sm:py-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Spotlight Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-amber-300 text-[10px] sm:text-xs font-black uppercase tracking-wider shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Try Before Bulk Order &bull; MOQ: Just 1 Kit</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 leading-tight">
              Order Factory <span className="gold-gradient-text">Sample Kits</span> First (100gm to 1kg)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
              Not ready for a 500 pcs bulk order yet? Inspect physical kraft board thickness, aluminium foil lining, and Easy-Open (EoE) lids right in your hands before ordering bulk!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={openSampleKitPopup}
              className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-bold cursor-pointer shadow-sm"
            >
              Compare All Sample Kits
            </button>
            <Link
              href="/#shop"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-sm"
            >
              <span>Explore Bulk Catalog</span>
              <ArrowDown className="w-3.5 h-3.5 text-amber-400" />
            </Link>
          </div>
        </div>

        {/* 3 Sample Kit Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SAMPLE_KITS.map((kit) => {
            const rate = getPrice(kit.domesticPrice, kit.exportPrice);
            return (
              <div
                key={kit.id}
                className={`bg-white rounded-3xl border-2 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-all ${
                  kit.highlightBadge
                    ? 'border-amber-500 ring-2 ring-amber-200'
                    : 'border-slate-200 hover:border-amber-400'
                }`}
              >
                <div>
                  <div className="relative h-52 bg-slate-100 border-b border-slate-200 group overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setZoomImage(kit.image)}
                      className="w-full h-full block cursor-zoom-in"
                    >
                      <img
                        src={kit.image}
                        alt={kit.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </button>

                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md bg-slate-950/85 text-amber-300 text-[10px] font-black uppercase tracking-wider">
                      {kit.badge}
                    </span>

                    {kit.highlightBadge && (
                      <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-amber-600 text-white text-[10px] font-black shadow">
                        ★ {kit.highlightBadge}
                      </span>
                    )}

                    <div className="absolute top-3 right-3 flex items-center gap-1.5">
                      <ShareProductButton
                        title={kit.title}
                        path={`/products/${kit.slug}`}
                        description={`${kit.subtitle} | ₹${rate}/kit`}
                        variant="icon"
                      />
                      <button
                        type="button"
                        onClick={() => setZoomImage(kit.image)}
                        aria-label="Zoom image"
                        className="p-2 rounded-full bg-white/95 hover:bg-white text-slate-700 shadow-sm border border-slate-200 cursor-pointer"
                      >
                        <ZoomIn className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div>
                      <Link
                        href={`/products/${kit.slug}`}
                        className="block text-base font-black text-slate-950 hover:text-amber-700 leading-snug transition-colors"
                      >
                        {kit.title}
                      </Link>
                      <p className="text-[11px] font-bold text-amber-800 mt-1">{kit.subtitle}</p>
                    </div>

                    <div className="flex items-baseline justify-between pt-2 border-t border-slate-100">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-black text-slate-950">
                          ₹{rate.toLocaleString('en-IN')}
                        </span>
                        {!isExport && (
                          <span className="text-xs text-slate-400 line-through">
                            ₹{kit.comparePrice.toLocaleString('en-IN')}
                          </span>
                        )}
                        <span className="text-[11px] text-slate-500">/ kit</span>
                      </div>
                      <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                        Order 1 Kit
                      </span>
                    </div>

                    <ul className="space-y-1 text-xs text-slate-700">
                      {kit.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-5 pt-0 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      addToCart({
                        id: kit.id,
                        name: kit.title,
                        size: kit.size,
                        quantity: 1,
                        minMoq: 1,
                        unitPrice: rate,
                        image: kit.image,
                        finish: kit.finish,
                        lid: kit.lid,
                      })
                    }
                    className="py-2.5 px-3 rounded-xl font-bold text-xs text-amber-950 bg-amber-100 hover:bg-amber-200 border border-amber-300 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>+ Add Kit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      buyNow({
                        id: kit.id,
                        name: kit.title,
                        size: kit.size,
                        quantity: 1,
                        minMoq: 1,
                        unitPrice: rate,
                        image: kit.image,
                        finish: kit.finish,
                        lid: kit.lid,
                      })
                    }
                    className="py-2.5 px-3 rounded-xl font-black text-xs text-white bg-amber-600 hover:bg-amber-700 shadow-sm flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Order ₹{rate.toLocaleString('en-IN')}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] text-slate-600 font-semibold">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>24–48 Hr Sample Dispatch from Kanpur Plant</span>
          </span>
          <span>&bull;</span>
          <span>Official 18% GST Tax Invoice Included</span>
        </div>
      </div>

      {/* Lightbox Image Zoom */}
      {zoomImage && (
        <div
          onClick={() => setZoomImage(null)}
          className="fixed inset-0 z-[95] bg-black/90 flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setZoomImage(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white text-slate-900 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={zoomImage}
            alt="Sample Kit Full View"
            className="max-w-full max-h-[88vh] rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
