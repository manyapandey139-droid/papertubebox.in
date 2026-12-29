'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Eye,
  MessageSquare,
  Maximize2,
  ShieldCheck,
  Scale,
  Ruler,
  Box,
  ShoppingBag,
} from 'lucide-react';
import { COLOR_SPEC_TUBES, COMPANY_INFO } from '@/data/products';
import { useCart } from '@/contexts/CartContext';

export default function ColorSpecShowcase() {
  const [selectedTube, setSelectedTube] = useState(COLOR_SPEC_TUBES[0]);
  const { addToCart } = useCart();

  return (
    <section className="py-16 lg:py-24 bg-slate-50 text-slate-900 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider border border-emerald-300">
            <Eye className="w-3.5 h-3.5 text-emerald-700" />
            <span>Interactive Color Swatches &amp; Engineering Blueprints</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950">
            10 Matte Lamination <span className="gold-gradient-text">Color Finishes</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Inspect our standard 60mm &times; 150mm (6-inch) cylinder packaging specification. Click on any color swatch below to view its multi-angle blueprint card.
          </p>
        </div>

        {/* Color Swatch Picker Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-10 max-w-4xl mx-auto">
          {COLOR_SPEC_TUBES.map((tube) => {
            const isSelected = selectedTube.id === tube.id;
            return (
              <button
                key={tube.id}
                onClick={() => setSelectedTube(tube)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-white border-2 border-amber-600 text-slate-950 shadow-md scale-105'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full shadow-inner border border-slate-300 shrink-0"
                  style={{ backgroundColor: tube.bgHex }}
                />
                <span>{tube.colorCode}</span>
                {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />}
              </button>
            );
          })}
        </div>

        {/* Selected Spec Card Display */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden p-6 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Original Clean Spec Image */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-md aspect-[3/4] sm:aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden shadow-md border border-slate-200 bg-white group">
                <Image
                  src={selectedTube.image}
                  alt={`${selectedTube.name} Specification Card`}
                  fill
                  className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                  priority
                />
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-lg border border-slate-200 text-[11px] font-bold text-amber-800 shadow-sm">
                  {selectedTube.finish}
                </div>
              </div>
            </div>

            {/* Right: Technical Blueprint & Specification Breakdown */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-800 mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Certified Dimensions &bull; PTB Standard</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-950">{selectedTube.name}</h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Engineered with 2.0 mm high-tensile rigid kraft board, seamless telescoping lid, and water-based matte lamination.
                </p>
              </div>

              {/* Dimension Metrics Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <Ruler className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] text-slate-500 uppercase font-bold">Height</div>
                    <div className="text-sm font-bold text-slate-900">{selectedTube.height}</div>
                    <div className="text-[10px] text-slate-400">150 mm standard length</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <Maximize2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] text-slate-500 uppercase font-bold">Inner Diameter</div>
                    <div className="text-sm font-bold text-slate-900">{selectedTube.innerDiameter}</div>
                    <div className="text-[10px] text-slate-400">Outer: {selectedTube.outerDiameter}</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <Box className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] text-slate-500 uppercase font-bold">Capacity</div>
                    <div className="text-sm font-bold text-slate-900">{selectedTube.capacity}</div>
                    <div className="text-[10px] text-slate-400">Standard Dhoop Sticks</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <Scale className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] text-slate-500 uppercase font-bold">Net Weight</div>
                    <div className="text-sm font-bold text-slate-900">{selectedTube.netWeight}</div>
                    <div className="text-[10px] text-slate-400">Tare: ~35 grams</div>
                  </div>
                </div>
              </div>

              {/* Best Used For Tags */}
              <div className="space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Ideal Applications:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedTube.bestFor.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions: Add 5,000 Pcs MOQ to Cart or WhatsApp Kabir */}
              <div className="space-y-2.5 pt-3 border-t border-slate-100">
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() =>
                      addToCart({
                        id: `sample-${selectedTube.id}`,
                        name: `${selectedTube.name} Spec Tube`,
                        size: '60mm Dia x 6" Height',
                        quantity: 5000,
                        minMoq: 5000,
                        unitPrice: 10,
                        image: selectedTube.image,
                        finish: selectedTube.finish,
                        lid: 'Rolled Paper Lid',
                      })
                    }
                    className="flex-1 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add 5,000 Pcs MOQ to Cart (₹50,000)</span>
                  </button>

                  <a
                    href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                      `Hello Kabir, I want to inquire about the ${selectedTube.name} (60mm x 150mm) colored matte tube (MOQ 5,000 pcs or smaller trial lot).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 px-6 rounded-xl font-bold text-xs text-emerald-800 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-700" />
                    <span>WhatsApp Kabir (7007832410)</span>
                  </a>
                </div>
                <p className="text-[11px] text-slate-600 font-medium">
                  Standard MOQ for colored matte/velvet tubes is <strong>5,000 pcs</strong>. Need fewer than 5,000 pcs?{' '}
                  <a
                    href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                      `Hello Kabir, I need fewer than 5,000 pcs of ${selectedTube.name}. Please assist.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 font-bold hover:underline"
                  >
                    Please WhatsApp us on +91 7007832410
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
