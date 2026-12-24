'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import QuoteModal from '@/components/QuoteModal';
import QuickStorefront from '@/components/QuickStorefront';
import { PRODUCT_CATEGORIES, COMPANY_INFO } from '@/data/products';
import { Search, Check, MessageSquare, ArrowRight, Package, Heart, ShoppingBag } from 'lucide-react';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCart } from '@/contexts/CartContext';
import ShareProductButton from '@/components/ShareProductButton';

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  const filtered = PRODUCT_CATEGORIES.filter((cat) => {
    const q = searchTerm.toLowerCase();
    return (
      cat.name.toLowerCase().includes(q) ||
      cat.description.toLowerCase().includes(q) ||
      cat.popularUses.some((u) => u.toLowerCase().includes(q))
    );
  });

  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Header Banner */}
      <section className="bg-slate-50 border-b border-slate-200 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider border border-amber-300">
            <Package className="w-3.5 h-3.5 text-amber-700" />
            <span>Master Packaging Catalog</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-950">
            Explore All <span className="gold-gradient-text">12 Packaging Categories</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            From easy-open canisters with PP lids to dhoopbatti boxes and custom industrial cores. Custom size tooling and branded printing with standard 500 pcs MOQ.
          </p>

          {/* Search bar */}
          <div className="pt-4 max-w-md mx-auto relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search category, use case (e.g. dhoop, dry fruit, tea, eoe)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded-2xl pl-12 pr-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-amber-600 shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Live Shoppable Products (Managed via Admin + Regional Pricing) */}
      <QuickStorefront />

      {/* Product List */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((cat) => {
            const inWishlist = isInWishlist(cat.id);

            return (
              <div
                key={cat.id}
                className="bg-white rounded-3xl border border-slate-200 hover:border-amber-500 shadow-md hover:shadow-xl overflow-hidden flex flex-col justify-between group transition-all"
              >
                <div>
                  <div className="relative w-full h-60 bg-slate-50">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Share + Wishlist buttons */}
                    <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
                      <ShareProductButton
                        title={cat.name}
                        path={`/products/${cat.slug}`}
                        description={cat.tagline}
                        variant="icon"
                      />
                      <button
                        onClick={() =>
                          toggleWishlist({
                            id: cat.id,
                            name: cat.name,
                            tagline: cat.tagline,
                            priceRange: cat.priceRange,
                            image: cat.image,
                            moq: cat.moq,
                          })
                        }
                        className="p-2 rounded-full bg-white/90 shadow text-slate-600 hover:text-red-500 cursor-pointer"
                      >
                        <Heart className={`w-4 h-4 ${inWishlist ? 'text-red-500 fill-red-500' : ''}`} />
                      </button>
                    </div>

                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {cat.foodGrade && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300">
                          Food Safe
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-white text-amber-800 border border-amber-300 shadow-sm">
                        MOQ: 500 Pcs
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 text-xs font-black text-amber-900 bg-white/95 px-2.5 py-1 rounded shadow-sm border border-slate-200">
                      {cat.priceRange}
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-xl font-black text-slate-900 group-hover:text-amber-700 transition-colors">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-amber-800 font-bold mt-0.5">{cat.tagline}</p>
                      <p className="text-xs text-slate-500 mt-2 leading-relaxed">{cat.description}</p>
                    </div>

                    {/* Features */}
                    <div className="space-y-1 pt-2 border-t border-slate-100">
                      {cat.features.slice(0, 3).map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-700">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 space-y-2">
                  <button
                    onClick={() =>
                      addToCart({
                        id: cat.id,
                        name: cat.name,
                        size: cat.diameterOptions[0] + ' Dia Standard',
                        quantity: 500,
                        unitPrice: cat.id.includes('food') || cat.id.includes('eoe') ? 15 : 10,
                        image: cat.image,
                        lid: cat.lidCompatibility[0],
                      })
                    }
                    className="w-full py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add 500 Pcs to Cart</span>
                  </button>

                  <div className="flex gap-2">
                    <Link
                      href={`/products/${cat.slug}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl font-bold text-xs bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
                    >
                      <span>Specifications</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <a
                      href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                        `Hello Kabir, I need a quote and physical sample for ${cat.name}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs bg-emerald-100 text-emerald-800 hover:bg-emerald-200 border border-emerald-300 transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-700" />
                      <span>WhatsApp Kabir</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
    </main>
  );
}
