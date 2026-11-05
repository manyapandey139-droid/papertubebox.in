'use client';

import React from 'react';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import GstTrustSection from '@/components/GstTrustSection';
import { COMPANY_INFO, TEAM_CONTACTS } from '@/data/products';
import {
  Factory,
  ShieldCheck,
  Leaf,
  Award,
  Users,
  MapPin,
  CheckCircle,
} from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-slate-900 border-b border-slate-800 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
            <Factory className="w-3.5 h-3.5 text-amber-400" />
            <span>Industrial Heritage &bull; Kanpur Manufacturing</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white">
            About <span className="gold-gradient-text">Shamshad Enterprises &amp; Co.</span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            Pioneering premium, sustainable cylindrical paperboard packaging in India. Operating from the industrial heart of Uttar Pradesh to serve brands nationwide.
          </p>
        </div>
      </section>

      {/* Story & Heritage */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-black uppercase tracking-widest text-amber-400">
              Our Manufacturing Heritage
            </span>
            <h2 className="text-3xl font-black text-white">
              From Industrial Paper Cores to Luxury Retail Canisters
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              <strong>Shamshad Enterprises &amp; Co.</strong> (operating digitally as <strong>Paper Tube Box.in</strong>) was founded with a singular mission: to provide Indian businesses with high-precision, rigid paper packaging that outperforms plastic containers in both shelf luxury and environmental stewardship.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              Based at <strong>Machhariya Road, Mauja Budhpur, Kanpur</strong>, our manufacturing plant combines automated multi-ply spiral winding machinery with precision automated cutters, food-grade foil lining laminators, and airtight lid curling presses.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="text-2xl font-black text-amber-400">10M+</div>
                <div className="text-xs text-slate-400 mt-1">Cylinders Produced</div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="text-2xl font-black text-emerald-400">1,200+</div>
                <div className="text-xs text-slate-400 mt-1">Active B2B Clients</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
              <Image
                src="/images/logo-shamshad.jpg"
                alt="Shamshad Paper Core & Tube Full Packaging Solution"
                fill
                className="object-contain p-6 bg-white"
              />
            </div>
            <div className="mt-3 text-center text-xs text-slate-400">
              The iconic Shamshad insignia representing Indian architectural heritage and sustainable spiral cores.
            </div>
          </div>
        </div>
      </section>

      {/* Official GST Registration Showcase */}
      <GstTrustSection />

      {/* Leadership Team */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
            Dedicated Management
          </span>
          <h2 className="text-3xl font-black text-white mt-1">Our Leadership &amp; Logistics Team</h2>
          <p className="text-xs text-slate-400 mt-2">
            Directly reachable personnel to ensure your orders run smoothly from production to delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TEAM_CONTACTS.map((t, idx) => (
            <div
              key={idx}
              className="bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-3 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-slate-950 border border-amber-500/40 text-amber-400 font-black text-xl flex items-center justify-center mx-auto">
                {t.name.split(' ').slice(-1)[0][0]}
              </div>
              <div>
                <h4 className="text-lg font-bold text-white">{t.name}</h4>
                <div className="text-xs text-amber-400 font-semibold mt-0.5">{t.role}</div>
              </div>
              <div className="pt-3 border-t border-slate-800 text-xs text-slate-300">
                Direct: <span className="text-white font-bold">{t.phone}</span>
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
