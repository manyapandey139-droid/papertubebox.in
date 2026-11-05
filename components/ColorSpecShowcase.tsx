'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Sparkles,
  Eye,
  CheckCircle,
  MessageSquare,
  Maximize2,
  Layers,
  ShieldCheck,
  Scale,
  Ruler,
  Box,
} from 'lucide-react';
import { COLOR_SPEC_TUBES, COMPANY_INFO } from '@/data/products';

export default function ColorSpecShowcase() {
  const [selectedTube, setSelectedTube] = useState(COLOR_SPEC_TUBES[0]);

  return (
    <section className="py-16 lg:py-24 bg-slate-950 text-white relative overflow-hidden border-b border-slate-800">
      {/* Decorative background glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-bold uppercase tracking-wider border border-emerald-500/30">
            <Eye className="w-3.5 h-3.5 text-emerald-400" />
            <span>Interactive Color Swatch &amp; Blueprint Specs</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            10 Matte Lamination <span className="gold-gradient-text">Color Finishes</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Inspect our standard 60mm &times; 150mm (6-inch) cylinder packaging specification. Click on any color swatch below to view its high-definition multi-angle engineering card.
          </p>
        </div>

        {/* Color Swatch Picker Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 max-w-4xl mx-auto">
          {COLOR_SPEC_TUBES.map((tube) => {
            const isSelected = selectedTube.id === tube.id;
            return (
              <button
                key={tube.id}
                onClick={() => setSelectedTube(tube)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-slate-800 border-2 border-amber-400 text-white shadow-lg shadow-amber-500/20 scale-105'
                    : 'bg-slate-900/90 border border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full shadow-inner border border-white/20 shrink-0"
                  style={{ backgroundColor: tube.bgHex }}
                />
                <span>{tube.colorCode}</span>
                {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />}
              </button>
            );
          })}
        </div>

        {/* Selected Spec Card Display */}
        <div className="bg-slate-900/90 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden p-6 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: High-res Original Specification Image */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-md aspect-[3/4] sm:aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-slate-800 bg-white group">
                <Image
                  src={selectedTube.image}
                  alt={`${selectedTube.name} Specification Card`}
                  fill
                  className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                  priority
                />
                <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-lg border border-slate-700 text-[11px] font-bold text-amber-300">
                  {selectedTube.finish}
                </div>
              </div>
            </div>

            {/* Right: Technical Blueprint & Specification Breakdown */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-400 mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Certified Dimensions &bull; Shamshad Standard</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">{selectedTube.name}</h3>
                <p className="text-sm text-slate-400 mt-1">
                  Engineered with 2mm high-tensile rigid kraft board, seamless telescoping lid, and water-based matte lamination.
                </p>
              </div>

              {/* Dimension Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-start gap-3">
                  <Ruler className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[11px] text-slate-400 uppercase font-semibold">Height</div>
                    <div className="text-base font-bold text-white">{selectedTube.height}</div>
                    <div className="text-[10px] text-slate-500">150 mm standard length</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-start gap-3">
                  <Maximize2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[11px] text-slate-400 uppercase font-semibold">Inner Diameter</div>
                    <div className="text-base font-bold text-white">{selectedTube.innerDiameter}</div>
                    <div className="text-[10px] text-slate-500">Outer Dia: {selectedTube.outerDiameter}</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-start gap-3">
                  <Box className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[11px] text-slate-400 uppercase font-semibold">Capacity</div>
                    <div className="text-base font-bold text-white">{selectedTube.capacity}</div>
                    <div className="text-[10px] text-slate-500">Standard Dhoopbatti Sticks</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-start gap-3">
                  <Scale className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[11px] text-slate-400 uppercase font-semibold">Net Weight</div>
                    <div className="text-base font-bold text-white">{selectedTube.netWeight}</div>
                    <div className="text-[10px] text-slate-500">Tare: ~35 grams</div>
                  </div>
                </div>
              </div>

              {/* Best Used For Tags */}
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Ideal Industries &amp; Applications:
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedTube.bestFor.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-950 border border-slate-800 text-slate-300"
                    >
                      &bull; {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* 4 Multi-angle Views Callout */}
              <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-400 flex items-center justify-between">
                <span>Multi-Angle Inspection:</span>
                <span className="font-semibold text-amber-400">Front View &bull; Inside View &bull; Top Lid &bull; Bottom View</span>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                    `Hello Mr. Deepak Tiwari, I want to order a physical sample of the ${selectedTube.name} (60mm x 150mm) spec tube.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 hover:from-amber-300 hover:to-amber-500 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-slate-950" />
                  <span>Request {selectedTube.colorCode} Sample on WhatsApp</span>
                </a>

                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                    `Hello, please send me the complete physical color swatch swatchbook for all 10 shades.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all cursor-pointer"
                >
                  <span>Order All 10 Swatch Box</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
