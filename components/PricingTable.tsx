'use client';

import React, { useState } from 'react';
import {
  Tag,
  Check,
  Download,
  MessageSquare,
  ShieldCheck,
  Layers,
  Sparkles,
  Info,
} from 'lucide-react';
import {
  PLAIN_PRICING_TIERS,
  SIZE_WISE_PLAIN_PRICING,
  ALUMINUM_COATED_SERIES,
  COMPANY_INFO,
} from '@/data/products';

export default function PricingTable() {
  const [activeTab, setActiveTab] = useState<'capacity' | 'sizewise' | 'aluminum'>('capacity');

  return (
    <section id="pricing" className="py-16 lg:py-24 bg-slate-900 text-white relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
            <Tag className="w-3.5 h-3.5 text-amber-400" />
            <span>100% Transparent Factory Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            Standard Rate Card &amp; <span className="gold-gradient-text">MOQ Matrix</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            No hidden intermediary markups. Direct manufacturer rates from our Kanpur facility for both plain kraft stock and customized offset-printed packaging.
          </p>
        </div>

        {/* Pricing Sub-tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1 rounded-2xl bg-slate-950 border border-slate-800">
            <button
              onClick={() => setActiveTab('capacity')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'capacity'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Capacity-Wise (Plain vs Printed)
            </button>
            <button
              onClick={() => setActiveTab('sizewise')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'sizewise'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              65mm Size-Wise (Plain)
            </button>
            <button
              onClick={() => setActiveTab('aluminum')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'aluminum'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Aluminium Coated Series
            </button>
          </div>
        </div>

        {/* Tab 1: Capacity-Wise (Plain vs Custom Printed) */}
        {activeTab === 'capacity' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Plain Paper Tube Box Column */}
              <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
                <div className="border-b border-slate-800 pb-4">
                  <div className="inline-block px-3 py-1 rounded-lg text-xs font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20 mb-2">
                    Plain Kraft / Solid Colors
                  </div>
                  <h3 className="text-2xl font-black text-white">PLAIN PAPER TUBE BOXES</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Ready stock tubes in classic brown kraft, white, or stock solid colors. Ideal for fast launch and smaller batch orders.
                  </p>
                </div>

                <div className="space-y-3">
                  {PLAIN_PRICING_TIERS.map((tier, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800/80 flex items-center justify-between hover:border-slate-700 transition-colors"
                    >
                      <div>
                        <div className="text-base font-bold text-white">{tier.capacity}</div>
                        <div className="text-xs text-slate-400">MOQ: {tier.plainMoq}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-black text-amber-400">₹{tier.plainPrice.toFixed(2)}</div>
                        <div className="text-[10px] text-slate-500">/ piece</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="text-[11px] text-slate-500 bg-slate-900 p-3 rounded-xl border border-slate-800">
                  * Prices mentioned above are for standard plain paper tube boxes. GST (18%) and transportation extra at actuals.
                </div>
              </div>

              {/* Custom Printed / Branded Column */}
              <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border-2 border-amber-500/50 shadow-2xl space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-amber-500 text-slate-950 font-black text-[10px] uppercase tracking-widest px-4 py-1 rounded-bl-xl shadow-md">
                  High Shelf-Appeal
                </div>

                <div className="border-b border-slate-800 pb-4">
                  <div className="inline-block px-3 py-1 rounded-lg text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 mb-2">
                    Full Color CMYK / Brand Customized
                  </div>
                  <h3 className="text-2xl font-black text-white">CUSTOM PRINTED BOXES</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Custom printing available for your brand name, logo, custom artwork, barcode, and product nutritional information.
                  </p>
                </div>

                <div className="space-y-3">
                  {PLAIN_PRICING_TIERS.map((tier, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-slate-900/90 border border-amber-500/20 flex items-center justify-between hover:border-amber-500/40 transition-colors"
                    >
                      <div>
                        <div className="text-base font-bold text-white">{tier.capacity}</div>
                        <div className="text-xs text-amber-400">MOQ: {tier.printedMoq}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-black text-white">₹{tier.printedPrice.toFixed(2)}</div>
                        <div className="text-[10px] text-slate-400">/ piece</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Free digital 3D proof &amp; die-line template provided after order confirmation!</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Size-Wise Plain Pricing (65mm Diameter) */}
        {activeTab === 'sizewise' && (
          <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  Precision Spiral Wound Core
                </span>
                <h3 className="text-2xl font-black text-white">65 MM Diameter Plain Pricing</h3>
                <p className="text-xs text-slate-400 mt-0.5">Core Thickness: 2.0 MM Rigid Kraft Board</p>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300">
                Outer Dia: ~69 mm &bull; Inner Dia: 65 mm
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-xs text-slate-400 uppercase">
                    <th className="py-3 px-4">Size (Diameter &times; Height)</th>
                    <th className="py-3 px-4">Core Thickness</th>
                    <th className="py-3 px-4">Ideal For</th>
                    <th className="py-3 px-4 text-right">Price / Piece</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {SIZE_WISE_PLAIN_PRICING.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-900/60 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-white">{item.size}</td>
                      <td className="py-3.5 px-4 text-slate-400">{item.coreThickness}</td>
                      <td className="py-3.5 px-4 text-xs text-amber-300">
                        {idx === 0
                          ? '100g Spices / Short Incense'
                          : idx === 1
                          ? '150g Teas / Herbal Powders'
                          : idx === 2
                          ? '200g Dry Fruits / Biscuits'
                          : idx === 3
                          ? '250g Makhana / Cookies'
                          : '45 Pcs Dhoopbatti / Tall Agarbatti'}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <span className="text-xl font-black text-amber-400">₹{item.price.toFixed(0)}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Aluminium Coated Series */}
        {activeTab === 'aluminum' && (
          <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl max-w-5xl mx-auto space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Food-Grade Freshness Protection
              </span>
              <h3 className="text-2xl font-black text-white">
                ALUMINIUM COATED TUBE BOXES (Khazoor, Dry Fruit, Namkeen &amp; Chips)
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Inner Aluminium Coated &bull; With Labelling &bull; Easy Open (EoE) Pull Tab or Reusable PP Plastic Lid
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ALUMINUM_COATED_SERIES.map((series) => (
                <div key={series.seriesId} className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-base font-black text-amber-400">{series.innerDiameter}</span>
                    <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded font-bold">
                      Aroma &amp; Oil Lock
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {series.items.map((it, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between text-xs"
                      >
                        <div>
                          <div className="font-bold text-white">{it.size}</div>
                          <div className="text-slate-400 mt-0.5">{it.suitableFor}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-slate-300">MOQ</div>
                          <div className="text-amber-400 font-bold">{it.moq}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Order Contact Strip */}
        <div className="mt-10 p-5 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              ₹
            </div>
            <div>
              <div className="text-sm font-bold text-white">Need a Custom Size Not Listed in the Table?</div>
              <div className="text-xs text-slate-400">
                We manufacture custom dies for any height up to 1,500 mm.
              </div>
            </div>
          </div>
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
              'Hello Mr. Deepak Tiwari, I need a custom quote for a custom paper tube size not listed on the standard price sheet.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>WhatsApp Mr. Deepak Tiwari (+91 9506180203)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
