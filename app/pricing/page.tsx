'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import PricingTable from '@/components/PricingTable';
import TubeCustomizer from '@/components/TubeCustomizer';
import { COMPANY_INFO } from '@/data/products';
import { Tag, ShieldCheck, Download, MessageSquare } from 'lucide-react';

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-slate-900 border-b border-slate-800 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
            <Tag className="w-3.5 h-3.5 text-amber-400" />
            <span>Factory Direct Commercial Rates</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white">
            Transparent Pricing &amp; <span className="gold-gradient-text">MOQ Guidelines</span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            Honest, competitive manufacturing rates from our Kanpur facility. Low MOQs starting from 100 pieces for standard stock to volume tier savings for enterprise packaging.
          </p>
        </div>
      </section>

      {/* Pricing Matrix */}
      <PricingTable />

      {/* Live Customizer on Pricing Page */}
      <div className="py-6">
        <TubeCustomizer />
      </div>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
