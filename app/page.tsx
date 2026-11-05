'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import NewProductBanner from '@/components/NewProductBanner';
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
    <main className="min-h-screen bg-white text-slate-900 flex flex-col selection:bg-amber-600 selection:text-white">
      {/* Top Navbar with Wishlist & Cart drawers */}
      <Navbar onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Hero Section with Multi-Slide Product Showcase */}
      <Hero onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Flagship Product Showcase: Easy-Open (EoE) Canister + Reclosable PP Cap */}
      <NewProductBanner />

      {/* Interactive 3D Tube Customizer & Cost Calculator (MOQ 500 Pcs) */}
      <TubeCustomizer />

      {/* 10-Color Technical Blueprint Specification Viewer */}
      <ColorSpecShowcase />

      {/* Master 12 Product Categories Hub with Multi-image Slides & Add to Cart */}
      <CategoryGrid onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Transparent Rate Matrix (Updated Customized Rates: 10, 15, 25, 35) */}
      <PricingTable />

      {/* Lid & Closure Options */}
      <LidOptionsSection />

      {/* Manufacturer Direct Advantages */}
      <WhyChooseUs />

      {/* Official Govt. GST Verification */}
      <GstTrustSection />

      {/* Transportation, Bilty & Logistics Team (Kabir & Noor Alam) */}
      <BiltyLogistics />

      {/* Frequently Asked Questions */}
      <FaqSection />

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp to Kabir (7007832410) */}
      <FloatingWhatsApp />

      {/* Instant Quote Modal */}
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
    </main>
  );
}
