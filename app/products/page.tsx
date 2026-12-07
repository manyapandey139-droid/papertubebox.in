'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import QuoteModal from '@/components/QuoteModal';
import { COMPANY_INFO } from '@/data/products';
import { Search, Check, MessageSquare, ArrowRight, Package, Heart, ShoppingBag, Zap } from 'lucide-react';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCart, MIN_ORDER_QUANTITY } from '@/contexts/CartContext';
import { useProducts } from '@/contexts/ProductContext';

export default function ProductsPage() {
  const { products } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [qtyMap, setQtyMap] = useState<Record<string, number>>({});
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToCart, items, setIsCartOpen, setIsCheckoutOpen, triggerMoqAlert } = useCart();

  const activeProducts = products.filter((p) => p.inStock !== false);
  const categories = ['All', ...Array.from(new Set(activeProducts.map((p) => p.category)))];

  const filtered = activeProducts.filter((prod) => {
    const matchCat = selectedCategory === 'All' || prod.category === selectedCategory;
    const q = searchTerm.toLowerCase();
    const matchSearch =
      !q ||
      prod.name.toLowerCase().includes(q) ||
      prod.description.toLowerCase().includes(q) ||
      prod.category.toLowerCase().includes(q) ||
      prod.size.toLowerCase().includes(q) ||
      (prod.popularUses || []).some((u) => u.toLowerCase().includes(q));
    return matchCat && matchSearch;
  });

  const getQty = (id: string) => qtyMap[id] ?? 500;
  const currentCartTotal = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Header Banner */}
      <section className="bg-slate-50 border-b border-slate-200 py-14 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider border border-amber-300">
            <Package className="w-3.5 h-3.5 text-amber-700" />
            <span>Complete Product Store</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-950">
            Explore All <span className="gold-gradient-text">Paper Tube Boxes</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Direct Kanpur factory pricing. Minimum order quantity: 500 pieces. 18% GST Tax Invoice issued on every order.
          </p>

          <div className="pt-3 max-w-md mx-auto relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search box, weight, dhoop, dry fruit, tea..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded-2xl pl-12 pr-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-amber-600 shadow-sm"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product List */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((prod) => {
            const inWishlist = isInWishlist(prod.id);
            const selectedQty = getQty(prod.id);

            return (
              <div
                key={prod.id}
                className="bg-white rounded-3xl border border-slate-200 hover:border-amber-500 shadow-md hover:shadow-xl overflow-hidden flex flex-col justify-between group transition-all"
              >
                <div>
                  <div className="relative w-full h-60 bg-slate-50">
                    <Image
                      src={prod.image}
                      alt={prod.name}
                      fill
                      className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                    />

                    <button
                      onClick={() =>
                        toggleWishlist({
                          id: prod.id,
                          name: prod.name,
                          tagline: prod.tagline,
                          priceRange: `₹${prod.unitPrice} / piece`,
                          image: prod.image,
                          moq: `${prod.moq} Pcs`,
                        })
                      }
                      aria-label="Save to Wishlist"
                      className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/90 shadow text-slate-600 hover:text-red-500 cursor-pointer"
                    >
                      <Heart className={`w-4 h-4 ${inWishlist ? 'text-red-500 fill-red-500' : ''}`} />
                    </button>

                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {prod.foodGrade && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300">
                          Food Safe
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-white text-amber-800 border border-amber-300 shadow-sm">
                        Min Order: 500 Pcs
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 text-xs font-black text-amber-900 bg-white/95 px-2.5 py-1 rounded shadow-sm border border-slate-200">
                      ₹{prod.unitPrice} / piece (+18% GST)
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                        {prod.category} &bull; {prod.size}
                      </div>
                      <h3 className="text-xl font-black text-slate-900 group-hover:text-amber-700 transition-colors mt-0.5">
                        {prod.name}
                      </h3>
                      <p className="text-xs text-amber-800 font-bold mt-0.5">{prod.tagline}</p>
                      <p className="text-xs text-slate-500 mt-2 leading-relaxed">{prod.description}</p>
                    </div>

                    <div className="space-y-1 pt-2 border-t border-slate-100">
                      {prod.features.slice(0, 3).map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-700">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-slate-600">Qty:</span>
                    <select
                      value={selectedQty}
                      onChange={(e) =>
                        setQtyMap((prev) => ({ ...prev, [prod.id]: parseInt(e.target.value, 10) }))
                      }
                      className="flex-1 bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-900 cursor-pointer"
                    >
                      {[100, 200, 300, 400, 500, 1000, 2000, 2500, 3000, 5000].map((q) => (
                        <option key={q} value={q}>
                          {q.toLocaleString('en-IN')} Pcs (₹{(q * prod.unitPrice).toLocaleString('en-IN')})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        addToCart({
                          id: prod.id,
                          name: prod.name,
                          size: prod.size,
                          quantity: selectedQty,
                          unitPrice: prod.unitPrice,
                          image: prod.image,
                          finish: prod.wallThickness,
                          lid: prod.lidType,
                        })
                      }
                      className="flex-1 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Cart</span>
                    </button>

                    <button
                      onClick={() => {
                        const projected = currentCartTotal + selectedQty;
                        if (projected < MIN_ORDER_QUANTITY) {
                          triggerMoqAlert(projected);
                          return;
                        }
                        addToCart(
                          {
                            id: prod.id,
                            name: prod.name,
                            size: prod.size,
                            quantity: selectedQty,
                            unitPrice: prod.unitPrice,
                            image: prod.image,
                            finish: prod.wallThickness,
                            lid: prod.lidType,
                          },
                          false
                        );
                        setIsCartOpen(false);
                        setIsCheckoutOpen(true);
                      }}
                      className="px-4 py-2.5 rounded-xl font-bold text-xs bg-slate-900 hover:bg-slate-800 text-white flex items-center gap-1 cursor-pointer"
                    >
                      <Zap className="w-3.5 h-3.5 text-amber-400" />
                      <span>Buy Now</span>
                    </button>
                  </div>

                  <div className="flex gap-2">
                    <Link
                      href={`/products/${prod.slug}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl font-bold text-xs bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
                    >
                      <span>Specifications</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <a
                      href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                        `Hello Kabir, I need a quote and physical sample for ${prod.name}.`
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
