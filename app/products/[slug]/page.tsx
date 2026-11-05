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
  ArrowLeft,
  Package,
  Layers,
  Ruler,
  Sparkles,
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
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />

      {/* Breadcrumb strip */}
      <div className="bg-slate-900 border-b border-slate-800 py-3 px-4 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          <Link href="/" className="hover:text-amber-400">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-amber-400">
            Products
          </Link>
          <span>/</span>
          <span className="text-amber-400 font-semibold">{category.name}</span>
        </div>
      </div>

      {/* Main Details Section */}
      <section className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: High Res Image Preview */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative w-full aspect-square rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover"
                priority
              />
              {category.foodGrade && (
                <div className="absolute top-4 left-4 bg-emerald-950/90 border border-emerald-700 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md">
                  Food Grade Certified
                </div>
              )}
            </div>

            {/* Quick Factory Specs Pill */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 text-xs text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-400">Manufactured At:</span>
                <span className="font-bold text-white">Kanpur Plant (Machhariya Rd)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Core Thickness:</span>
                <span className="font-bold text-white">2.0 mm to 3.0 mm Rigid Plies</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">GST Invoice:</span>
                <span className="font-bold text-emerald-400">Yes (100% ITC Eligible)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Full Specifications & Actions */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2 border border-amber-500/30">
                <Package className="w-3.5 h-3.5 text-amber-400" />
                <span>Shamshad Packaging Specification</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-white">{category.name}</h1>
              <p className="text-sm font-semibold text-amber-400 mt-1">{category.tagline}</p>
              <p className="text-slate-300 text-sm mt-3 leading-relaxed">{category.description}</p>
            </div>

            {/* Key Commercial Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="text-[10px] uppercase font-bold text-slate-400">Estimated Price</div>
                <div className="text-xl font-black text-amber-400 mt-0.5">{category.priceRange}</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="text-[10px] uppercase font-bold text-slate-400">Standard MOQ</div>
                <div className="text-sm font-bold text-white mt-1">{category.moq}</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 col-span-2 sm:col-span-1">
                <div className="text-[10px] uppercase font-bold text-slate-400">Sample Dispatch</div>
                <div className="text-sm font-bold text-emerald-400 mt-1">24 to 48 Hours</div>
              </div>
            </div>

            {/* Available Tooling Dimensions */}
            <div className="space-y-3 bg-slate-900/60 p-5 rounded-2xl border border-slate-800">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <Ruler className="w-4 h-4 text-amber-400" />
                <span>Standard Tooling Diameters &amp; Heights</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 block mb-1">Standard Diameters:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {category.diameterOptions.map((dia, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-slate-950 text-white font-bold border border-slate-800"
                      >
                        {dia}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-slate-400 block mb-1">Compatible Closures:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {category.lidCompatibility.map((lid, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-slate-950 text-amber-300 font-medium border border-slate-800"
                      >
                        {lid}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Key Features List */}
            <div className="space-y-2">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
                Engineered Packaging Benefits:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {category.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                    <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Hello Mr. Deepak Tiwari, I am interested in placing an order / getting samples for ${category.name}. Please share detailed rate card.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-500 shadow-xl transition-all cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-slate-950" />
                <span>Inquire on WhatsApp (Mr. Deepak Tiwari)</span>
              </a>

              <Link
                href="/#customizer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Customize in 3D</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Other Categories Strip */}
        <div className="mt-16 pt-10 border-t border-slate-800 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-white">Explore Other Packaging Categories</h2>
            <Link href="/products" className="text-xs font-bold text-amber-400 hover:underline">
              View All 12 Categories &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherCategories.map((c) => (
              <Link
                key={c.id}
                href={`/products/${c.slug}`}
                className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/40 transition-all flex items-center gap-4 group"
              >
                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-slate-950 shrink-0">
                  <Image src={c.image} alt={c.name} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white group-hover:text-amber-400 transition-colors">
                    {c.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 line-clamp-1">{c.tagline}</p>
                  <span className="text-[10px] text-amber-400 font-semibold">{c.priceRange}</span>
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
