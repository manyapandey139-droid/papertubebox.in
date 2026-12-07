'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { COMPANY_INFO } from '@/data/products';
import { useProducts } from '@/contexts/ProductContext';
import { useCart, MIN_ORDER_QUANTITY } from '@/contexts/CartContext';
import {
  Check,
  MessageSquare,
  Package,
  Ruler,
  ShoppingBag,
  Zap,
} from 'lucide-react';

export default function ProductDetailClient({ slug }: { slug: string }) {
  const { products, getProductBySlug } = useProducts();
  const { addToCart, items, setIsCartOpen, setIsCheckoutOpen, triggerMoqAlert } = useCart();

  const product = getProductBySlug(slug);
  const [selectedQty, setSelectedQty] = useState(500);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  if (!product) {
    return (
      <main className="min-h-screen bg-white text-slate-900 flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
          <Package className="w-12 h-12 text-slate-300" />
          <h1 className="text-2xl font-black text-slate-900">Product Not Found</h1>
          <p className="text-sm text-slate-500">This packaging product may have been removed or updated.</p>
          <Link href="/products" className="px-6 py-2.5 rounded-xl bg-amber-600 text-white font-bold text-xs">
            Back to All Products
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
  const displayImage = activeImage || product.image;
  const otherProducts = products.filter((p) => p.id !== product.id && p.inStock !== false).slice(0, 3);
  const currentCartTotal = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-slate-50 border-b border-slate-200 py-3 px-4 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          <Link href="/" className="hover:text-amber-700">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-amber-700">Products</Link>
          <span>/</span>
          <span className="text-amber-800 font-bold">{product.name}</span>
        </div>
      </div>

      {/* Main Details Section */}
      <section className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative w-full aspect-square rounded-3xl overflow-hidden border border-slate-200 bg-slate-50 shadow-md">
              <Image
                src={displayImage}
                alt={product.name}
                fill
                className="object-contain p-4"
                priority
              />
              {product.foodGrade && (
                <div className="absolute top-4 left-4 bg-emerald-100 border border-emerald-300 text-emerald-900 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                  Food Grade Certified
                </div>
              )}
            </div>

            {gallery.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 bg-slate-50 shrink-0 cursor-pointer ${
                      displayImage === img ? 'border-amber-600' : 'border-slate-200'
                    }`}
                  >
                    <Image src={img} alt={`Gallery ${idx}`} fill className="object-contain p-1" />
                  </button>
                ))}
              </div>
            )}

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs text-slate-700">
              <div className="flex justify-between">
                <span className="text-slate-500">Plant Location:</span>
                <span className="font-bold text-slate-900">Kanpur (Machhariya Rd)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Core Thickness:</span>
                <span className="font-bold text-slate-900">{product.wallThickness}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">GST Tax Invoice:</span>
                <span className="font-bold text-emerald-700">18% GST (ITC Available)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Full Specifications & Direct Ordering */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-2 border border-amber-300">
                <Package className="w-3.5 h-3.5 text-amber-700" />
                <span>Paper Tube Boxes Standard</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-950">{product.name}</h1>
              <p className="text-sm font-bold text-amber-800 mt-1">{product.tagline}</p>
              <p className="text-slate-600 text-sm mt-3 leading-relaxed">{product.description}</p>
            </div>

            {/* Key Commercial Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] uppercase font-bold text-slate-500">Unit Price</div>
                <div className="text-xl font-black text-amber-800 mt-0.5">₹{product.unitPrice} / pc</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] uppercase font-bold text-slate-500">Min. Order</div>
                <div className="text-base font-black text-slate-900 mt-0.5">500 Pieces</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 col-span-2 sm:col-span-1">
                <div className="text-[10px] uppercase font-bold text-slate-500">Dimensions</div>
                <div className="text-xs font-bold text-slate-900 mt-1">{product.size}</div>
              </div>
            </div>

            {/* Order Box */}
            <div className="p-5 rounded-3xl bg-amber-50/50 border-2 border-amber-300 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Select Quantity to Order
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Subtotal: ₹{(selectedQty * product.unitPrice).toLocaleString('en-IN')} + 18% GST ={' '}
                    <strong className="text-amber-800">
                      ₹{Math.round(selectedQty * product.unitPrice * 1.18).toLocaleString('en-IN')}
                    </strong>
                  </div>
                </div>
                <select
                  value={selectedQty}
                  onChange={(e) => setSelectedQty(parseInt(e.target.value, 10))}
                  className="bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-900 cursor-pointer"
                >
                  {[100, 200, 300, 400, 500, 1000, 2000, 2500, 3000, 5000].map((q) => (
                    <option key={q} value={q}>
                      {q.toLocaleString('en-IN')} Pcs
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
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
                  className="flex-1 py-3.5 rounded-xl font-black text-xs uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add {selectedQty} Pcs to Cart</span>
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
                  }}
                  className="py-3.5 px-6 rounded-xl font-black text-xs uppercase tracking-wider text-white bg-slate-900 hover:bg-slate-800 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>Buy Now</span>
                </button>
              </div>
            </div>

            {/* Specs & Closures */}
            <div className="space-y-3 bg-slate-50 p-5 rounded-3xl border border-slate-200">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <Ruler className="w-4 h-4 text-amber-700" />
                <span>Closure &amp; Dimensions</span>
              </h3>
              <div className="text-xs text-slate-700 space-y-1">
                <div><strong>Size:</strong> {product.size}</div>
                <div><strong>Lid / Closure Type:</strong> {product.lidType}</div>
                <div><strong>Category:</strong> {product.category}</div>
              </div>
            </div>

            {/* Features List */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Packaging Highlights:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {product.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Hello Kabir (Paper Tube Boxes), I am interested in placing an order for ${product.name}. Please share detailed rate card.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-emerald-900 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 transition-all cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-emerald-700" />
                <span>WhatsApp Kabir (7007832410)</span>
              </a>

              <Link
                href="/#customizer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-xs text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 shadow-sm transition-colors"
              >
                <span>Custom Size Calculator</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Other Products */}
        <div className="mt-16 pt-10 border-t border-slate-200 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-900">Explore Other Packaging Products</h2>
            <Link href="/products" className="text-xs font-bold text-amber-700 hover:underline">
              View All Products &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherProducts.map((c) => (
              <Link
                key={c.id}
                href={`/products/${c.slug}`}
                className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 transition-all flex items-center gap-4 group shadow-sm"
              >
                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-slate-50 shrink-0 border border-slate-100">
                  <Image src={c.image} alt={c.name} fill className="object-contain p-1" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 group-hover:text-amber-700 transition-colors">
                    {c.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 line-clamp-1">{c.tagline}</p>
                  <span className="text-[10px] text-amber-800 font-bold">₹{c.unitPrice} / piece</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
