import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { PRODUCT_CATEGORIES, COMPANY_INFO } from '@/data/products';
import {
  Check,
  ShieldCheck,
  MessageSquare,
  Package,
  Ruler,
  ShoppingBag,
} from 'lucide-react';

export function generateStaticParams() {
  return PRODUCT_CATEGORIES.map((cat) => ({
    slug: cat.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductCategoryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const category = PRODUCT_CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const otherCategories = PRODUCT_CATEGORIES.filter((c) => c.id !== category.id).slice(0, 3);

  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar />

      {/* Breadcrumb strip */}
      <div className="bg-slate-50 border-b border-slate-200 py-3 px-4 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          <Link href="/" className="hover:text-amber-700">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-amber-700">
            Products
          </Link>
          <span>/</span>
          <span className="text-amber-800 font-bold">{category.name}</span>
        </div>
      </div>

      {/* Main Details Section */}
      <section className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Multi-Image Showcase */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative w-full aspect-square rounded-3xl overflow-hidden border border-slate-200 bg-slate-50 shadow-md">
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-contain p-4"
                priority
              />
              {category.foodGrade && (
                <div className="absolute top-4 left-4 bg-emerald-100 border border-emerald-300 text-emerald-900 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                  Food Grade Certified
                </div>
              )}
            </div>

            {/* Gallery Thumbnails */}
            {category.gallery && category.gallery.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {category.gallery.map((img, idx) => (
                  <div
                    key={idx}
                    className="relative w-20 h-20 rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shrink-0"
                  >
                    <Image src={img} alt={`Gallery ${idx}`} fill className="object-contain p-1" />
                  </div>
                ))}
              </div>
            )}

            {/* Quick Specs Pill */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs text-slate-700">
              <div className="flex justify-between">
                <span className="text-slate-500">Plant Location:</span>
                <span className="font-bold text-slate-900">Kanpur (Machhariya Rd)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Core Thickness:</span>
                <span className="font-bold text-slate-900">2.0 mm to 3.0 mm Multi-Ply Board</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">GST Invoice:</span>
                <span className="font-bold text-emerald-700">100% Tax Credit Available</span>
              </div>
            </div>
          </div>

          {/* Right Column: Full Specifications */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-2 border border-amber-300">
                <Package className="w-3.5 h-3.5 text-amber-700" />
                <span>Shamshad Packaging Standard</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-950">{category.name}</h1>
              <p className="text-sm font-bold text-amber-800 mt-1">{category.tagline}</p>
              <p className="text-slate-600 text-sm mt-3 leading-relaxed">{category.description}</p>
            </div>

            {/* Key Commercial Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] uppercase font-bold text-slate-500">Estimated Price</div>
                <div className="text-xl font-black text-amber-800 mt-0.5">{category.priceRange}</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] uppercase font-bold text-slate-500">Standard MOQ</div>
                <div className="text-base font-black text-slate-900 mt-0.5">500 Pieces</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 col-span-2 sm:col-span-1">
                <div className="text-[10px] uppercase font-bold text-slate-500">Sample Dispatch</div>
                <div className="text-sm font-bold text-emerald-700 mt-1">24 to 48 Hours</div>
              </div>
            </div>

            {/* Available Diameters & Closures */}
            <div className="space-y-3 bg-slate-50 p-5 rounded-3xl border border-slate-200">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <Ruler className="w-4 h-4 text-amber-700" />
                <span>Standard Tooling Diameters &amp; Closures</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-500 block mb-1">Standard Diameters:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {category.diameterOptions.map((dia, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-white text-slate-900 font-bold border border-slate-200 shadow-sm"
                      >
                        {dia}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-slate-500 block mb-1">Compatible Closures:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {category.lidCompatibility.map((lid, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-white text-amber-800 font-semibold border border-slate-200 shadow-sm"
                      >
                        {lid}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Features List */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Packaging Highlights:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {category.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Hello Kabir Ji (Shamshad Enterprises), I am interested in placing an order for ${category.name}. Please share detailed rate card.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 shadow-md transition-all cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Kabir (7007832410)</span>
              </a>

              <Link
                href="/#customizer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-xs text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 shadow-sm transition-colors"
              >
                <span>Customize in 3D</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Other Categories */}
        <div className="mt-16 pt-10 border-t border-slate-200 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-900">Explore Other Packaging Categories</h2>
            <Link href="/products" className="text-xs font-bold text-amber-700 hover:underline">
              View All 12 Categories &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherCategories.map((c) => (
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
                  <span className="text-[10px] text-amber-800 font-bold">{c.priceRange}</span>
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
