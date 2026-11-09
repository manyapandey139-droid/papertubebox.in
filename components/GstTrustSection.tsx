'use client';

import React from 'react';
import {
  ShieldCheck,
  CheckCircle,
  MapPin,
  FileCheck2,
  Truck,
  Layers,
  Factory,
  Sparkles,
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/products';

export default function GstTrustSection() {
  return (
    <section id="factory-trust" className="py-16 bg-white text-slate-900 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-amber-50/40 via-white to-emerald-50/30 rounded-3xl border-2 border-slate-200 p-6 sm:p-10 shadow-lg overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: B2B Verified Manufacturer & Tax Invoicing */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-bold tracking-wide uppercase">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>Verified Direct B2B Manufacturer</span>
              </div>

              <div className="space-y-2">
                <h2 className="text-3xl sm:text-4xl font-black text-slate-950">
                  Direct Kanpur Manufacturing &bull;{' '}
                  <span className="text-emerald-700">100% Tax Invoiced</span>
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Partner directly with an authentic Indian manufacturing enterprise. We issue official GST tax invoices for all corporate orders, allowing registered businesses to claim 100% Input Tax Credit (ITC) with valid E-Way bill generation.
                </p>
              </div>

              {/* Manufacturing & Invoicing Advantages Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                    <FileCheck2 className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Valid GST Tax Invoices</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      100% ITC Input Tax Credit pass-through for registered business buyers.
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
                    <Truck className="w-5 h-5 text-blue-700" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">E-Way Bill Compliance</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Government E-Way bills generated for safe, dispute-free interstate transport.
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                    <Factory className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Kanpur Production Plant</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Direct factory rates on bulk orders with zero middleman commissions.
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center shrink-0">
                    <Layers className="w-5 h-5 text-purple-700" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Custom Die &amp; Diameter Tooling</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      60mm, 76mm, 83mm &amp; custom diameters with food-grade barrier foil lining.
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-2 font-semibold">
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>Official E-Way Bill Generated</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>Full ITC Credit for Buyers</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>Pan-India Bilty / LR Tracking</span>
                </div>
              </div>
            </div>

            {/* Right Column: Factory & Enterprise Trust Badge Card */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="w-full max-w-sm rounded-3xl bg-slate-900 text-white p-6 sm:p-8 shadow-xl border border-slate-800 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
                      <Factory className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white uppercase tracking-wider">Manufacturing Plant</div>
                      <div className="text-[11px] text-amber-400 font-medium">Kanpur Nagar, Uttar Pradesh</div>
                    </div>
                  </div>
                  <span className="text-[10px] px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                    Active Factory
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="flex items-start gap-2.5 text-slate-300">
                    <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white block">Plant Location:</strong>
                      {COMPANY_INFO.address.locality}, {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} - {COMPANY_INFO.address.pincode}
                    </span>
                  </div>

                  <div className="flex items-start gap-2.5 text-slate-300">
                    <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white block">Daily Production Capacity:</strong>
                      25,000+ Spiral Wound Cylindrical Tubes &amp; Composite Canisters
                    </span>
                  </div>

                  <div className="flex items-start gap-2.5 text-slate-300">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white block">Quality Standard:</strong>
                      High-tensile multi-ply rigid board &bull; 2.0mm crush-resistant wall
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-400 text-[11px]">Factory Direct Sales:</span>
                  <a
                    href="https://wa.me/917007832410?text=Namaste%20Kabir%20ji!%20I%20would%20like%20to%20inquire%20about%20direct%20factory%20rates%20for%20paper%20tube%20packaging."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1"
                  >
                    <span>Chat with Kabir &rarr;</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
