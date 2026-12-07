'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Sparkles,
  ShieldCheck,
  Leaf,
  Layers,
  Truck,
  MessageSquare,
  Award,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ShoppingBag,
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/products';
import { useCart } from '@/contexts/CartContext';

interface HeroProps {
  onOpenQuoteModal?: () => void;
}

const HERO_SLIDES = [
  {
    id: 'eoe-pp-dual',
    tag: 'NEW LAUNCH',
    title: 'Easy-Open (EoE) Canister + PP Over-Cap',
    subtitle: 'Tamper-Evident Foil Pull Ring with Daily Reclosable PP Cap',
    image: '/images/product-dual-canisters.jpg',
    badge: '100% Food & Fragrance Lock',
    price: 15,
    size: 'Ø 76 mm × 150 mm',
    accent: 'bg-amber-100 text-amber-900 border-amber-300',
  },
  {
    id: 'eoe-cap-closeup',
    tag: 'FOOD-GRADE',
    title: 'Dual Airtight Protection Canister',
    subtitle: 'Aluminium Tear-Off Seal + Clear Snap-on Protective Lid',
    image: '/images/product-eoe-pp-cap.jpg',
    badge: 'Dry Fruit & Makhana Safe',
    price: 15,
    size: 'Ø 83 mm × 160 mm',
    accent: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  },
  {
    id: 'gold-metal-lid',
    tag: 'BEST SELLER',
    title: 'Gold Metal Lid Paper Tube Box',
    subtitle: 'Airtight Metallic Seal for Teas, Spices & Dhoopbatti',
    image: '/images/product-gold-metal-lid.jpg',
    badge: 'Aroma-Retaining Seal',
    price: 15,
    size: 'Ø 65 mm × 150 mm',
    accent: 'bg-amber-100 text-amber-900 border-amber-300',
  },
  {
    id: 'kraft-eco',
    tag: 'ECO FRIENDLY',
    title: 'Classic Natural Kraft Paper Tubes',
    subtitle: '100% Recycled High-Strength Paperboard Cylinders',
    image: '/images/tube-kraft-clean.jpg',
    badge: 'Starting at ₹10/piece',
    price: 10,
    size: 'Ø 65 mm × 120 mm',
    accent: 'bg-stone-100 text-stone-900 border-stone-300',
  },
];

export default function Hero({ onOpenQuoteModal }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { addToCart } = useCart();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-amber-50/20 to-white text-slate-900 pt-8 pb-12 lg:pt-12 lg:pb-16 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Clean Friendly Value Prop (7 cols) */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold tracking-wide uppercase shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-700" />
              <span>Direct Factory Store &bull; Kanpur, India</span>
            </div>

            <div className="space-y-1.5">
              <p className="text-amber-800 font-bold tracking-widest text-xs uppercase">
                PaperTubeBoxes.in &bull; Custom Packaging Solutions
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-slate-950">
                CUSTOM PAPER TUBE{' '}
                <span className="block gold-gradient-text">PACKAGING BOXES</span>
              </h1>
            </div>

            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Order sturdy, food-grade paper tube boxes directly from our factory. Explore{' '}
              <strong className="text-slate-900">Easy-Open (EoE) Canisters with PP Caps</strong>,{' '}
              <strong className="text-slate-900">Dhoopbatti Boxes</strong>, and{' '}
              <strong className="text-slate-900">Dry Fruit &amp; Powder Tubes</strong> starting at ₹10/piece.
            </p>

            {/* 4 Friendly Feature Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-200 shadow-sm text-xs font-bold text-slate-800">
                <Leaf className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>100% Eco-Friendly</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-200 shadow-sm text-xs font-bold text-slate-800">
                <Award className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Factory Prices</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-200 shadow-sm text-xs font-bold text-slate-800">
                <Layers className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Custom Printing</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-200 shadow-sm text-xs font-bold text-slate-800">
                <Truck className="w-4 h-4 text-purple-600 shrink-0" />
                <span>Pan-India Delivery</span>
              </div>
            </div>

            {/* Clean Action Buttons right at the top */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#quick-shop"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider text-white bg-gradient-to-r from-amber-600 via-amber-700 to-amber-600 hover:from-amber-500 hover:to-amber-700 shadow-lg shadow-amber-600/25 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Shop &amp; Add to Cart</span>
              </a>

              <button
                onClick={onOpenQuoteModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 hover:border-amber-500 shadow-sm transition-all cursor-pointer"
              >
                <span>Request Bulk Quote</span>
              </button>

              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Hello Kabir (Paper Tube Boxes), I would like to inquire about ordering paper tube boxes.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-xs text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 transition-all"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp Kabir</span>
              </a>
            </div>

            {/* Trust Line */}
            <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-600">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span className="text-slate-800 font-bold">Minimum Order: 500 Pcs</span>
              </div>
              <div>&bull;</div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-600" />
                <span className="text-slate-800 font-bold">Instant GST Invoice (18% GST)</span>
              </div>
              <div>&bull;</div>
              <div>
                Starting from <strong className="text-amber-800 font-black">₹10/piece</strong>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Interactive Product Card with Quick Add (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-xl flex flex-col">
                <div className="relative w-full aspect-[4/3] bg-slate-50">
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    className="object-contain p-4 transition-all duration-500"
                    priority
                  />

                  <div className="absolute top-3.5 left-3.5 z-20">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border shadow-sm ${slide.accent}`}
                    >
                      {slide.tag}
                    </span>
                  </div>

                  <button
                    onClick={() =>
                      setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                    }
                    aria-label="Previous slide"
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-md border border-slate-200 z-20 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                    aria-label="Next slide"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-md border border-slate-200 z-20 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Bottom Card Info + Quick Add to Cart Button */}
                <div className="p-5 border-t border-slate-100 bg-white space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider">
                      {slide.badge}
                    </span>
                    <span className="text-sm font-black text-slate-900">₹{slide.price}/pc</span>
                  </div>
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900 leading-snug">{slide.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{slide.subtitle}</p>
                  </div>

                  <button
                    onClick={() =>
                      addToCart({
                        id: slide.id,
                        name: slide.title,
                        size: slide.size,
                        quantity: 500,
                        unitPrice: slide.price,
                        image: slide.image,
                      })
                    }
                    className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Quick Add 500 Pcs to Cart (₹{(slide.price * 500).toLocaleString('en-IN')})</span>
                  </button>

                  <div className="flex justify-center gap-1.5 pt-1">
                    {HERO_SLIDES.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        aria-label={`Go to slide ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === currentSlide ? 'w-6 bg-amber-600' : 'w-2 bg-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
