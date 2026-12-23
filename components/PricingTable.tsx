'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Tag,
  MessageSquare,
  Sparkles,
  ShoppingBag,
  Eye,
  X,
  Layers,
  Box,
  Truck,
  FileText,
  Globe,
  ShieldCheck,
} from 'lucide-react';
import {
  PLAIN_PRICING_TIERS,
  SIZE_WISE_PLAIN_PRICING,
  ALUMINUM_COATED_SERIES,
  BLUEPRINT_SPECS,
  DHOOPBATTI_PRICING,
  EXPORT_WHOLESALE_MATRIX,
  EXPORT_ADDONS,
  COMPANY_INFO,
} from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { useRegion } from '@/contexts/RegionContext';
import { useProducts } from '@/contexts/ProductContext';
import { BlueprintSpec } from '@/types';

type FinishKey =
  | 'plain'
  | 'printed'
  | 'mattLam'
  | 'glossLam'
  | 'spotUv'
  | 'goldFoilMatt'
  | 'goldFoilSpotUv'
  | 'embossDebossFoil'
  | 'premiumFullFinish';

const FINISH_COLUMNS: { key: FinishKey; label: string; sub?: string }[] = [
  { key: 'plain', label: 'Plain', sub: 'Kraft/White' },
  { key: 'printed', label: 'Printed', sub: 'Without Lam.' },
  { key: 'mattLam', label: 'Matt Lam.', sub: 'Lamination' },
  { key: 'glossLam', label: 'Gloss Lam.', sub: 'Lamination' },
  { key: 'spotUv', label: 'Spot UV', sub: 'Matt/Gloss' },
  { key: 'goldFoilMatt', label: 'Gold Foil', sub: '+ Matt' },
  { key: 'goldFoilSpotUv', label: 'Gold Foil', sub: '+ Spot UV' },
  { key: 'embossDebossFoil', label: 'Emboss /', sub: 'Deboss + Foil' },
  { key: 'premiumFullFinish', label: 'Premium', sub: 'Full Finish' },
];

export default function PricingTable() {
  const { isExport, customer, setIsLoginModalOpen, getPrice } = useRegion();
  const [activeTab, setActiveTab] = useState<
    'export' | 'blueprints' | 'capacity' | 'dhoopbatti' | 'aluminum' | 'sizewise'
  >('blueprints');
  const [selectedBlueprint, setSelectedBlueprint] = useState<BlueprintSpec | null>(null);
  const [selectedExportFinish, setSelectedExportFinish] = useState<FinishKey>('plain');
  const { addToCart } = useCart();
  const { getBoxMoq } = useProducts();

  // Automatically highlight Export Wholesale Price List when user logs in from outside India
  useEffect(() => {
    if (isExport) {
      setActiveTab('export');
    }
  }, [isExport]);

  return (
    <section id="pricing" className="py-14 lg:py-20 bg-white text-slate-900 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider border border-amber-300">
            <Tag className="w-3.5 h-3.5 text-amber-700" />
            <span>India Domestic (+91) &amp; Global Export Rate Cards</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950">
            Box Size-Wise <span className="gold-gradient-text">Price List</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            All rates automatically update based on your mobile login region. Currently showing:{' '}
            <strong className={isExport ? 'text-blue-700' : 'text-emerald-700'}>
              {isExport
                ? `International Export Wholesale Rates (${customer.countryCode})`
                : 'India Domestic Factory Rates (+91)'}
            </strong>
            . 18% GST applies on every order.
          </p>

          <div>
            <button
              onClick={() => setIsLoginModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer transition-colors"
            >
              <Globe className="w-4 h-4 text-amber-400" />
              <span>
                {isExport
                  ? 'Switch Back to India (+91) Rates'
                  : 'Outside India? Login for Export Wholesale Rates'}
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Sub-tabs */}
        <div className="flex justify-center mb-8 overflow-x-auto pb-2">
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-100 border border-slate-200 shadow-sm gap-1">
            <button
              onClick={() => setActiveTab('blueprints')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'blueprints' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Box Blueprints
            </button>
            <button
              onClick={() => setActiveTab('export')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                activeTab === 'export' ? 'bg-blue-700 text-white shadow-sm' : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Export Wholesale Price List</span>
            </button>
            <button
              onClick={() => setActiveTab('capacity')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'capacity' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              100g – 1kg Matrix
            </button>
            <button
              onClick={() => setActiveTab('dhoopbatti')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'dhoopbatti' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Dhoopbatti Boxes
            </button>
            <button
              onClick={() => setActiveTab('sizewise')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'sizewise' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              65mm Size-Wise
            </button>
            <button
              onClick={() => setActiveTab('aluminum')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'aluminum' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EoE Aluminium Series
            </button>
          </div>
        </div>

        {/* EXPORT WHOLESALE FULL MATRIX TAB */}
        {activeTab === 'export' && (
          <div className="space-y-6">
            {/* Export Header Card */}
            <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-6 sm:p-8 shadow-xl">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40 text-xs font-bold uppercase tracking-wider">
                    <Globe className="w-3.5 h-3.5" />
                    <span>Premium Export Packaging &bull; Worldwide Supply</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black">
                    Export Wholesale Price List (Per Piece in INR)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300">
                    Export Markets: {EXPORT_ADDONS.exportMarkets} &bull; Lead Time: 10–15 Days &bull; 18% GST Extra &bull; Founder &amp; CEO: {EXPORT_ADDONS.founderCeo}
                  </p>
                </div>

                {/* Finish Selector for Quick Add */}
                <div className="bg-white/10 border border-white/20 rounded-2xl p-3 space-y-1 shrink-0">
                  <label className="block text-[10px] uppercase font-bold text-amber-300">
                    Select Finish for Quick Add:
                  </label>
                  <select
                    value={selectedExportFinish}
                    onChange={(e) => setSelectedExportFinish(e.target.value as FinishKey)}
                    className="bg-slate-900 border border-slate-600 rounded-xl px-3 py-1.5 text-xs font-bold text-white focus:outline-none cursor-pointer"
                  >
                    {FINISH_COLUMNS.map((col) => (
                      <option key={col.key} value={col.key}>
                        {col.label} ({col.sub})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Complete 13-Row x 9-Finish Table */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-900 text-white text-[10px] uppercase font-bold">
                      <th className="py-3.5 px-3 sticky left-0 bg-slate-900 z-10">Diameter (Inner)</th>
                      <th className="py-3.5 px-3">Outer Dia*</th>
                      <th className="py-3.5 px-3">Height (Options)</th>
                      {FINISH_COLUMNS.map((col) => (
                        <th
                          key={col.key}
                          className={`py-3 px-2.5 text-center ${
                            selectedExportFinish === col.key ? 'bg-amber-600 text-white' : ''
                          }`}
                        >
                          <div>{col.label}</div>
                          <div className="text-[9px] font-normal opacity-80">{col.sub}</div>
                        </th>
                      ))}
                      <th className="py-3.5 px-3 text-center">Order</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {EXPORT_WHOLESALE_MATRIX.map((row, idx) => {
                      const groupColor =
                        row.diameterGroup === '65 MM'
                          ? 'bg-emerald-700 text-white'
                          : row.diameterGroup === '83 MM'
                          ? 'bg-rose-800 text-white'
                          : 'bg-blue-900 text-white';

                      const chosenPrice = row[selectedExportFinish];
                      const chosenFinishName =
                        FINISH_COLUMNS.find((c) => c.key === selectedExportFinish)?.label || 'Plain';

                      return (
                        <tr key={idx} className="hover:bg-amber-50/40 transition-colors">
                          <td className={`py-2.5 px-3 font-black sticky left-0 z-10 ${groupColor}`}>
                            {row.innerDiameterLabel}
                          </td>
                          <td className="py-2.5 px-3 font-semibold text-slate-700 whitespace-nowrap">
                            {row.outerDiameterLabel}
                          </td>
                          <td className="py-2.5 px-3 font-bold text-slate-950 whitespace-nowrap">
                            {row.heightOption}
                          </td>
                          {FINISH_COLUMNS.map((col) => (
                            <td
                              key={col.key}
                              className={`py-2.5 px-2.5 text-center font-mono font-bold ${
                                selectedExportFinish === col.key
                                  ? 'bg-amber-100/70 text-amber-950 font-black'
                                  : 'text-slate-800'
                              }`}
                            >
                              ₹{row[col.key].toFixed(2)}
                            </td>
                          ))}
                          <td className="py-2.5 px-3 text-center">
                            <button
                              onClick={() =>
                                addToCart({
                                  id: `export-${row.diameterGroup}-${idx}-${selectedExportFinish}`,
                                  name: `Export Tube (${row.diameterGroup} x ${row.heightOption})`,
                                  size: `${row.innerDiameterLabel} x ${row.heightOption}`,
                                  quantity: 500,
                                  unitPrice: chosenPrice,
                                  image: '/images/product-dual-canisters.jpg',
                                  finish: `Export: ${chosenFinishName}`,
                                })
                              }
                              className="px-2.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-[10px] whitespace-nowrap cursor-pointer"
                            >
                              + Add (₹{chosenPrice})
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Lid & Inner Lining Add-On Cards from Export Chart */}
              <div className="p-6 bg-slate-50 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-3 gap-5">
                {/* Lid Add-ons */}
                <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2.5">
                  <h4 className="text-xs font-black uppercase text-slate-900">
                    Lid &amp; Bottom Options (Per Piece Add-On)
                  </h4>
                  <div className="space-y-1.5 text-xs">
                    {EXPORT_ADDONS.lidOptions.map((l, i) => (
                      <div key={i} className="flex justify-between py-1 border-b border-slate-100 last:border-0">
                        <span className="text-slate-700 font-semibold">{l.name}</span>
                        <span className="font-mono font-black text-amber-800">{l.note}</span>
                      </div>
                    ))}
                  </div>
                  <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] space-y-1">
                    <div className="font-bold text-amber-950">
                      Easy Open Lid (EoE): 65mm = ₹3.50 | 83mm = ₹4.50 | 100mm = ₹7.00
                    </div>
                    <div className="font-bold text-slate-800">
                      Plastic Lid (Food Grade): 65mm = ₹2.50 | 83mm = ₹3.50 | 100mm = ₹5.00
                    </div>
                  </div>
                </div>

                {/* Inner Lining Add-ons */}
                <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2.5">
                  <h4 className="text-xs font-black uppercase text-slate-900">
                    Inner Lining Options (Per Piece Add-On)
                  </h4>
                  <div className="space-y-1.5 text-xs">
                    {EXPORT_ADDONS.innerLining.map((l, i) => (
                      <div key={i} className="flex justify-between py-1 border-b border-slate-100 last:border-0">
                        <span className="text-slate-700 font-semibold">{l.name}</span>
                        <span className="font-mono font-black text-emerald-800">{l.note}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Features & Export Quotation Info */}
                <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
                  <h4 className="text-xs font-black uppercase text-slate-900 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Export Commercial Terms</span>
                  </h4>
                  <ul className="space-y-1 text-slate-600 list-disc pl-4">
                    <li>Bulk Export List Lot: 50,000 Pcs/design (Online Trial/Batch Min 500 Pcs)</li>
                    <li>Food Grade &amp; Strong 2 MM Rigid Paper Core</li>
                    <li>Lead Time: 10–15 Working Days</li>
                    <li>Quotation: Ex-Works India (18% GST &amp; Freight Extra)</li>
                    <li>Contact / WhatsApp: +91 7007832410 (Kanpur, India)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 1: Technical Blueprints & Engineering Specs */}
        {activeTab === 'blueprints' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {BLUEPRINT_SPECS.map((spec) => {
                const displayRate = getPrice(spec.rate, spec.exportRate);
                const liveMoq = getBoxMoq(spec.id, parseInt(spec.moq.replace(/[^0-9]/g, ''), 10) || 500);
                return (
                  <div
                    key={spec.id}
                    className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                  >
                    <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden border-b border-slate-200">
                      <Image
                        src={spec.image}
                        alt={spec.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full">
                        {spec.capacity}
                      </div>
                      <button
                        onClick={() => setSelectedBlueprint(spec)}
                        className="absolute bottom-3 right-3 p-2 rounded-xl bg-white/90 hover:bg-white text-slate-800 shadow-md cursor-pointer"
                        title="Inspect Technical Blueprint"
                      >
                        <Eye className="w-4 h-4 text-amber-700" />
                      </button>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-lg font-black text-slate-950 group-hover:text-amber-800 transition-colors">
                            {spec.name}
                          </h3>
                          <div className="text-right shrink-0">
                            <span className="text-2xl font-black text-amber-700">₹{displayRate.toFixed(0)}</span>
                            <span className="text-[10px] text-slate-500 block">/ piece</span>
                          </div>
                        </div>

                        {isExport ? (
                          <div className="text-[11px] font-bold text-blue-700 mt-1">
                            Export Plain: ₹{spec.exportRate}/pc &bull; Printed: ₹{spec.exportPrintedRate}/pc
                          </div>
                        ) : (
                          <p className="text-xs text-slate-500 mt-1 line-clamp-1">{spec.suitableFor}</p>
                        )}

                        <div className="mt-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs text-slate-700">
                          <div className="flex justify-between">
                            <span className="text-slate-500">Diameter &times; Height:</span>
                            <span className="font-bold text-slate-900">
                              {spec.diameter} &times; {spec.height}
                            </span>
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
                            <span className="text-slate-500">Box MOQ:</span>
                            <span className="font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                              {liveMoq.toLocaleString('en-IN')} Pcs
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 flex items-center gap-2">
                        <button
                          onClick={() => {
                            addToCart({
                              id: spec.id,
                              name: spec.name,
                              size: `${spec.diameter} x ${spec.height}`,
                              quantity: liveMoq,
                              minMoq: liveMoq,
                              unitPrice: displayRate,
                              image: spec.image,
                              finish: isExport ? 'Export Wholesale' : 'Paperboard (Kraft) 1.5–2.0mm',
                              lid: spec.lid,
                            });
                          }}
                          className="flex-1 py-3 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs uppercase tracking-wider shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Order Lot (₹{displayRate}/pc)</span>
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
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 2: Weight-Wise Matrix (100g – 1kg) */}
        {activeTab === 'capacity' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <div className="inline-block px-3 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 border border-slate-200 mb-2">
                  Plain Kraft / Solid Stock ({isExport ? 'Export Rate' : 'India Rate'})
                </div>
                <h3 className="text-2xl font-black text-slate-900">PLAIN PAPER TUBE BOXES</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Ready stock tubes in classic brown kraft with tinplate metal lids &amp; bases.
                </p>
              </div>

              <div className="space-y-3">
                {PLAIN_PRICING_TIERS.map((tier, idx) => {
                  const rate = getPrice(tier.plainPrice, tier.exportPlainPrice);
                  const liveMoq = getBoxMoq(tier.capacity, parseInt(tier.plainMoq.replace(/[^0-9]/g, ''), 10) || 500);
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between hover:border-slate-300 transition-colors"
                    >
                      <div>
                        <div className="text-base font-bold text-slate-900">{tier.capacity}</div>
                        <div className="text-xs text-slate-500 font-semibold">
                          {tier.sizeNote} &bull; {liveMoq.toLocaleString('en-IN')} Pcs MOQ
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-2xl font-black text-slate-900">₹{rate.toFixed(0)}</div>
                          <div className="text-[10px] text-slate-400">/ piece</div>
                        </div>
                        <button
                          onClick={() => {
                            addToCart({
                              id: `plain-${tier.capacity}`,
                              name: `Plain Tube (${tier.capacity})`,
                              size: `${tier.capacity} (${tier.sizeNote})`,
                              quantity: liveMoq,
                              minMoq: liveMoq,
                              unitPrice: rate,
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
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-500 shadow-xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-amber-600 text-white font-black text-[10px] uppercase tracking-widest px-4 py-1 rounded-bl-xl shadow-sm">
                {isExport ? 'Export Printed Rate' : 'India Custom Rate'}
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
                {PLAIN_PRICING_TIERS.map((tier, idx) => {
                  const rate = getPrice(tier.printedPrice, tier.exportPrintedPrice);
                  const liveMoq = getBoxMoq(tier.capacity, parseInt(tier.printedMoq.replace(/[^0-9]/g, ''), 10) || 500);
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-amber-50/50 border border-amber-300 flex items-center justify-between hover:border-amber-400 transition-colors"
                    >
                      <div>
                        <div className="text-base font-bold text-slate-900">{tier.capacity}</div>
                        <div className="text-xs text-amber-800 font-bold">
                          {tier.sizeNote} &bull; {liveMoq.toLocaleString('en-IN')} Pcs MOQ
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-2xl font-black text-amber-800">₹{rate.toFixed(0)}</div>
                          <div className="text-[10px] text-slate-500">/ piece</div>
                        </div>
                        <button
                          onClick={() => {
                            addToCart({
                              id: `custom-${tier.capacity}`,
                              name: `Custom Printed Tube (${tier.capacity})`,
                              size: `${tier.capacity} (${tier.sizeNote})`,
                              quantity: liveMoq,
                              minMoq: liveMoq,
                              unitPrice: rate,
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
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Dhoopbatti Sticks Packaging & Cartons */}
        {activeTab === 'dhoopbatti' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {DHOOPBATTI_PRICING.map((item, idx) => {
                const rate = getPrice(item.rate, item.exportRate);
                const liveMoq = getBoxMoq(
                  idx === 2 ? 'spec-dhoop-87mm' : 'spec-dhoop-65mm',
                  parseInt(item.moq.replace(/[^0-9]/g, ''), 10) || 500
                );
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
                  >
                    <div className="relative aspect-[16/11] bg-slate-100 overflow-hidden border-b border-slate-200">
                      <Image src={item.image} alt={item.title} fill className="object-cover" />
                      <div className="absolute top-3 left-3 bg-amber-900/90 text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-full">
                        {item.capacity}
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-base font-black text-slate-950">{item.title}</h3>
                          <div className="text-right shrink-0">
                            <span className="text-2xl font-black text-amber-700">₹{rate.toFixed(0)}</span>
                            <span className="text-[10px] text-slate-500 block">/ piece</span>
                          </div>
                        </div>

                        {isExport && (
                          <div className="text-[11px] font-bold text-blue-700 mt-1">
                            Export Plain: ₹{item.exportRate}/pc &bull; Printed: ₹{item.exportPrintedRate}/pc
                          </div>
                        )}

                        <div className="mt-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs text-slate-700">
                          <div className="flex justify-between">
                            <span className="text-slate-500">Dimensions:</span>
                            <span className="font-bold text-slate-900">
                              {item.diameter} &times; {item.height}
                            </span>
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
                            <span className="text-slate-500">Box MOQ:</span>
                            <span className="font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                              {liveMoq.toLocaleString('en-IN')} Pieces
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          addToCart({
                            id: `dhoop-${idx}`,
                            name: item.title,
                            size: `${item.diameter} x ${item.height}`,
                            quantity: liveMoq,
                            minMoq: liveMoq,
                            unitPrice: rate,
                            image: item.image,
                            finish: 'Kraft Paperboard + Metal Tin Top & Base',
                          });
                        }}
                        className="w-full py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add {liveMoq.toLocaleString('en-IN')} Pcs (₹{rate}/pc)</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-300 text-amber-800 flex items-center justify-center shrink-0">
                  <Box className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-900">5 Carton Packing System</h4>
                  <p className="text-xs text-slate-600">
                    1,000 Pieces packed into 5 master cartons (200 Pcs/carton, 67 &times; 34 &times; 29 cm).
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
                  <h4 className="text-sm font-bold text-slate-900">Logistics &amp; Bilty Desk</h4>
                  <p className="text-xs text-slate-600">
                    Direct transport coordination by Noor Alam (+91 74579 20519) with same-day LR/Bilty dispatch.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: 65mm Size-Wise Plain & Export Pricing */}
        {activeTab === 'sizewise' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg max-w-5xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                  Precision Spiral Wound Core
                </span>
                <h3 className="text-2xl font-black text-slate-900">65 MM Diameter Size-Wise Pricing</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Core Thickness: 2.0 MM Rigid Kraft Board &bull; Showing {isExport ? 'Export Wholesale Rates' : 'India Domestic Rates'}
                </p>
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
                    <th className="py-3 px-4">India Rate (+91)</th>
                    <th className="py-3 px-4">Export Plain Rate</th>
                    <th className="py-3 px-4">Export Printed Rate</th>
                    <th className="py-3 px-4">Export Premium</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {SIZE_WISE_PLAIN_PRICING.map((item, idx) => {
                    const activeRate = getPrice(item.price, item.exportPlainPrice);
                    return (
                      <tr key={idx} className="hover:bg-slate-50 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-slate-900">{item.size}</td>
                        <td className="py-3.5 px-4 font-black text-emerald-800">₹{item.price.toFixed(0)}</td>
                        <td className="py-3.5 px-4 font-black text-blue-800">₹{item.exportPlainPrice.toFixed(0)}</td>
                        <td className="py-3.5 px-4 font-bold text-slate-700">₹{item.exportPrintedPrice.toFixed(0)}</td>
                        <td className="py-3.5 px-4 font-bold text-amber-800">₹{item.exportPremiumPrice.toFixed(0)}</td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() =>
                              addToCart({
                                id: `sizewise-${idx}`,
                                name: `65mm Tube (${item.height})`,
                                size: item.size,
                                quantity: 500,
                                unitPrice: activeRate,
                                image: '/images/spec-100g-powder-box.jpg',
                              })
                            }
                            className="px-3 py-1.5 rounded-lg bg-amber-600 text-white font-bold text-xs hover:bg-amber-700 cursor-pointer"
                          >
                            Add 500 (₹{activeRate}/pc)
                          </button>
                        </td>
                      </tr>
                    );
                  })}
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
                    {series.items.map((it, idx) => {
                      const activeRate = getPrice(it.domesticPrice, it.exportPrice);
                      return (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-xs gap-2"
                        >
                          <div>
                            <div className="font-bold text-slate-900">{it.size}</div>
                            <div className="text-slate-500 mt-0.5">{it.suitableFor}</div>
                          </div>
                          <div className="text-right shrink-0 flex items-center gap-2">
                            <span className="font-black text-slate-900 text-sm">₹{activeRate}/pc</span>
                            <button
                              onClick={() =>
                                addToCart({
                                  id: `alu-${series.seriesId}-${idx}`,
                                  name: `EoE Alu Canister (${it.size})`,
                                  size: it.size,
                                  quantity: 500,
                                  unitPrice: activeRate,
                                  image: '/images/spec-tube-silver-lid-details.jpg',
                                  lid: 'Easy Open (EoE) + PP Plastic Cap',
                                })
                              }
                              className="px-3 py-1.5 rounded-lg bg-amber-600 text-white font-bold text-xs hover:bg-amber-700 cursor-pointer"
                            >
                              Add 500
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Help Strip */}
        <div className="mt-10 p-5 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-sm font-bold text-slate-900">Need Custom Dimensions or Sample Pack?</div>
            <div className="text-xs text-slate-500">
              Custom diameters from 25 mm to 150 mm and custom heights up to 1,500 mm manufactured to order.
            </div>
          </div>
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
              'Hello Kabir, I need custom rates and sample pack for paper tube boxes.'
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
                  India Rate: ₹{selectedBlueprint.rate}/pc &bull; Export Rate: ₹{selectedBlueprint.exportRate}/pc &bull; Dimensions:{' '}
                  {selectedBlueprint.diameter} &times; {selectedBlueprint.height}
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
                <Image src={selectedBlueprint.image} alt={selectedBlueprint.name} fill className="object-contain" />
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
                    const moqNum = Math.max(500, parseInt(selectedBlueprint.moq.replace(/[^0-9]/g, ''), 10) || 1000);
                    const activeRate = getPrice(selectedBlueprint.rate, selectedBlueprint.exportRate);
                    addToCart({
                      id: selectedBlueprint.id,
                      name: selectedBlueprint.name,
                      size: `${selectedBlueprint.diameter} x ${selectedBlueprint.height}`,
                      quantity: moqNum,
                      unitPrice: activeRate,
                      image: selectedBlueprint.image,
                      finish: isExport ? 'Export Wholesale' : 'Paperboard (Kraft) 1.5–2mm',
                      lid: selectedBlueprint.lid,
                    });
                    setSelectedBlueprint(null);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-md"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add Lot to Cart</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
