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
  ShoppingBag,
  MessageSquare,
  Award,
  ChevronLeft,
  ChevronRight,
  Globe,
  Video,
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/products';
import { useRegion } from '@/contexts/RegionContext';
import { useVideoCalls } from '@/contexts/VideoCallContext';
import { openSampleKitPopup } from '@/components/SampleKitPopup';

interface HeroProps {
  onOpenQuoteModal?: () => void;
}

const HERO_SLIDES = [
  {
    id: 'eoe-pp-dual',
    tag: 'BEST SELLER',
    title: 'Easy-Open (EoE) Canister + PP Over-Cap',
    subtitle: 'Tamper-Evident Foil Pull Ring with Daily Reclosable PP Cap',
    image: '/images/product-dual-canisters.jpg',
    badge: 'Food & Dry Fruit Grade',
  },
  {
    id: 'dhoop-box',
    tag: 'INCENSE PACKAGING',
    title: '65mm & 87mm Dhoopbatti Sticks Boxes',
    subtitle: 'Gold Metal Lid & Base with Aroma-Lock Interior',
    image: '/images/spec-dhoopbatti-65mm-box.jpg',
    badge: 'Starting ₹15/pc (India)',
  },
  {
    id: 'powder-dryfruit',
    tag: '100G TO 1KG',
    title: 'Powder & Dry Fruit Paper Tube Cans',
    subtitle: 'Available in 100gm, 250gm, 500gm & 1 Kg Sizes',
    image: '/images/spec-500g-dryfruit-box.jpg',
    badge: 'Min Order 500 Pcs',
  },
];

export default function Hero({ onOpenQuoteModal }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { isExport, setIsLoginModalOpen } = useRegion();
  const { openVideoCallModal } = useVideoCalls();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section className="relative bg-white text-slate-900 pt-6 pb-10 lg:pt-10 lg:pb-12 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Clean Friendly Store Copy (7 cols) */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Direct Manufacturer Store &bull; Kanpur, India</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-slate-950">
              Order Custom <span className="gold-gradient-text">Paper Tube Boxes</span> Direct From Factory
            </h1>

            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Simple online wholesale ordering for <strong>100gm, 250gm, 500gm, 1 Kg Powder &amp; Dry Fruit Canisters</strong>,{' '}
              <strong>Dhoopbatti Boxes</strong>, and <strong>Easy-Open (EoE) Tubes with PP Caps</strong>.
              Minimum order quantity is <strong>500 pcs</strong> with instant GST Tax Invoice.
            </p>

            {/* Primary Simple CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
              <Link
                href="/#shop"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-black text-sm text-white bg-amber-600 hover:bg-amber-700 shadow-md transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Shop &amp; Add Boxes Now</span>
              </Link>

              <button
                onClick={() => setIsLoginModalOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-all cursor-pointer"
              >
                <Globe className="w-4 h-4 text-amber-700" />
                <span>{isExport ? 'Export Rates Active' : 'Switch Country (+91 / Global)'}</span>
              </button>

              <button
                onClick={openSampleKitPopup}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-black text-xs text-amber-950 bg-amber-100 hover:bg-amber-200 border border-amber-300 shadow-sm transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-700" />
                <span>Order Sample Kit (₹999)</span>
              </button>

              <button
                onClick={() => openVideoCallModal()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-xs text-indigo-800 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 transition-all cursor-pointer"
              >
                <Video className="w-4 h-4 text-indigo-600" />
                <span>Book Video Call</span>
              </button>

              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Hello Kabir (Paper Tube Boxes)! I would like to place an order or request a sample.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-xs text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-all"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp Kabir</span>
              </a>
            </div>

            {/* Clean Trust Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800">
                <Leaf className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Eco-Friendly</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800">
                <Award className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Starting {isExport ? '₹14' : '₹10'}/pc</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800">
                <Layers className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Min 500 Pcs</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800">
                <Truck className="w-4 h-4 text-purple-600 shrink-0" />
                <span>18% GST Bill</span>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Compact Product Slider (5 cols) */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-md">
              <div className="relative w-full h-64 sm:h-72 bg-slate-50">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-contain p-3 transition-all duration-500"
                  priority
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-amber-100 text-amber-900 border border-amber-300">
                    {slide.tag}
                  </span>
                </div>
                <button
                  onClick={() => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                  aria-label="Previous slide"
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/90 text-slate-800 shadow border border-slate-200 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label="Next slide"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/90 text-slate-800 shadow border border-slate-200 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="p-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-black text-sm text-slate-900">{slide.title}</h3>
                  <p className="text-xs text-slate-500">{slide.subtitle}</p>
                </div>
                {onOpenQuoteModal && (
                  <button
                    onClick={onOpenQuoteModal}
                    className="shrink-0 px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer"
                  >
                    Custom Quote
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
