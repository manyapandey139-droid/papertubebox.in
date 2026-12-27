'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Sparkles,
  ShieldCheck,
  Check,
  ShoppingBag,
  Zap,
  MessageSquare,
  PackageOpen,
  ArrowRight,
  ZoomIn,
} from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useRegion } from '@/contexts/RegionContext';
import { COMPANY_INFO } from '@/data/products';

interface SampleKitOption {
  id: string;
  slug: string;
  title: string;
  badge: string;
  highlightBadge?: string;
  subtitle: string;
  domesticPrice: number;
  exportPrice: number;
  comparePrice: number;
  image: string;
  boxCountLabel: string;
  size: string;
  lid: string;
  finish: string;
  points: string[];
}

const SAMPLE_KITS: SampleKitOption[] = [
  {
    id: 'prod-sample-kit-combo',
    slug: 'complete-sample-kit-combo-8-boxes',
    title: 'Complete Combo Sample Kit (Standard + Airtight)',
    badge: 'BEST VALUE • 8 BOXES',
    highlightBadge: 'Most Popular Trial Pack',
    subtitle: 'Includes BOTH 4 Standard Gold-Lid Boxes + 4 Airtight Foil-Lined Boxes (100g to 1kg)',
    domesticPrice: 1999,
    exportPrice: 2499,
    comparePrice: 2499,
    image: '/images/sample-kit-combo-1999.jpg',
    boxCountLabel: '8 Physical Boxes (100g, 200g, 500g, 1kg × 2)',
    size: '100gm, 200gm, 500gm & 1kg (Both Variants)',
    lid: 'Standard Gold Lid + EoE Foil + Black PP Cap',
    finish: 'Combo Sample Kit (8 Boxes)',
    points: [
      '4 Standard Gold-Lid Boxes (Push-Fit + Metal Base)',
      '4 Airtight Foil-Lined Boxes (EoE Seal + Black PP Cap)',
      'Compare sizing, strength & lid fitting side-by-side',
    ],
  },
  {
    id: 'prod-sample-kit-airtight',
    slug: 'airtight-foil-sample-kit-4-boxes',
    title: 'Airtight Foil-Lined Box Sample Kit',
    badge: 'AIRTIGHT + FOIL • 4 BOXES',
    subtitle: '100gm, 200gm, 500gm & 1kg • Food-Grade Aluminium Foil + EoE Seal + Black PP Lid',
    domesticPrice: 999,
    exportPrice: 1499,
    comparePrice: 1299,
    image: '/images/sample-kit-airtight-999.jpg',
    boxCountLabel: '4 Physical Boxes (100g, 200g, 500g, 1kg)',
    size: '100gm, 200gm, 500gm & 1kg (Airtight)',
    lid: 'EoE Opener Lid + Black PP Cap + Metal Base',
    finish: 'Airtight Aluminium Foil Sample Kit',
    points: [
      'Tamper-Evident EoE Pull-Tab Opener Lid',
      'Food-Grade Internal Aluminium Foil Lining',
      'Reusable Black Airtight PP Cap + Metal Bottom',
    ],
  },
  {
    id: 'prod-sample-kit-standard',
    slug: 'standard-non-foil-sample-kit-4-boxes',
    title: 'Standard Box Sample Kit (Non-Airtight / Non-Foil)',
    badge: 'NON-AIR / NON-FOIL • 4 BOXES',
    subtitle: '100gm, 200gm, 500gm & 1kg • Classic Kraft Body with Gold Metal Push-Fit Lids',
    domesticPrice: 999,
    exportPrice: 1499,
    comparePrice: 1299,
    image: '/images/sample-kit-standard-999.jpg',
    boxCountLabel: '4 Physical Boxes (100g, 200g, 500g, 1kg)',
    size: '100gm, 200gm, 500gm & 1kg (Standard Non-Foil)',
    lid: 'Gold Metal Push-Fit Lid & Base',
    finish: 'Non-Airtight / Non-Foil Sample Kit',
    points: [
      'Classic Rigid Kraft Tubes (Non-Airtight & Non-Foil)',
      'Gold Metallic Push-Fit Top & Durable Metal Base',
      'Great for Dhoopbatti, Whole Spices & Dry Goods',
    ],
  },
];

export function openSampleKitPopup() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('ptb-open-sample-kit'));
  }
}

export default function SampleKitPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [zoomImage, setZoomImage] = useState<string | null>(null);
  const { addToCart, buyNow } = useCart();
  const { isExport, getPrice } = useRegion();

  useEffect(() => {
    const handler = () => setIsOpen(true);
    window.addEventListener('ptb-open-sample-kit', handler);

    // Auto-show once per session on storefront pages (skip /admin)
    let timer: ReturnType<typeof setTimeout> | null = null;
    try {
      const path = window.location.pathname || '';
      const alreadySeen = sessionStorage.getItem('ptb_sample_popup_seen_v1');
      if (!alreadySeen && !path.startsWith('/admin')) {
        timer = setTimeout(() => {
          setIsOpen(true);
          sessionStorage.setItem('ptb_sample_popup_seen_v1', 'true');
        }, 3800);
      }
    } catch {
      // ignore
    }

    return () => {
      window.removeEventListener('ptb-open-sample-kit', handler);
      if (timer) clearTimeout(timer);
    };
  }, []);

  if (!isOpen) return null;

  return (
    <div
      onClick={() => setIsOpen(false)}
      className="fixed inset-0 z-[75] bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl w-full bg-white rounded-3xl border-2 border-amber-400 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col animate-in zoom-in-95 duration-200"
      >
        {/* Top Engaging Header */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-amber-950 text-white p-5 sm:p-7 relative">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close Sample Kit Popup"
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="space-y-2 pr-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-[10px] sm:text-xs font-black uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Zero-Risk Physical Trial • No 500 Pcs Bulk Commitment Needed</span>
            </div>

            <h2 className="text-xl sm:text-3xl font-black tracking-tight leading-tight">
              Hesitant to Place a Big Bulk Order First?{' '}
              <span className="text-amber-400">Test Our Sample Kit!</span>
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Check real wall thickness, aluminium foil lining, Easy-Open (EoE) seal tightness, and all 4 capacities (100gm, 200gm, 500gm &amp; 1kg) directly in your hands before placing your bulk manufacturing order.
            </p>
          </div>
        </div>

        {/* Body: 3 Sample Kit Cards */}
        <div className="p-4 sm:p-6 overflow-y-auto bg-slate-50 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {SAMPLE_KITS.map((kit) => {
              const rate = getPrice(kit.domesticPrice, kit.exportPrice);
              return (
                <div
                  key={kit.id}
                  className={`bg-white rounded-2xl border-2 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-all ${
                    kit.highlightBadge ? 'border-amber-500 ring-2 ring-amber-200' : 'border-slate-200'
                  }`}
                >
                  <div>
                    {/* Clickable Zoom Image */}
                    <div
                      onClick={() => setZoomImage(kit.image)}
                      className="relative h-48 bg-slate-100 cursor-zoom-in group overflow-hidden border-b border-slate-200"
                    >
                      <img
                        src={kit.image}
                        alt={kit.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md bg-slate-950/85 text-amber-300 text-[10px] font-black uppercase tracking-wider">
                        {kit.badge}
                      </span>
                      {kit.highlightBadge && (
                        <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-amber-600 text-white text-[10px] font-black shadow">
                          ★ {kit.highlightBadge}
                        </span>
                      )}
                      <span className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/90 text-slate-800 shadow opacity-90 group-hover:opacity-100">
                        <ZoomIn className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    <div className="p-4 space-y-2.5">
                      <div>
                        <h3 className="text-sm sm:text-base font-black text-slate-950 leading-snug">
                          {kit.title}
                        </h3>
                        <p className="text-[11px] text-amber-800 font-bold mt-0.5">{kit.subtitle}</p>
                      </div>

                      <div className="flex items-baseline justify-between pt-1 border-t border-slate-100">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-2xl font-black text-slate-950">
                            ₹{rate.toLocaleString('en-IN')}
                          </span>
                          {!isExport && (
                            <span className="text-xs text-slate-400 line-through">
                              ₹{kit.comparePrice.toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                          MOQ: 1 Kit
                        </span>
                      </div>

                      <ul className="space-y-1 text-[11px] text-slate-700 pt-1">
                        {kit.points.map((pt, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Direct Order Actions */}
                  <div className="p-4 pt-0 space-y-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsOpen(false);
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
                        });
                      }}
                      className="w-full py-2.5 px-3 rounded-xl font-black text-xs text-white bg-amber-600 hover:bg-amber-700 shadow-sm flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>Order Now — ₹{rate.toLocaleString('en-IN')}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsOpen(false);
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
                        });
                      }}
                      className="w-full py-2 px-3 rounded-xl font-bold text-xs text-amber-950 bg-amber-100 hover:bg-amber-200 border border-amber-300 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>+ Add Sample Kit to Cart</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Trust Strip + Direct WhatsApp / Explore */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5 text-slate-700">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>
                <strong>Fast Sample Dispatch:</strong> Shipped within 24–48 hrs from our Kanpur plant with 18% GST Tax Invoice.
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Hello Kabir (Paper Tube Boxes), I want to order a Physical Sample Kit before placing my bulk order.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Ask Kabir on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs cursor-pointer"
              >
                <span>Browse Bulk Catalog</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Image Lightbox */}
      {zoomImage && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            setZoomImage(null);
          }}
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
            alt="Sample Kit Preview"
            className="max-w-full max-h-[88vh] rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
