'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Sparkles,
  ShieldCheck,
  Leaf,
  Layers,
  Truck,
  ArrowRight,
  MessageSquare,
  Award,
  Zap,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import { COMPANY_INFO, NEW_FLAGSHIP_PRODUCT } from '@/data/products';

interface HeroProps {
  onOpenQuoteModal?: () => void;
}

const HERO_SLIDES = [
  {
    id: 'eoe-pp-dual',
    tag: 'NEW FLAGSHIP PRODUCT',
    title: 'Easy-Open (EoE) Canister + PP Plastic Over-Cap',
    subtitle: 'Tamper-Evident Foil Pull Ring with Daily Reclosable PP Cap',
    image: '/images/product-dual-canisters.jpg',
    badge: '100% Hermetic Food & Fragrance Lock',
    accent: 'bg-amber-100 text-amber-900 border-amber-300',
  },
  {
    id: 'eoe-cap-closeup',
    tag: 'FOOD-GRADE PACKAGING',
    title: 'Dual Airtight Protection System',
    subtitle: 'Aluminium Tear-Off Seal + Clear Snap-on Protective Lid',
    image: '/images/product-eoe-pp-cap.jpg',
    badge: 'Certified Dry Fruit & Makhana Safe',
    accent: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  },
  {
    id: 'gold-metal-lid',
    tag: 'LUXURY EDITIONS',
    title: 'Airtight Electroplated Gold Metal Lid',
    subtitle: 'Recessed Metallic Seal for Teas, Spices & Fragrant Incense',
    image: '/images/product-gold-metal-lid.jpg',
    badge: 'Aroma-Retaining Metallic Click',
    accent: 'bg-amber-100 text-amber-900 border-amber-300',
  },
  {
    id: 'kraft-eco',
    tag: 'ECO & SUSTAINABLE',
    title: 'Classic Natural Kraft Paper Tubes',
    subtitle: '100% Recycled High-Strength Spiral Wound Cardboard Core',
    image: '/images/tube-kraft-branded.jpg',
    badge: 'Biodegradable & Plastic-Free',
    accent: 'bg-stone-100 text-stone-900 border-stone-300',
  },
];

export default function Hero({ onOpenQuoteModal }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-amber-50/20 to-white text-slate-900 pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Bold Copy & Value Propositions (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold tracking-wide uppercase shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-700" />
              <span>Direct Kanpur Factory &bull; Pan-India Dispatch</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-1.5">
              <p className="text-amber-800 font-bold tracking-widest text-xs uppercase">
                Shamshad Enterprises &bull; Full Packaging Solutions
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none text-slate-950">
                PREMIUM PAPER TUBE{' '}
                <span className="block gold-gradient-text drop-shadow-sm">
                  PACKAGING
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Direct manufacturers of custom cylindrical paper containers. Introducing our flagship{' '}
              <strong className="text-slate-900 font-bold">
                Aluminium Easy Open (EoE) Canister with Reusable PP Plastic Over-Cap
              </strong>
              , along with luxury gold metal lid cylinders for{' '}
              <strong className="text-slate-900 font-bold">Dhoopbatti, Agarbatti, Dry Fruits, Makhanas, Teas &amp; Cosmetics</strong>.
            </p>

            {/* 4 Feature Badges (Light Card Styling) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-200 shadow-sm text-xs font-bold text-slate-800">
                <Leaf className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>100% Eco-Friendly</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-200 shadow-sm text-xs font-bold text-slate-800">
                <Award className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Premium Quality</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-200 shadow-sm text-xs font-bold text-slate-800">
                <Layers className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Custom Printing</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-200 shadow-sm text-xs font-bold text-slate-800">
                <Truck className="w-4 h-4 text-purple-600 shrink-0" />
                <span>Bulk Supply</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-3">
              <button
                onClick={onOpenQuoteModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider text-white bg-gradient-to-r from-amber-600 via-amber-700 to-amber-600 hover:from-amber-500 hover:to-amber-700 shadow-lg shadow-amber-600/25 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Request Custom Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                href="/#customizer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 hover:border-amber-500 shadow-sm transition-all cursor-pointer"
              >
                <Zap className="w-4 h-4 text-amber-600" />
                <span>3D Tube Customizer</span>
              </Link>

              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Hello Kabir (Shamshad Enterprises)! I want to order physical sample tubes for my product.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-xs text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 transition-all"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp Kabir</span>
              </a>
            </div>

            {/* Trust Bullets */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-center lg:justify-start gap-5 text-xs text-slate-500">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span className="text-slate-800 font-bold">Standard MOQ 500 Pcs</span>
              </div>
              <div>&bull;</div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-600" />
                <span className="text-slate-800 font-bold">GSTIN: {COMPANY_INFO.gstin}</span>
              </div>
              <div>&bull;</div>
              <div>Starting at just <strong className="text-amber-800 font-black">₹10/piece</strong></div>
            </div>
          </div>

          {/* Right Column: Authentic Multi-Slide Product Showcase (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Product Slide Card */}
              <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-xl flex flex-col">
                {/* Image Display */}
                <div className="relative w-full aspect-[4/4] sm:aspect-[4/3] lg:aspect-square bg-slate-50">
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    className="object-contain p-4 transition-all duration-500"
                    priority
                  />

                  {/* Top Slide Badge */}
                  <div className="absolute top-4 left-4 z-20">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border shadow-sm ${slide.accent}`}>
                      {slide.tag}
                    </span>
                  </div>

                  {/* Nav Arrows */}
                  <button
                    onClick={() => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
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

                {/* Bottom Card Info */}
                <div className="p-5 border-t border-slate-100 bg-white space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider">
                      {slide.badge}
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      {currentSlide + 1} / {HERO_SLIDES.length}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-base text-slate-900 leading-snug">
                    {slide.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {slide.subtitle}
                  </p>

                  {/* Dot Indicators */}
                  <div className="flex justify-center gap-1.5 pt-2">
                    {HERO_SLIDES.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === currentSlide ? 'w-6 bg-amber-600' : 'w-2 bg-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Pill: MOQ 500 Pcs */}
              <div className="absolute -bottom-4 -left-4 z-30 animate-float">
                <div className="bg-white border border-amber-300 p-3 rounded-2xl shadow-lg flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-black text-xs">
                    500
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Custom MOQ</div>
                    <div className="text-[10px] text-slate-500">Starting from ₹10/pc</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Marquee Ticker in Clean White Style */}
        <div className="mt-14 pt-6 border-t border-slate-200">
          <div className="overflow-hidden relative w-full py-1">
            <div className="animate-marquee space-x-8 text-xs font-bold text-slate-600 uppercase tracking-wider">
              <span className="inline-flex items-center gap-1.5 text-amber-800">🥫 Easy Open (EoE) Canisters with PP Cap</span>
              <span className="text-slate-300">&bull;</span>
              <span className="inline-flex items-center gap-1.5">🔥 Dhoopbatti Packaging with Gold Rim</span>
              <span className="text-slate-300">&bull;</span>
              <span className="inline-flex items-center gap-1.5 text-amber-800">🌱 Gourmet Tea Caddies</span>
              <span className="text-slate-300">&bull;</span>
              <span className="inline-flex items-center gap-1.5">🥜 Roasted Makhana Boxes</span>
              <span className="text-slate-300">&bull;</span>
              <span className="inline-flex items-center gap-1.5 text-amber-800">✨ Luxury Agarbatti Cylinders</span>
              <span className="text-slate-300">&bull;</span>
              <span className="inline-flex items-center gap-1.5">🌰 Premium Dry Fruit Tubes</span>
              <span className="text-slate-300">&bull;</span>
              <span className="inline-flex items-center gap-1.5 text-amber-800">💄 Eco Cosmetic Packaging</span>
              <span className="text-slate-300">&bull;</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
