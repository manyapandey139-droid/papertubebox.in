'use client';

import React, { useState } from 'react';
import {
  Tag,
  Check,
  MessageSquare,
  Sparkles,
  ShoppingBag,
} from 'lucide-react';
import {
  PLAIN_PRICING_TIERS,
  SIZE_WISE_PLAIN_PRICING,
  ALUMINUM_COATED_SERIES,
  COMPANY_INFO,
} from '@/data/products';
import { useCart } from '@/contexts/CartContext';

export default function PricingTable() {
  const [activeTab, setActiveTab] = useState<'capacity' | 'sizewise' | 'aluminum'>('capacity');
  const { addToCart } = useCart();

  return (
    <section id="pricing" className="py-16 lg:py-24 bg-slate-50 text-slate-900 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider border border-amber-300">
            <Tag className="w-3.5 h-3.5 text-amber-700" />
            <span>100% Transparent Factory Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950">
            Standard Rate Card &amp; <span className="gold-gradient-text">MOQ Guidelines</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Direct manufacturer rates from our Kanpur facility. Standard MOQ 500 Pcs for custom printing with direct online add-to-cart.
          </p>
        </div>

        {/* Pricing Sub-tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <button
              onClick={() => setActiveTab('capacity')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'capacity'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Capacity-Wise (Customized Rates)
            </button>
            <button
              onClick={() => setActiveTab('sizewise')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'sizewise'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              65mm Size-Wise (Plain)
            </button>
            <button
              onClick={() => setActiveTab('aluminum')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'aluminum'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Aluminium Coated (EoE) Series
            </button>
          </div>
        </div>

        {/* Tab 1: Capacity-Wise (Plain vs Custom Printed) */}
        {activeTab === 'capacity' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Plain Paper Tube Box Column */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <div className="inline-block px-3 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 border border-slate-200 mb-2">
                  Plain Kraft / Solid Colors
                </div>
                <h3 className="text-2xl font-black text-slate-900">PLAIN PAPER TUBE BOXES</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Ready stock tubes in classic brown kraft, white, or stock solid colors.
                </p>
              </div>

              <div className="space-y-3">
                {PLAIN_PRICING_TIERS.map((tier, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between hover:border-slate-300 transition-colors"
                  >
                    <div>
                      <div className="text-base font-bold text-slate-900">{tier.capacity}</div>
                      <div className="text-xs text-slate-500">MOQ: {tier.plainMoq}</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-2xl font-black text-slate-900">₹{tier.plainPrice.toFixed(2)}</div>
                        <div className="text-[10px] text-slate-400">/ piece</div>
                      </div>
                      <button
                        onClick={() =>
                          addToCart({
                            id: `plain-${tier.capacity}`,
                            name: `Plain Tube (${tier.capacity})`,
                            size: `${tier.capacity} Plain Kraft`,
                            quantity: 500,
                            unitPrice: tier.plainPrice,
                            image: '/images/tube-kraft-branded.jpg',
                            finish: 'Plain Natural Kraft',
                          })
                        }
                        className="p-2.5 rounded-xl bg-amber-600 text-white hover:bg-amber-700 shadow-sm cursor-pointer"
                        title="Add 500 Pcs to Cart"
                      >
                        <ShoppingBag className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-[11px] text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-200">
                * Prices are for plain tubes. GST (18%) and transport bilty extra at actuals.
              </div>
            </div>

            {/* Custom Printed / Branded Column - Updated Price per User Request */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-500 shadow-xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-amber-600 text-white font-black text-[10px] uppercase tracking-widest px-4 py-1 rounded-bl-xl shadow-sm">
                Custom Printed &bull; MOQ 500 Pcs
              </div>

              <div className="border-b border-slate-100 pb-4">
                <div className="inline-block px-3 py-1 rounded-lg text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300 mb-2">
                  Brand Customized &bull; Full CMYK Offset
                </div>
                <h3 className="text-2xl font-black text-slate-900">CUSTOM PRINTED BOXES</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Custom printing for brand logo, artwork, and product details with standard 500 pcs MOQ.
                </p>
              </div>

              <div className="space-y-3">
                {PLAIN_PRICING_TIERS.map((tier, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-amber-50/50 border border-amber-300 flex items-center justify-between hover:border-amber-400 transition-colors"
                  >
                    <div>
                      <div className="text-base font-bold text-slate-900">{tier.capacity}</div>
                      <div className="text-xs text-amber-800 font-bold">MOQ: 500 Pcs</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-2xl font-black text-amber-800">₹{tier.printedPrice.toFixed(2)}</div>
                        <div className="text-[10px] text-slate-500">/ piece</div>
                      </div>
                      <button
                        onClick={() =>
                          addToCart({
                            id: `custom-${tier.capacity}`,
                            name: `Custom Printed Tube (${tier.capacity})`,
                            size: `${tier.capacity} Custom Branded`,
                            quantity: 500,
                            unitPrice: tier.printedPrice,
                            image: '/images/product-dual-canisters.jpg',
                            finish: 'Full CMYK Custom Print',
                            lid: 'Gold Metal or EoE Lid',
                          })
                        }
                        className="p-2.5 rounded-xl bg-amber-600 text-white hover:bg-amber-700 shadow-sm cursor-pointer"
                        title="Add 500 Pcs to Cart"
                      >
                        <ShoppingBag className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-2xl bg-amber-100/60 border border-amber-300 text-xs text-amber-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Free digital 3D mockup &amp; dieline setup provided with all 500+ pcs orders!</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Size-Wise Plain Pricing */}
        {activeTab === 'sizewise' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                  Precision Spiral Wound Core
                </span>
                <h3 className="text-2xl font-black text-slate-900">65 MM Diameter Plain Pricing</h3>
                <p className="text-xs text-slate-500 mt-0.5">Core Thickness: 2.0 MM Rigid Kraft Board</p>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-slate-100 text-xs font-bold text-slate-800 border border-slate-200">
                Outer Dia: ~69 mm &bull; Inner Dia: 65 mm
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500 uppercase">
                    <th className="py-3 px-4">Size (Diameter &times; Height)</th>
                    <th className="py-3 px-4">Core Thickness</th>
                    <th className="py-3 px-4">Ideal For</th>
                    <th className="py-3 px-4 text-right">Price / Piece</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {SIZE_WISE_PLAIN_PRICING.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-slate-900">{item.size}</td>
                      <td className="py-3.5 px-4 text-slate-500">{item.coreThickness}</td>
                      <td className="py-3.5 px-4 text-xs text-amber-800 font-semibold">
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
                        <span className="text-xl font-black text-slate-900">₹{item.price.toFixed(0)}</span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() =>
                            addToCart({
                              id: `sizewise-${idx}`,
                              name: `Plain Tube (${item.size})`,
                              size: item.size,
                              quantity: 500,
                              unitPrice: item.price,
                              image: '/images/tube-kraft-branded.jpg',
                            })
                          }
                          className="px-3 py-1.5 rounded-lg bg-amber-600 text-white font-bold text-xs hover:bg-amber-700 cursor-pointer"
                        >
                          Add 500
                        </button>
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
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg max-w-5xl mx-auto space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Food-Grade Freshness Protection
              </span>
              <h3 className="text-2xl font-black text-slate-900">
                ALUMINIUM COATED TUBE BOXES (Easy Open EoE + PP Cap)
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Inner Aluminium Coated &bull; Tamper-evident Easy Open pull ring with reusable clear PP plastic over-cap.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ALUMINUM_COATED_SERIES.map((series) => (
                <div key={series.seriesId} className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-base font-black text-slate-900">{series.innerDiameter}</span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded font-bold">
                      Aroma &amp; Oil Lock
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {series.items.map((it, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-xs"
                      >
                        <div>
                          <div className="font-bold text-slate-900">{it.size}</div>
                          <div className="text-slate-500 mt-0.5">{it.suitableFor}</div>
                        </div>
                        <div className="text-right">
                          <button
                            onClick={() =>
                              addToCart({
                                id: `alu-${series.seriesId}-${idx}`,
                                name: `EoE Alu Canister (${it.size})`,
                                size: it.size,
                                quantity: 500,
                                unitPrice: 18,
                                image: '/images/product-dual-canisters.jpg',
                                lid: 'Easy Open (EoE) + PP Plastic Cap',
                              })
                            }
                            className="px-3 py-1.5 rounded-lg bg-amber-600 text-white font-bold text-xs hover:bg-amber-700"
                          >
                            Add 500 Pcs
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Help Strip */}
        <div className="mt-10 p-5 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-sm font-bold text-slate-900">Custom Size or Diameter Needed?</div>
            <div className="text-xs text-slate-500">
              We manufacture custom tooling dies for any height up to 1,500 mm.
            </div>
          </div>
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
              'Hello Kabir Ji, I need custom rates for paper tube boxes.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>WhatsApp Kabir (7007832410)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
