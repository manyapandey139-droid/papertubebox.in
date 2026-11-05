'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { COMPANY_INFO } from '@/data/products';
import {
  Layers,
  Sparkles,
  Palette,
  Printer,
  MessageSquare,
} from 'lucide-react';

export default function CustomPackagingPage() {
  const steps = [
    {
      num: '01',
      title: 'Choose Dimensions & Core Thickness',
      desc: 'Select from our standard diameters (60mm, 65mm, 76mm, 83mm, 100mm) or request custom spiral tooling. 2.0mm to 3.0mm wall thickness.',
    },
    {
      num: '02',
      title: 'Select Luxury Finishes & Closures',
      desc: 'Choose from our new Easy Open (EoE) pull-ring lid with reusable PP plastic cap, airtight gold metal tin lid, or rolled paper edges.',
    },
    {
      num: '03',
      title: 'Dieline Template & Artwork Setup',
      desc: 'We provide 1:1 Adobe Illustrator (.AI / .PDF) dielines with bleed and margin guidelines for your graphic designers.',
    },
    {
      num: '04',
      title: 'Digital 3D Mockup & Physical Sample',
      desc: 'Review an accurate 3D render. Pre-production physical samples dispatched within 48 hours for fitment testing and client sign-off.',
    },
    {
      num: '05',
      title: 'Automated Spiral Winding & Bilty Dispatch',
      desc: 'Produced at our Kanpur plant, packed in moisture-barrier pallet wraps, and dispatched with same-day Bilty across India.',
    },
  ];

  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-slate-50 border-b border-slate-200 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider border border-amber-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            <span>Bespoke Industrial Manufacturing</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-950">
            Custom Printed &amp; <span className="gold-gradient-text">Branded Packaging</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Transform plain canisters into high-converting retail showstoppers with full CMYK offset printing, metallic foil stamping, and Easy-Open (EoE) PP lids.
          </p>
        </div>
      </section>

      {/* 5-Step Process */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-black text-slate-950">How Custom Manufacturing Works</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            Seamless from initial artwork concept to warehouse door delivery. Standard MOQ 500 Pcs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {steps.map((st) => (
            <div
              key={st.num}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3 relative flex flex-col justify-between"
            >
              <div>
                <span className="text-3xl font-black text-amber-700">{st.num}</span>
                <h3 className="text-base font-bold text-slate-900 mt-2">{st.title}</h3>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">{st.desc}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 text-[10px] text-emerald-700 font-bold uppercase">
                &bull; Guaranteed Quality
              </div>
            </div>
          ))}
        </div>

        {/* Finishing Options Grid */}
        <div className="mt-16 bg-slate-50 rounded-3xl p-8 border border-slate-200">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="text-2xl font-black text-slate-950">Luxury Finishes &amp; Print Embellishments</h3>
            <p className="text-xs text-slate-500 mt-1">Available on all custom order batches</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
              <Sparkles className="w-6 h-6 text-amber-600" />
              <h4 className="font-bold text-sm text-slate-900">Hot Gold / Silver Foil</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Metallic heat-pressed foil stamping for brand logos, spiritual motifs, and luxury crests.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
              <Palette className="w-6 h-6 text-purple-600" />
              <h4 className="font-bold text-sm text-slate-900">Soft-Touch Velvet Matte</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Silky tactile lamination that gives high-end cosmetic and gourmet food canisters an ultra-soft feel.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
              <Printer className="w-6 h-6 text-blue-600" />
              <h4 className="font-bold text-sm text-slate-900">Spot UV Varnishing</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Glossy raised polymer coat applied selectively to text or graphics to make them pop against matte surfaces.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
              <Layers className="w-6 h-6 text-emerald-600" />
              <h4 className="font-bold text-sm text-slate-900">Embossing &amp; Debossing</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Three-dimensional raised or recessed relief detailing for seals, hallmarks, and heritage insignias.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Bar */}
        <div className="mt-12 text-center">
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
              'Hello Kabir Ji, I want to discuss custom printing and foil stamping for my brand.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-black text-xs uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 shadow-md transition-all"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Discuss Custom Printing on WhatsApp with Kabir</span>
          </a>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
