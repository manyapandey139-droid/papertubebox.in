'use client';

import React from 'react';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import GstTrustSection from '@/components/GstTrustSection';
import { COMPANY_INFO, TEAM_CONTACTS } from '@/data/products';
import { Factory, ShieldCheck, Phone, MessageSquare } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-slate-50 border-b border-slate-200 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider border border-amber-300">
            <Factory className="w-3.5 h-3.5 text-amber-700" />
            <span>Kanpur Manufacturing Facility</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-950">
            About <span className="gold-gradient-text">SHAMSHAD ENTERPRISES</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Pioneering premium, sustainable cylindrical paperboard packaging in India. Operating from the industrial core of Kanpur, Uttar Pradesh to serve brands nationwide.
          </p>
        </div>
      </section>

      {/* Story & Heritage */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-black uppercase tracking-widest text-amber-700">
              Our Manufacturing Heritage
            </span>
            <h2 className="text-3xl font-black text-slate-950">
              From Industrial Paper Cores to Luxury Composite Canisters
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              <strong>SHAMSHAD ENTERPRISES</strong> was founded with a clear objective: to provide Indian FMCG, incense, tea, dry fruit, and cosmetic brands with high-precision rigid cylindrical paper containers that outperform plastic jars in both luxury aesthetics and environmental sustainability.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              Located at <strong>Aaraji No - 1118, Machhariya Road, Mauja Budhpur, Kanpur</strong>, our manufacturing plant combines automated spiral winding machinery with precision automated cutters, food-grade foil barrier laminators, and airtight lid curling presses.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-2xl font-black text-amber-700">10M+</div>
                <div className="text-xs text-slate-500 mt-1">Cylinders Produced</div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-2xl font-black text-emerald-700">1,200+</div>
                <div className="text-xs text-slate-500 mt-1">Active B2B Clients</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative flex flex-col items-center">
            <div className="relative w-full max-w-md aspect-[4/3] rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-xl">
              <Image
                src="/images/logo-shamshad.jpg"
                alt="Shamshad Paper Core & Tube Official Logo"
                fill
                className="object-contain p-6"
              />
            </div>
            <div className="mt-3 text-center text-xs text-slate-500">
              Official insignia of Shamshad Enterprises &bull; Kanpur, Uttar Pradesh
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing & B2B Invoicing */}
      <GstTrustSection />

      {/* Leadership Team */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
            Dedicated Personnel
          </span>
          <h2 className="text-3xl font-black text-slate-950 mt-1">Management &amp; Logistics Team</h2>
          <p className="text-xs text-slate-500 mt-2">
            Directly reachable officers to ensure prompt communication from sample prototyping to factory dispatch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {TEAM_CONTACTS.map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-md space-y-4 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-amber-50 border-2 border-amber-300 text-amber-800 font-black text-xl flex items-center justify-center mx-auto">
                {t.name[0]}
              </div>
              <div>
                <h4 className="text-xl font-black text-slate-900">{t.name}</h4>
                <div className="text-xs text-amber-700 font-bold mt-0.5">{t.role}</div>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-center gap-3">
                <a
                  href={`tel:${t.phone}`}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-700" />
                  <span>{t.phone}</span>
                </a>
                <a
                  href={`https://wa.me/${t.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-700" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
