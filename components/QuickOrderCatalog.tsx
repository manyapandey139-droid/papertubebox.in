'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShoppingBag,
  Zap,
  Search,
  Heart,
  ArrowRight,
  CheckCircle2,
  Package,
} from 'lucide-react';
import { useProducts } from '@/contexts/ProductContext';
import { useCart, MIN_ORDER_QUANTITY } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';

const QTY_CHOICES = [100, 200, 300, 400, 500, 1000, 2000, 2500, 3000, 5000];

export default function QuickOrderCatalog() {
  const { products } = useProducts();
  const { addToCart, items, setIsCheckoutOpen, setIsCartOpen, triggerMoqAlert } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [qtyMap, setQtyMap] = useState<Record<string, number>>({});

  const activeProducts = products.filter((p) => p.inStock !== false);

  const categories = ['All', ...Array.from(new Set(activeProducts.map((p) => p.category)))];

  const filtered = activeProducts.filter((p) => {
    const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.size.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const visibleProducts = showAll || selectedCategory !== 'All' || searchQuery.trim()
    ? filtered
    : filtered.slice(0, 8);

  const getQty = (id: string) => qtyMap[id] ?? 500;

  const currentCartTotalPieces = items.reduce((s, i) => s + i.quantity, 0);

  const handleBuyNow = (product: (typeof products)[number]) => {
    const selectedQty = getQty(product.id);
    const projectedTotal = currentCartTotalPieces + selectedQty;

    if (projectedTotal < MIN_ORDER_QUANTITY) {
      triggerMoqAlert(projectedTotal);
      return;
    }

    addToCart(
      {
        id: product.id,
        name: product.name,
        size: product.size,
        quantity: selectedQty,
        unitPrice: product.unitPrice,
        image: product.image,
        finish: product.wallThickness,
        lid: product.lidType,
      },
      false
    );
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <section id="quick-shop" className="py-12 lg:py-16 bg-slate-50/70 text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Friendly Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold border border-amber-300">
              <Package className="w-3.5 h-3.5 text-amber-700" />
              <span>Quick Order Store &bull; Min. Order 500 Pcs</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
              Shop Paper Tube Boxes
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl">
              Choose your box, select quantity, and add straight to cart. 18% GST applies at checkout with instant printable Tax Invoice.
            </p>
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search 100g, 250g, dhoop, dry fruit..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600 shadow-sm"
            />
          </div>
        </div>

        {/* Simple Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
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

        {/* Product Grid */}
        {visibleProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
            <p className="font-bold text-slate-800 text-sm">No matching products found.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold cursor-pointer"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleProducts.map((product) => {
              const selectedQty = getQty(product.id);
              const lineSubtotal = product.unitPrice * selectedQty;
              const inWishlist = isInWishlist(product.id);

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-amber-500 shadow-sm hover:shadow-lg transition-all flex flex-col overflow-hidden group"
                >
                  {/* Image */}
                  <div className="relative w-full h-48 bg-slate-50 border-b border-slate-100">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                    />
                    <button
                      onClick={() =>
                        toggleWishlist({
                          id: product.id,
                          name: product.name,
                          tagline: product.tagline,
                          priceRange: `₹${product.unitPrice} / pc`,
                          image: product.image,
                          moq: `${product.moq} Pcs`,
                        })
                      }
                      aria-label="Save to Wishlist"
                      className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/95 shadow text-slate-500 hover:text-red-500 cursor-pointer"
                    >
                      <Heart className={`w-4 h-4 ${inWishlist ? 'text-red-500 fill-red-500' : ''}`} />
                    </button>

                    <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
                      <span className="px-2.5 py-0.5 rounded-lg bg-amber-600 text-white text-xs font-black shadow-sm">
                        ₹{product.unitPrice}/pc
                      </span>
                      {product.foodGrade && (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-bold border border-emerald-200">
                          Food Safe
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                        {product.category}
                      </div>
                      <h3 className="font-black text-sm text-slate-900 line-clamp-2 leading-snug">
                        {product.name}
                      </h3>
                      <div className="text-[11px] text-slate-500 font-medium">{product.size}</div>
                    </div>

                    {/* Quantity Picker + Live Total */}
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <div className="flex items-center justify-between gap-2">
                        <label className="text-[11px] font-bold text-slate-600">Qty:</label>
                        <select
                          value={selectedQty}
                          onChange={(e) =>
                            setQtyMap((prev) => ({
                              ...prev,
                              [product.id]: parseInt(e.target.value, 10),
                            }))
                          }
                          className="flex-1 bg-slate-50 border border-slate-300 rounded-lg px-2 py-1.5 text-xs font-bold text-slate-900 focus:outline-none focus:border-amber-600 cursor-pointer"
                        >
                          {QTY_CHOICES.map((q) => (
                            <option key={q} value={q}>
                              {q.toLocaleString('en-IN')} Pcs
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-center justify-between text-xs bg-slate-50 rounded-lg px-2.5 py-1.5">
                        <span className="text-slate-500">Total (+18% GST):</span>
                        <span className="font-black text-slate-900">
                          ₹{lineSubtotal.toLocaleString('en-IN')}
                        </span>
                      </div>

                      {/* Friendly Action Buttons */}
                      <div className="grid grid-cols-2 gap-1.5 pt-1">
                        <button
                          onClick={() =>
                            addToCart({
                              id: product.id,
                              name: product.name,
                              size: product.size,
                              quantity: selectedQty,
                              unitPrice: product.unitPrice,
                              image: product.image,
                              finish: product.wallThickness,
                              lid: product.lidType,
                            })
                          }
                          className="py-2 px-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-[11px] flex items-center justify-center gap-1 cursor-pointer transition-colors"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add Cart</span>
                        </button>

                        <button
                          onClick={() => handleBuyNow(product)}
                          className="py-2 px-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-[11px] flex items-center justify-center gap-1 cursor-pointer transition-colors"
                        >
                          <Zap className="w-3.5 h-3.5 text-amber-400" />
                          <span>Buy Now</span>
                        </button>
                      </div>

                      <Link
                        href={`/products/${product.slug}`}
                        className="w-full py-1.5 text-[11px] font-semibold text-slate-500 hover:text-amber-700 flex items-center justify-center gap-1"
                      >
                        <span>View Full Specs</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Show More / Less toggle */}
        {!searchQuery && selectedCategory === 'All' && filtered.length > 8 && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-bold text-xs shadow-sm cursor-pointer"
            >
              {showAll ? 'Show Fewer Products' : `View All ${filtered.length} Products`}
            </button>
          </div>
        )}

        {/* Friendly MOQ + GST Reminder Pill */}
        <div className="mt-8 p-4 rounded-2xl bg-white border border-slate-200 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-600">
          <span className="flex items-center gap-1.5 font-semibold text-slate-800">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Minimum Total Order: 500 Pieces
          </span>
          <span className="hidden sm:inline">&bull;</span>
          <span>18% GST Tax Invoice Issued on All Orders</span>
          <span className="hidden sm:inline">&bull;</span>
          <span>Direct Kanpur Factory Dispatch</span>
        </div>
      </div>
    </section>
  );
}
