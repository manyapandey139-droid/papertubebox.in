'use client';

import React from 'react';
import {
  Truck,
  Phone,
  MessageSquare,
  ShieldCheck,
  PackageCheck,
  MapPin,
} from 'lucide-react';
import { TEAM_CONTACTS, COMPANY_INFO } from '@/data/products';

export default function BiltyLogistics() {
  return (
    <section id="logistics" className="py-16 lg:py-24 bg-slate-50 text-slate-900 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider border border-blue-300">
            <Truck className="w-3.5 h-3.5 text-blue-700" />
            <span>Pan-India Supply Chain</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950">
            Transportation &amp; <span className="gold-gradient-text">Bilty Support</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Located at the industrial freight crossroads of Kanpur, Uttar Pradesh. We manage end-to-end packing, palletization, and same-day Bilty dispatch across all 28 states.
          </p>
        </div>

        {/* 3 Step Logistics Process */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 font-black text-sm flex items-center justify-center">
              01
            </div>
            <h3 className="text-base font-bold text-slate-900">Moisture-Proof Pallet Packing</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Every carton of paper tubes is stretch-wrapped in heavy industrial polythene to prevent moisture, rain, or in-transit edge crushing.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 font-black text-sm flex items-center justify-center">
              02
            </div>
            <h3 className="text-base font-bold text-slate-900">Same-Day Bilty (LR) Generation</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Immediate transport receipt (Bilty/LR number) shared via WhatsApp alongside driver phone and vehicle number upon loading.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 font-black text-sm flex items-center justify-center">
              03
            </div>
            <h3 className="text-base font-bold text-slate-900">Doorstep or Godown Delivery</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Flexible delivery options through leading national carriers (VRL, TCI, Safechem, Delhivery) or your preferred local transporter.
            </p>
          </div>
        </div>

        {/* Dedicated Team Cards (Only Kabir & Noor Alam - Aditya Mathur completely removed) */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-lg space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                Direct Contact Team
              </span>
              <h3 className="text-2xl font-black text-slate-900">Shamshad Enterprises Key Officers</h3>
            </div>
            <div className="text-xs font-semibold text-slate-500">
              Machhariya Road, Mauja Budhpur, Kanpur Nagar (UP)
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {TEAM_CONTACTS.map((officer, idx) => (
              <div
                key={idx}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-amber-400 transition-colors space-y-4"
              >
                <div>
                  <div className="text-xs font-bold text-amber-800 uppercase tracking-wider">
                    {officer.role}
                  </div>
                  <h4 className="text-xl font-black text-slate-900 mt-1">{officer.name}</h4>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-200">
                  <a
                    href={`tel:${officer.phone}`}
                    className="flex items-center gap-2 text-xs font-bold text-slate-800 hover:text-amber-700 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-amber-600" />
                    <span>Call: {officer.phone}</span>
                  </a>
                  <a
                    href={`https://wa.me/${officer.whatsapp}?text=${encodeURIComponent(
                      `Hello ${officer.name}, I need assistance regarding paper tube packaging and bilty logistics.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs font-bold text-emerald-800 hover:text-emerald-900 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    <span>WhatsApp {officer.name} Directly</span>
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
