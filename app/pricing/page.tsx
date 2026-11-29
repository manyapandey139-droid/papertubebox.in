'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import PricingTable from '@/components/PricingTable';
import TubeCustomizer from '@/components/TubeCustomizer';
import { Tag } from 'lucide-react';

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-slate-50 border-b border-slate-200 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider border border-amber-300">
            <Tag className="w-3.5 h-3.5 text-amber-700" />
            <span>Factory Direct Commercial Rates</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-950">
            Transparent Pricing &amp; <span className="gold-gradient-text">MOQ Guidelines</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Direct Kanpur factory rates &amp; engineering blueprints: 100g (₹10 / MOQ 1,000), 250g (₹15 / MOQ 1,000), 500g (₹20 / MOQ 2,000), 1 Kg (₹25 / MOQ 2,500), Dhoopbatti (₹15–₹20). Direct online payment via Razorpay.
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
