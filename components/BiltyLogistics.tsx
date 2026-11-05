'use client';

import React from 'react';
import {
  Truck,
  Phone,
  MessageSquare,
  ShieldCheck,
  PackageCheck,
  MapPin,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { TEAM_CONTACTS, COMPANY_INFO } from '@/data/products';

export default function BiltyLogistics() {
  return (
    <section id="logistics" className="py-16 lg:py-24 bg-slate-950 text-white relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/15 text-blue-300 text-xs font-bold uppercase tracking-wider border border-blue-500/30">
            <Truck className="w-3.5 h-3.5 text-blue-400" />
            <span>Pan-India Supply Chain</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            Transportation &amp; <span className="gold-gradient-text">Bilty Support</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Located at the industrial freight crossroads of Kanpur, Uttar Pradesh. We manage end-to-end packing, palletization, and same-day Bilty dispatch across all 28 states.
          </p>
        </div>

        {/* 3 Step Logistics Process */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-slate-900/80 rounded-2xl p-6 border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 font-black text-sm flex items-center justify-center">
              01
            </div>
            <h3 className="text-base font-bold text-white">Moisture-Proof Wooden Palletizing</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every carton of paper tubes is stretch-wrapped in heavy industrial polythene to prevent rain, humidity, or in-transit edge crushing.
            </p>
          </div>

          <div className="bg-slate-900/80 rounded-2xl p-6 border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 font-black text-sm flex items-center justify-center">
              02
            </div>
            <h3 className="text-base font-bold text-white">Same-Day Bilty (LR) Generation</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Immediate transport receipt (Bilty/LR number) shared via WhatsApp alongside driver phone and vehicle number within 2 hours of loading.
            </p>
          </div>

          <div className="bg-slate-900/80 rounded-2xl p-6 border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 font-black text-sm flex items-center justify-center">
              03
            </div>
            <h3 className="text-base font-bold text-white">Doorstep or Transport Godown Delivery</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Flexible delivery options through leading national carriers (VRL, TCI, Safechem, Delhivery) or your preferred local transporter.
            </p>
          </div>
        </div>

        {/* Dedicated Team Cards (Direct from client brochure!) */}
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Direct Contact Roster
              </span>
              <h3 className="text-2xl font-black text-white">Dedicated Dispatch &amp; Sales Officers</h3>
            </div>
            <div className="text-xs text-slate-400">
              Kanpur Manufacturing Hub &bull; Machhariya Road
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_CONTACTS.map((officer, idx) => (
              <div
                key={idx}
                className="bg-slate-950 rounded-2xl p-5 border border-slate-800 hover:border-slate-700 transition-colors space-y-4"
              >
                <div>
                  <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                    {officer.role}
                  </div>
                  <h4 className="text-xl font-bold text-white mt-1">{officer.name}</h4>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-800/80">
                  <a
                    href={`tel:${officer.phone}`}
                    className="flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-amber-400" />
                    <span>{officer.phone}</span>
                  </a>
                  <a
                    href={`https://wa.me/${officer.whatsapp}?text=${encodeURIComponent(
                      `Hello ${officer.name}, I need assistance regarding paper tube packaging and logistics.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                    <span>WhatsApp Directly</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
