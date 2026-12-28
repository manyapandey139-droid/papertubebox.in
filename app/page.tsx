'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import SampleKitShowcase from '@/components/SampleKitShowcase';
import Hero from '@/components/Hero';
import QuickStorefront from '@/components/QuickStorefront';
import PricingTable from '@/components/PricingTable';
import CategoryGrid from '@/components/CategoryGrid';
import NewProductBanner from '@/components/NewProductBanner';
import TubeCustomizer from '@/components/TubeCustomizer';
import ColorSpecShowcase from '@/components/ColorSpecShowcase';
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
      {/* Top Navbar with Regional Login, Wishlist & Cart */}
      <Navbar onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Top Sample Kit Spotlight (Always Visible Right at Top Even After Popup) */}
      <SampleKitShowcase />

      {/* Clean Storefront Hero */}
      <Hero onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Direct Top E-Commerce Catalog (Immediate Add to Cart / Buy Now) */}
      <QuickStorefront />

      {/* Transparent Rate Matrix (India +91 Domestic & Complete International Export Rate Chart) */}
      <PricingTable />

      {/* Flagship Product Showcase: Easy-Open (EoE) Canister + Reclosable PP Cap */}
      <NewProductBanner />

      {/* Master 12 Product Categories Hub */}
      <CategoryGrid onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Custom Packaging Calculator (Min 500 Pcs) */}
      <TubeCustomizer />

      {/* 10-Color Specification Viewer */}
      <ColorSpecShowcase />

      {/* Lid & Closure Options */}
      <LidOptionsSection />

      {/* Manufacturer Direct Advantages */}
      <WhyChooseUs />

      {/* Manufacturing & B2B Invoicing */}
      <GstTrustSection />

      {/* Transportation, Bilty & Logistics Team */}
      <BiltyLogistics />

      {/* Frequently Asked Questions */}
      <FaqSection />

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp to Kabir */}
      <FloatingWhatsApp />

      {/* Instant Quote Modal */}
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
    </main>
  );
}
