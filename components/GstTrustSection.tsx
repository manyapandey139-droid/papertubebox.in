'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ShieldCheck,
  Building,
  FileCheck,
  CheckCircle,
  ExternalLink,
  MapPin,
  X,
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/products';

export default function GstTrustSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section className="py-16 lg:py-20 bg-slate-900 text-white relative border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 rounded-3xl border-2 border-emerald-500/40 p-6 sm:p-10 shadow-2xl overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Official Verification Details */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 text-xs font-bold tracking-wide uppercase">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Government Verified B2B Manufacturer</span>
                </div>

                <div className="space-y-2">
                  <h2 className="text-3xl sm:text-4xl font-black text-white">
                    GST Registered &bull; <span className="text-emerald-400">100% Tax Compliant</span>
                  </h2>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    Partner directly with an authentic Indian packaging manufacturer. We issue valid GST invoices with 100% Input Tax Credit (ITC) pass-through for all domestic and corporate B2B orders.
                  </p>
                </div>

                {/* Registration Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="text-[10px] text-slate-400 uppercase font-semibold">GSTIN Registration No.</div>
                    <div className="text-base font-black text-amber-400 mt-0.5 tracking-wider font-mono">
                      {COMPANY_INFO.gstin}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="text-[10px] text-slate-400 uppercase font-semibold">Legal Enterprise Name</div>
                    <div className="text-sm font-bold text-white mt-0.5">{COMPANY_INFO.legalName}</div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 sm:col-span-2">
                    <div className="text-[10px] text-slate-400 uppercase font-semibold flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-amber-400" />
                      <span>Principal Manufacturing Facility Address</span>
                    </div>
                    <div className="text-xs font-semibold text-slate-200 mt-1">
                      {COMPANY_INFO.address.line1}, {COMPANY_INFO.address.locality}, {COMPANY_INFO.address.city}, {COMPANY_INFO.address.district}, {COMPANY_INFO.address.state} &bull; PIN {COMPANY_INFO.address.pincode}
                    </div>
                  </div>
                </div>

                {/* Trust Bullets */}
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-2">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>Official E-Way Bill Generated</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>Full ITC Credit for Buyers</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>Kanpur Factory Visit Welcome</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Preview of the Certificate Image */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center">
                <div
                  onClick={() => setModalOpen(true)}
                  className="relative w-64 sm:w-72 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-2 border-emerald-500/50 cursor-pointer group bg-white"
                >
                  <Image
                    src="/images/gst-certificate.jpg"
                    alt="Govt of India Form GST REG-06 Registration Certificate"
                    fill
                    className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/40 transition-colors flex items-center justify-center">
                    <span className="px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md text-xs font-bold text-white border border-emerald-500/50 flex items-center gap-1.5 shadow-lg group-hover:scale-105 transition-transform">
                      <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Click to View Full Certificate</span>
                    </span>
                  </div>
                </div>
                <div className="text-center mt-3">
                  <span className="text-[11px] font-semibold text-slate-400">
                    Form GST REG-06 &bull; Assistant Commissioner Kanpur Sector-23
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Certificate Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-2xl w-full max-h-[90vh] bg-slate-900 rounded-3xl border border-slate-700 shadow-2xl overflow-hidden flex flex-col">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span className="font-bold text-sm text-white">Government of India GST Registration Certificate</span>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto flex justify-center bg-white">
              <div className="relative w-full h-[650px]">
                <Image
                  src="/images/gst-certificate.jpg"
                  alt="Govt GST Registration Certificate Shamshad Enterprises"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
