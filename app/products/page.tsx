'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import QuoteModal from '@/components/QuoteModal';
import { PRODUCT_CATEGORIES, COMPANY_INFO } from '@/data/products';
import { Search, Check, MessageSquare, ArrowRight, Package } from 'lucide-react';

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  const filtered = PRODUCT_CATEGORIES.filter((cat) => {
    const q = searchTerm.toLowerCase();
    return (
      cat.name.toLowerCase().includes(q) ||
      cat.description.toLowerCase().includes(q) ||
      cat.popularUses.some((u) => u.toLowerCase().includes(q))
    );
  });

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Header Banner */}
      <section className="bg-slate-900 border-b border-slate-800 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
            <Package className="w-3.5 h-3.5 text-amber-400" />
            <span>Master Packaging Catalog</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white">
            Explore All <span className="gold-gradient-text">12 Packaging Categories</span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            From spiritual incense packaging to food-grade dry fruit cylinders and custom industrial cores. Custom size tooling and branded printing available for all items.
          </p>

          {/* Search bar */}
          <div className="pt-4 max-w-md mx-auto relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by category, use case (e.g. dhoop, dry fruit, tea)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-2xl pl-12 pr-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400 shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Product List */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((cat) => (
            <div
              key={cat.id}
              className="bg-slate-900 rounded-3xl border border-slate-800 hover:border-amber-500/50 shadow-xl overflow-hidden flex flex-col justify-between group transition-all"
            >
              <div>
                <div className="relative w-full h-56 bg-slate-950">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-80" />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {cat.foodGrade && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800">
                        Food Safe
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-950 text-amber-300 border border-amber-500/40">
                      MOQ: {cat.moq.split('/')[0]}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3 text-xs font-bold text-amber-400 bg-slate-950/80 px-2 py-0.5 rounded">
                    {cat.priceRange}
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-amber-400/90 font-medium mt-0.5">{cat.tagline}</p>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">{cat.description}</p>
                  </div>

                  {/* Popular Uses */}
                  <div>
                    <div className="text-[10px] font-bold uppercase text-slate-500 mb-1">
                      Ideal For:
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {cat.popularUses.map((use, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded text-[10px] bg-slate-950 text-slate-300 border border-slate-800"
                        >
                          {use}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-1 pt-2 border-t border-slate-800">
                    {cat.features.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 space-y-2">
                <Link
                  href={`/products/${cat.slug}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-xs bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-colors"
                >
                  <span>View Specifications &amp; Sizes</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                    `Hello Mr. Deepak Tiwari, I need a quote and physical sample for ${cat.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-xs bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Request WhatsApp Quote</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
    </main>
  );
}
