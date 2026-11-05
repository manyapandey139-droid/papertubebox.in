'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ShieldCheck,
  Building,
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
      <section className="py-16 bg-white text-slate-900 relative border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-emerald-50/50 via-white to-amber-50/30 rounded-3xl border-2 border-emerald-400 p-6 sm:p-10 shadow-lg overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Official Verification Details */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-bold tracking-wide uppercase">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  <span>Government Verified B2B Manufacturer</span>
                </div>

                <div className="space-y-2">
                  <h2 className="text-3xl sm:text-4xl font-black text-slate-950">
                    GST Registered &bull; <span className="text-emerald-700">100% Tax Compliant</span>
                  </h2>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Partner directly with an authentic Indian manufacturing enterprise. We issue valid GST tax invoices with 100% Input Tax Credit (ITC) pass-through for all corporate B2B orders.
                  </p>
                </div>

                {/* Registration Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
                    <div className="text-[10px] text-slate-500 uppercase font-bold">GSTIN Registration No.</div>
                    <div className="text-base font-black text-slate-900 mt-0.5 tracking-wider font-mono">
                      {COMPANY_INFO.gstin}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
                    <div className="text-[10px] text-slate-500 uppercase font-bold">Legal Enterprise Name</div>
                    <div className="text-sm font-black text-slate-900 mt-0.5">{COMPANY_INFO.legalName}</div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm sm:col-span-2">
                    <div className="text-[10px] text-slate-500 uppercase font-bold flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-amber-600" />
                      <span>Principal Manufacturing Facility Address</span>
                    </div>
                    <div className="text-xs font-bold text-slate-800 mt-1">
                      {COMPANY_INFO.address.line1}, {COMPANY_INFO.address.locality}, {COMPANY_INFO.address.city}, {COMPANY_INFO.address.district}, {COMPANY_INFO.address.state} &bull; PIN {COMPANY_INFO.address.pincode}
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
                    <span>Kanpur Factory Visit Welcome</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Preview of Certificate */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center">
                <div
                  onClick={() => setModalOpen(true)}
                  className="relative w-64 sm:w-72 aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border-2 border-emerald-400 cursor-pointer group bg-white"
                >
                  <Image
                    src="/images/gst-certificate.jpg"
                    alt="Govt of India Form GST REG-06 Registration Certificate"
                    fill
                    className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/30 transition-colors flex items-center justify-center">
                    <span className="px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur-md text-xs font-bold text-slate-900 border border-slate-200 flex items-center gap-1.5 shadow-lg group-hover:scale-105 transition-transform">
                      <ExternalLink className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Click to View Full Certificate</span>
                    </span>
                  </div>
                </div>
                <div className="text-center mt-3">
                  <span className="text-[11px] font-bold text-slate-500">
                    Form GST REG-06 &bull; Kanpur Sector-23
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative max-w-2xl w-full max-h-[90vh] bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-700" />
                <span className="font-bold text-sm text-slate-900">Government of India GST Certificate</span>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300"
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
