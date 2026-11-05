'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TubeCustomizer from '@/components/TubeCustomizer';
import ColorSpecShowcase from '@/components/ColorSpecShowcase';
import CategoryGrid from '@/components/CategoryGrid';
import PricingTable from '@/components/PricingTable';
import LidOptionsSection from '@/components/LidOptionsSection';
import WhyChooseUs from '@/components/WhyChooseUs';
import GstTrustSection from '@/components/GstTrustSection';
import BiltyLogistics from '@/components/BiltyLogistics';
import FaqSection from '@/components/FaqSection';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import QuoteModal from '@/components/QuoteModal';

export default function HomePage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-amber-500 selection:text-slate-950">
      {/* Top Navbar */}
      <Navbar onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Hero Section */}
      <Hero onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Flagship Interactive Feature: 3D Tube Customizer & Price Calculator */}
      <TubeCustomizer />

      {/* Color Swatch & Blueprint Specification Viewer (10 real client photo specs) */}
      <ColorSpecShowcase />

      {/* 12 Categories Grid */}
      <CategoryGrid onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Standard Rate Card & MOQ Pricing Matrix */}
      <PricingTable />

      {/* Lid & Closure Options */}
      <LidOptionsSection />

      {/* Why Choose Us & Direct Factory Advantages */}
      <WhyChooseUs />

      {/* Govt. GST Registration & Verified Manufacturer Trust */}
      <GstTrustSection />

      {/* Transportation, Bilty & Logistics Team */}
      <BiltyLogistics />

      {/* Frequently Asked Questions */}
      <FaqSection />

      {/* Footer */}
      <Footer />

      {/* Persistent Floating WhatsApp Help Desk */}
      <FloatingWhatsApp />

      {/* Quick Quote / Sample Request Modal */}
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
    </main>
  );
}
