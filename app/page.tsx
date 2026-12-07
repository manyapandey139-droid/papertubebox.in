'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import QuickOrderCatalog from '@/components/QuickOrderCatalog';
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
  const [quoteModalOpen, setQuoteModalOpen] = React.useState(false);

  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col selection:bg-amber-600 selection:text-white">
      {/* Top Navbar with Wishlist & Cart drawers */}
      <Navbar onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Hero Section with Direct Shop & Quick Add */}
      <Hero onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Top Quick-Order Storefront (Immediate Add to Cart & Buy Now) */}
      <QuickOrderCatalog />

      {/* Flagship Product Showcase: Easy-Open (EoE) Canister + Reclosable PP Cap */}
      <NewProductBanner />

      {/* Full Categories Showcase */}
      <CategoryGrid onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Transparent Rate Matrix */}
      <PricingTable />

      {/* Custom Size & Price Calculator */}
      <TubeCustomizer />

      {/* 10-Color Matte Finish Showcase */}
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

      {/* Floating WhatsApp to Kabir (7007832410) */}
      <FloatingWhatsApp />

      {/* Instant Quote Modal */}
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
    </main>
  );
}
