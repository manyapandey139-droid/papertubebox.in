'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Tag,
  Check,
  MessageSquare,
  Sparkles,
  ShoppingBag,
  Eye,
  X,
  Layers,
  Box,
  Truck,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import {
  PLAIN_PRICING_TIERS,
  SIZE_WISE_PLAIN_PRICING,
  ALUMINUM_COATED_SERIES,
  BLUEPRINT_SPECS,
  DHOOPBATTI_PRICING,
  COMPANY_INFO,
} from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { BlueprintSpec } from '@/types';

export default function PricingTable() {
  const [activeTab, setActiveTab] = useState<'blueprints' | 'capacity' | 'dhoopbatti' | 'aluminum' | 'sizewise'>('blueprints');
  const [selectedBlueprint, setSelectedBlueprint] = useState<BlueprintSpec | null>(null);
  const { addToCart } = useCart();

  return (
    <section id="pricing" className="py-16 lg:py-24 bg-slate-50 text-slate-900 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider border border-amber-300">
            <Tag className="w-3.5 h-3.5 text-amber-700" />
            <span>Official Factory Pricing &amp; Engineering Specs</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950">
            Transparent Rates &amp; <span className="gold-gradient-text">Production Blueprints</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Direct manufacturer rates from our Kanpur facility. Verified engineering specs with tinplate metal lids, precise wall thickness, and wholesale MOQs.
          </p>
        </div>

        {/* Pricing Sub-tabs */}
        <div className="flex justify-center mb-10 overflow-x-auto pb-2">
          <div className="inline-flex p-1 rounded-2xl bg-white border border-slate-200 shadow-sm gap-1">
            <button
              onClick={() => setActiveTab('blueprints')}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'blueprints'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              📐 Blueprint Specifications (Official)
            </button>
            <button
              onClick={() => setActiveTab('capacity')}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'capacity'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Weight-Wise Matrix (100g – 1kg)
            </button>
            <button
              onClick={() => setActiveTab('dhoopbatti')}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'dhoopbatti'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Dhoopbatti Packaging &amp; Cartons
            </button>
            <button
              onClick={() => setActiveTab('aluminum')}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'aluminum'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Aluminium Coated (EoE)
            </button>
            <button
              onClick={() => setActiveTab('sizewise')}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'sizewise'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              65mm Size-Wise
            </button>
          </div>
        </div>

        {/* Tab 1: Technical Blueprints & Engineering Specs (Official) */}
        {activeTab === 'blueprints' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {BLUEPRINT_SPECS.map((spec) => (
                <div
                  key={spec.id}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  {/* Blueprint Visual Header */}
                  <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden border-b border-slate-200">
                    <Image
                      src={spec.image}
                      alt={spec.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/20">
                      {spec.capacity}
                    </div>
                    <button
                      onClick={() => setSelectedBlueprint(spec)}
                      className="absolute bottom-3 right-3 p-2 rounded-xl bg-white/90 hover:bg-white text-slate-800 shadow-md backdrop-blur-sm cursor-pointer transition-colors"
                      title="Inspect Technical Blueprint"
                    >
                      <Eye className="w-4 h-4 text-amber-700" />
                    </button>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-lg font-black text-slate-950 group-hover:text-amber-800 transition-colors">
                          {spec.name}
                        </h3>
                        <div className="text-right shrink-0">
                          <span className="text-2xl font-black text-amber-700">₹{spec.rate.toFixed(0)}</span>
                          <span className="text-[10px] text-slate-500 block">/ piece</span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-500 mt-1 line-clamp-1">{spec.suitableFor}</p>

                      {/* Technical Specs List */}
                      <div className="mt-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs text-slate-700">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Diameter &times; Height:</span>
                          <span className="font-bold text-slate-900">{spec.diameter} &times; {spec.height}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Wall Thickness:</span>
                          <span className="font-semibold text-slate-800">{spec.wallThickness}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Closure / Lid:</span>
                          <span className="font-semibold text-slate-800">{spec.lid}</span>
                        </div>
                        <div className="flex justify-between pt-1 border-t border-slate-200">
                          <span className="text-slate-500">Minimum Order (MOQ):</span>
                          <span className="font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                            {spec.moq}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Row */}
                    <div className="pt-2 flex items-center gap-2">
                      <button
                        onClick={() => {
                          const moqNum = parseInt(spec.moq.replace(/[^0-9]/g, '')) || 1000;
                          addToCart({
                            id: spec.id,
                            name: spec.name,
                            size: `${spec.diameter} x ${spec.height}`,
                            quantity: moqNum,
                            unitPrice: spec.rate,
                            image: spec.image,
                            finish: 'Paperboard (Kraft) 1.5–2.0mm',
                            lid: spec.lid,
                          });
                        }}
                        className="flex-1 py-3 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs uppercase tracking-wider shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Order MOQ Batch</span>
                      </button>

                      <button
                        onClick={() => setSelectedBlueprint(spec)}
                        className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer transition-colors"
                        title="View Full Technical Blueprint"
                      >
                        <FileText className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Note bar */}
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-700 shrink-0" />
                <span>
                  <strong>Shamshad Precision Tooling:</strong> All blueprint cylinders are manufactured with high-grade multi-ply spiral wound paperboard and corrosion-resistant metal tinplate closures.
                </span>
              </div>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Hello Kabir Ji, I have reviewed the official packaging blueprints and would like to order samples.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-4 py-2 rounded-xl bg-amber-600 text-white font-bold text-xs hover:bg-amber-700"
              >
                Inquire Samples on WhatsApp
              </a>
            </div>
          </div>
        )}

        {/* Tab 2: Weight-Wise Matrix (100g – 1kg) */}
        {activeTab === 'capacity' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Plain Paper Tube Box Column */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <div className="inline-block px-3 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 border border-slate-200 mb-2">
                  Plain Kraft / Solid Stock
                </div>
                <h3 className="text-2xl font-black text-slate-900">PLAIN PAPER TUBE BOXES</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Ready stock tubes in classic brown kraft with tinplate metal lids &amp; bases.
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
                      <div className="text-xs text-slate-500 font-semibold">{tier.plainMoq}</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-2xl font-black text-slate-900">₹{tier.plainPrice.toFixed(0)}</div>
                        <div className="text-[10px] text-slate-400">/ piece</div>
                      </div>
                      <button
                        onClick={() => {
                          const moqNum = parseInt(tier.plainMoq.replace(/[^0-9]/g, '')) || 1000;
                          addToCart({
                            id: `plain-${tier.capacity}`,
                            name: `Plain Tube (${tier.capacity})`,
                            size: `${tier.capacity} Plain Kraft`,
                            quantity: moqNum,
                            unitPrice: tier.plainPrice,
                            image:
                              idx === 0
                                ? '/images/spec-100g-powder-box.jpg'
                                : idx === 1
                                ? '/images/spec-250g-powder-box.jpg'
                                : idx === 2
                                ? '/images/spec-500g-dryfruit-box.jpg'
                                : '/images/spec-1kg-dryfruit-box.jpg',
                            finish: 'Plain Natural Kraft (1.5–2mm)',
                          });
                        }}
                        className="p-2.5 rounded-xl bg-amber-600 text-white hover:bg-amber-700 shadow-sm cursor-pointer"
                        title={`Add ${tier.plainMoq} to Cart`}
                      >
                        <ShoppingBag className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-[11px] text-slate-500 bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1">
                <div>* 100% advance payment required to confirm production as per terms.</div>
                <div>* GST (18%) and transport bilty extra at actuals from Kanpur plant.</div>
              </div>
            </div>

            {/* Custom Printed / Branded Column */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-500 shadow-xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-amber-600 text-white font-black text-[10px] uppercase tracking-widest px-4 py-1 rounded-bl-xl shadow-sm">
                Official Client Rates
              </div>

              <div className="border-b border-slate-100 pb-4">
                <div className="inline-block px-3 py-1 rounded-lg text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300 mb-2">
                  Brand Customized &bull; Full CMYK Offset
                </div>
                <h3 className="text-2xl font-black text-slate-900">CUSTOM PRINTED BOXES</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Full CMYK brand artwork, logo embossing, gold foiling, and matte lamination.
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
                      <div className="text-xs text-amber-800 font-bold">{tier.printedMoq}</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-2xl font-black text-amber-800">₹{tier.printedPrice.toFixed(0)}</div>
                        <div className="text-[10px] text-slate-500">/ piece</div>
                      </div>
                      <button
                        onClick={() => {
                          const moqNum = parseInt(tier.printedMoq.replace(/[^0-9]/g, '')) || 1000;
                          addToCart({
                            id: `custom-${tier.capacity}`,
                            name: `Custom Printed Tube (${tier.capacity})`,
                            size: `${tier.capacity} Custom Branded`,
                            quantity: moqNum,
                            unitPrice: tier.printedPrice,
                            image:
                              idx === 0
                                ? '/images/spec-100g-powder-box.jpg'
                                : idx === 1
                                ? '/images/spec-250g-powder-box.jpg'
                                : idx === 2
                                ? '/images/spec-500g-dryfruit-box.jpg'
                                : '/images/spec-1kg-dryfruit-box.jpg',
                            finish: 'Full CMYK Custom Print',
                            lid: 'Metal (Tin) Lid & Base',
                          });
                        }}
                        className="p-2.5 rounded-xl bg-amber-600 text-white hover:bg-amber-700 shadow-sm cursor-pointer"
                        title={`Add ${tier.printedMoq} to Cart`}
                      >
                        <ShoppingBag className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-2xl bg-amber-100/60 border border-amber-300 text-xs text-amber-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Free digital 3D dieline setup &amp; proof confirmation provided prior to offset run!</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Dhoopbatti Sticks Packaging & Cartons */}
        {activeTab === 'dhoopbatti' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {DHOOPBATTI_PRICING.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[16/11] bg-slate-100 overflow-hidden border-b border-slate-200">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-amber-900/90 text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-full">
                      {item.capacity}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base font-black text-slate-950">{item.title}</h3>
                        <div className="text-right shrink-0">
                          <span className="text-2xl font-black text-amber-700">₹{item.rate.toFixed(0)}</span>
                          <span className="text-[10px] text-slate-500 block">/ piece</span>
                        </div>
                      </div>

                      <div className="mt-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs text-slate-700">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Dimensions:</span>
                          <span className="font-bold text-slate-900">{item.diameter} &times; {item.height}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Thickness:</span>
                          <span className="font-semibold text-slate-800">{item.wallThickness}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Carton Specs:</span>
                          <span className="font-bold text-amber-900">{item.cartonDetail}</span>
                        </div>
                        <div className="flex justify-between pt-1 border-t border-slate-200">
                          <span className="text-slate-500">Minimum Order:</span>
                          <span className="font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                            {item.moq}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        const moqNum = parseInt(item.moq.replace(/[^0-9]/g, '')) || 1000;
                        addToCart({
                          id: `dhoop-${idx}`,
                          name: item.title,
                          size: `${item.diameter} x ${item.height}`,
                          quantity: moqNum,
                          unitPrice: item.rate,
                          image: item.image,
                          finish: 'Kraft Paperboard + Metal Tin Top & Base',
                        });
                      }}
                      className="w-full py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add {item.moq} to Cart</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Packaging Breakdown Banner */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-md grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-300 text-amber-800 flex items-center justify-center shrink-0">
                  <Box className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-900">5 Carton Packing System</h4>
                  <p className="text-xs text-slate-600">
                    1,000 Pieces are systematically packed into 5 master cartons (200 Pcs/carton, 67 &times; 34 &times; 29 cm).
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-800 flex items-center justify-center shrink-0">
                  <Layers className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-900">Bunch Shrink Packaging</h4>
                  <p className="text-xs text-slate-600">
                    High-strength shrink wrap with industrial strapping (132 &times; 67 &times; 70 cm, 90–110 kg gross weight).
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 border border-blue-300 text-blue-800 flex items-center justify-center shrink-0">
                  <Truck className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-900">Pan-India Bilty Desk</h4>
                  <p className="text-xs text-slate-600">
                    Direct transport liaison by Noor Alam (+91 74579 20519) with same-day LR/Bilty dispatch from Kanpur.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Size-Wise Plain Pricing */}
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
                              quantity: 1000,
                              unitPrice: item.price,
                              image: '/images/spec-100g-powder-box.jpg',
                            })
                          }
                          className="px-3 py-1.5 rounded-lg bg-amber-600 text-white font-bold text-xs hover:bg-amber-700 cursor-pointer"
                        >
                          Add 1,000
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 5: Aluminium Coated Series */}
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
                                quantity: 1000,
                                unitPrice: 18,
                                image: '/images/spec-tube-silver-lid-details.jpg',
                                lid: 'Easy Open (EoE) + PP Plastic Cap',
                              })
                            }
                            className="px-3 py-1.5 rounded-lg bg-amber-600 text-white font-bold text-xs hover:bg-amber-700 cursor-pointer"
                          >
                            Add 1,000 Pcs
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
        <div className="mt-12 p-5 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-sm font-bold text-slate-900">Custom Tooling Die or Diameter Needed?</div>
            <div className="text-xs text-slate-500">
              We manufacture bespoke diameters from 25 mm to 150 mm for custom heights up to 1,500 mm.
            </div>
          </div>
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
              'Hello Kabir Ji, I need custom rates and sample pack for paper tube boxes.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shrink-0"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>WhatsApp Kabir (7007832410)</span>
          </a>
        </div>
      </div>

      {/* Blueprint Inspect Modal */}
      {selectedBlueprint && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative max-w-3xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 flex flex-col max-h-[90vh]">
            <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div>
                <h3 className="text-base sm:text-lg font-black text-slate-900">{selectedBlueprint.name}</h3>
                <p className="text-xs text-slate-500">
                  Rate: ₹{selectedBlueprint.rate}/pc &bull; MOQ: {selectedBlueprint.moq} &bull; Dimensions: {selectedBlueprint.diameter} &times; {selectedBlueprint.height}
                </p>
              </div>
              <button
                onClick={() => setSelectedBlueprint(null)}
                className="p-2 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-inner">
                <Image
                  src={selectedBlueprint.image}
                  alt={selectedBlueprint.name}
                  fill
                  className="object-contain"
                />
              </div>

              {selectedBlueprint.packingImages && selectedBlueprint.packingImages.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase text-slate-800">Packing &amp; Pallet Views:</div>
                  <div className="grid grid-cols-3 gap-2">
                    {selectedBlueprint.packingImages.map((img, i) => (
                      <div key={i} className="relative aspect-[16/10] rounded-xl overflow-hidden border border-slate-200">
                        <Image src={img} alt={`Packing ${i + 1}`} fill className="object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-slate-400 font-semibold text-[10px]">DIAMETER</div>
                  <div className="font-bold text-slate-900 mt-0.5">{selectedBlueprint.diameter}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-slate-400 font-semibold text-[10px]">HEIGHT</div>
                  <div className="font-bold text-slate-900 mt-0.5">{selectedBlueprint.height}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-slate-400 font-semibold text-[10px]">WALL THICKNESS</div>
                  <div className="font-bold text-slate-900 mt-0.5">{selectedBlueprint.wallThickness}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-slate-400 font-semibold text-[10px]">CLOSURE LID</div>
                  <div className="font-bold text-slate-900 mt-0.5">{selectedBlueprint.lid}</div>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
              <div className="text-xs">
                <span className="text-slate-500">Order Quantity: </span>
                <strong className="text-amber-800">{selectedBlueprint.moq}</strong>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedBlueprint(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200 cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const moqNum = parseInt(selectedBlueprint.moq.replace(/[^0-9]/g, '')) || 1000;
                    addToCart({
                      id: selectedBlueprint.id,
                      name: selectedBlueprint.name,
                      size: `${selectedBlueprint.diameter} x ${selectedBlueprint.height}`,
                      quantity: moqNum,
                      unitPrice: selectedBlueprint.rate,
                      image: selectedBlueprint.image,
                      finish: 'Paperboard (Kraft) 1.5–2mm',
                      lid: selectedBlueprint.lid,
                    });
                    setSelectedBlueprint(null);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-md"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add {selectedBlueprint.moq} to Cart</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}