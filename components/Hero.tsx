'use client';

import React from 'react';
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
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/products';

interface HeroProps {
  onOpenQuoteModal?: () => void;
}

export default function Hero({ onOpenQuoteModal }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-slate-800">
      {/* Background ambient lighting effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-full h-40 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Bold Copy & Value Propositions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Tag badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold tracking-wide uppercase shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Direct Kanpur Manufacturer &bull; Pan-India Dispatch</span>
            </div>

            {/* Main Headline matching client banner */}
            <div className="space-y-2">
              <p className="text-amber-400 font-bold tracking-widest text-sm uppercase">
                Premium &amp; Customised Solutions
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none text-white">
                PAPER TUBE{' '}
                <span className="block gold-gradient-text drop-shadow-sm">
                  PACKAGING
                </span>
              </h1>
            </div>

            {/* Subheading */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Elevate your brand presence with rigid cylindrical cardboard tubes. From{' '}
              <strong className="text-white font-semibold">Dhoopbatti &amp; Agarbatti</strong> to{' '}
              <strong className="text-white font-semibold">Dry Fruits, Teas, Makhanas &amp; Cosmetics</strong> — manufactured with precision spiral winding, airtight metal lids, and certified food-grade aluminium liners.
            </p>

            {/* 4 Brand Pillars (Pill Badges) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-semibold text-slate-200">
                <Leaf className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Eco-Friendly</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-semibold text-slate-200">
                <Award className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Premium Quality</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-semibold text-slate-200">
                <Layers className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Custom Printing</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-semibold text-slate-200">
                <Truck className="w-4 h-4 text-purple-400 shrink-0" />
                <span>Bulk Supply</span>
              </div>
            </div>

            {/* Call To Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-3">
              <button
                onClick={onOpenQuoteModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-base text-slate-950 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 hover:from-amber-300 hover:to-amber-500 shadow-xl shadow-amber-500/25 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Request Custom Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                href="/#customizer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-base text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 hover:border-amber-500/50 transition-all cursor-pointer"
              >
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Live Tube Customizer</span>
              </Link>

              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Hello Shamshad Enterprises! I want to order physical sample tubes for my product.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm text-emerald-400 bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-800/80 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Sample</span>
              </a>
            </div>

            {/* Trust Micro-Metrics */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-slate-300 font-semibold">MOQ from 100 Pcs</span>
              </div>
              <div>&bull;</div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-slate-300 font-semibold">GSTIN: {COMPANY_INFO.gstin}</span>
              </div>
              <div>&bull;</div>
              <div>Starting at just <strong className="text-amber-400 font-bold">₹10/piece</strong></div>
            </div>
          </div>

          {/* Right Column: Hero Visual Product Mockup with Interactive Floating Badges */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative glow frame */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-amber-500/30 to-emerald-500/30 blur-xl opacity-70" />

              {/* Main Card Container */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-900/90 shadow-2xl">
                {/* Visual Image */}
                <div className="relative w-full aspect-square sm:aspect-[4/3] lg:aspect-square">
                  <Image
                    src="/images/hero-banner.jpg"
                    alt="Premium Luxury Paper Tube Packaging by Shamshad Enterprises"
                    fill
                    className="object-cover object-center transform hover:scale-105 transition-transform duration-700"
                    priority
                  />
                  {/* Subtle inner shadow overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
                </div>

                {/* Floating Highlights pinned on top of the image */}
                <div className="absolute top-4 left-4 z-20">
                  <div className="px-3 py-1.5 rounded-xl bg-slate-950/85 backdrop-blur-md border border-amber-500/40 text-[11px] font-bold text-amber-300 shadow-lg flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Food-Grade &amp; Eco-Luxe</span>
                  </div>
                </div>

                <div className="absolute top-4 right-4 z-20">
                  <div className="px-3 py-1.5 rounded-xl bg-emerald-950/85 backdrop-blur-md border border-emerald-500/40 text-[11px] font-bold text-emerald-300 shadow-lg flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Air-Tight Metal Closures</span>
                  </div>
                </div>

                {/* Bottom Card Summary */}
                <div className="p-5 bg-slate-900/95 border-t border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Standard &amp; Custom Sizing</span>
                    <span className="font-bold text-amber-400">60mm &bull; 65mm &bull; 76mm &bull; 83mm &bull; 100mm</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Core Thickness</span>
                    <span className="font-semibold text-slate-200">2.0 mm to 3.0 mm Rigid Board</span>
                  </div>
                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                    <span className="text-xs text-slate-400">Factory Dispatch:</span>
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                      Kanpur Logistics Hub
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating pill badge */}
              <div className="absolute -bottom-5 -left-4 sm:-left-6 z-30 animate-float">
                <div className="bg-slate-900/95 backdrop-blur-md border border-amber-500/40 p-3 rounded-2xl shadow-xl flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-black text-sm">
                    ₹10
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Starting Price</div>
                    <div className="text-[10px] text-slate-400">Plain Kraft Cylinders</div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 z-30">
                <div className="bg-emerald-950/95 backdrop-blur-md border border-emerald-500/40 px-3.5 py-2 rounded-2xl shadow-xl flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-xs font-bold text-emerald-300">Samples Available</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Marquee Ticker of Key Client Categories */}
        <div className="mt-14 pt-8 border-t border-slate-800/80">
          <div className="text-center mb-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
              Trusted by 1,200+ D2C Brands &amp; FMCG Manufacturers Across India
            </span>
          </div>
          <div className="overflow-hidden relative w-full py-2">
            <div className="animate-marquee space-x-8 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              <span className="inline-flex items-center gap-2">🔥 Dhoopbatti Packaging</span>
              <span className="text-amber-500">&bull;</span>
              <span className="inline-flex items-center gap-2">🌱 Gourmet Tea Caddies</span>
              <span className="text-amber-500">&bull;</span>
              <span className="inline-flex items-center gap-2">🥜 Roasted Makhana Boxes</span>
              <span className="text-amber-500">&bull;</span>
              <span className="inline-flex items-center gap-2">✨ Luxury Agarbatti Cylinders</span>
              <span className="text-amber-500">&bull;</span>
              <span className="inline-flex items-center gap-2">🌰 Premium Dry Fruit Tubes</span>
              <span className="text-amber-500">&bull;</span>
              <span className="inline-flex items-center gap-2">💄 Eco Cosmetic Packaging</span>
              <span className="text-amber-500">&bull;</span>
              <span className="inline-flex items-center gap-2">🌶️ Fragrant Spice Canisters</span>
              <span className="text-amber-500">&bull;</span>
              <span className="inline-flex items-center gap-2">🎁 Festive Hamper Packaging</span>
              <span className="text-amber-500">&bull;</span>
              <span className="inline-flex items-center gap-2">📦 Heavy Duty Industrial Mailing Tubes</span>
              <span className="text-amber-500">&bull;</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
