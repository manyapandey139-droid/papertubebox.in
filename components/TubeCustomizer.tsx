'use client';

import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  Check,
  Calculator,
  MessageSquare,
  ShieldAlert,
  Info,
  Layers,
  Sliders,
  Award,
  ArrowRight,
  Download,
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/products';

const DIAMETER_OPTIONS = [
  { mm: 60, label: '60 mm', subtitle: 'Standard Dhoop & Agarbatti', basePrice: 10 },
  { mm: 65, label: '65 mm', subtitle: 'Spices, Teas & 250g Nuts', basePrice: 12 },
  { mm: 76, label: '76 mm', subtitle: 'Makhanas & 500g Dry Fruits', basePrice: 16 },
  { mm: 83, label: '83 mm', subtitle: 'Khazoor, Cookies & Chips', basePrice: 20 },
  { mm: 100, label: '100 mm', subtitle: 'Jumbo Hampers & 1kg Nuts', basePrice: 28 },
];

const FINISH_OPTIONS = [
  { id: 'kraft', name: 'Natural Brown Kraft', color: '#92400e', previewBg: 'bg-amber-800', extra: 0, tag: 'Eco Best-Seller' },
  { id: 'black', name: 'Obsidian Matte Black', color: '#18181b', previewBg: 'bg-zinc-900', extra: 2, tag: 'Luxury Tier' },
  { id: 'maroon', name: 'Royal Matte Maroon', color: '#7f1d1d', previewBg: 'bg-red-950', extra: 2, tag: 'Spiritual / Dhoop' },
  { id: 'lavender', name: 'Pastel Lilac Lavender', color: '#a855f7', previewBg: 'bg-purple-600', extra: 2.5, tag: 'Cosmetics' },
  { id: 'green', name: 'Forest Emerald Green', color: '#166534', previewBg: 'bg-green-900', extra: 2, tag: 'Herbal & Teas' },
  { id: 'white', name: 'Pure Snow White', color: '#f8fafc', previewBg: 'bg-slate-100', extra: 1.5, tag: 'Minimal' },
  { id: 'custom-gold', name: 'Custom CMYK + Gold Foil', color: '#d97706', previewBg: 'bg-gradient-to-r from-amber-600 to-yellow-500', extra: 5, tag: 'Brand Signature' },
];

const LID_OPTIONS = [
  { id: 'airtight-metal', name: 'Airtight Gold Metal Lid', extra: 3, icon: '🛡️', bestFor: 'Aroma & Luxury Lock' },
  { id: 'easy-open', name: 'Easy Open (EoE) Pull Ring', extra: 4, icon: '🥫', bestFor: 'Tamper Evident Food Seal' },
  { id: 'pp-plastic', name: 'Food Grade PP Plastic Cap', extra: 1.5, icon: '🔘', bestFor: 'Cost Effective Snap Cap' },
  { id: 'rolled-paper', name: 'Rolled Edge Paper Cap', extra: 1, icon: '🌱', bestFor: '100% Plastic-Free Eco' },
];

const LINING_OPTIONS = [
  { id: 'aluminum', name: 'Food-Grade Aluminium Foil Barrier', extra: 2.5, desc: 'Moisture, aroma & oil-resistant seal' },
  { id: 'white-kraft', name: 'White Oil-Resistant Kraft Paper', extra: 1, desc: 'Clean white hygiene aesthetic' },
  { id: 'natural-kraft', name: 'Standard Kraft Paper Liner', extra: 0, desc: 'Standard non-food applications' },
];

export default function TubeCustomizer() {
  const [selectedDia, setSelectedDia] = useState(DIAMETER_OPTIONS[0]);
  const [heightInch, setHeightInch] = useState(6.0);
  const [selectedFinish, setSelectedFinish] = useState(FINISH_OPTIONS[0]);
  const [selectedLid, setSelectedLid] = useState(LID_OPTIONS[0]);
  const [selectedLining, setSelectedLining] = useState(LINING_OPTIONS[0]);
  const [quantity, setQuantity] = useState(1000);
  const [customBrandName, setCustomBrandName] = useState('');

  // Calculate pricing based on selections
  const calculation = useMemo(() => {
    const base = selectedDia.basePrice;
    const heightFactor = Math.max(0, (heightInch - 5) * 1.5);
    const finishCost = selectedFinish.extra;
    const lidCost = selectedLid.extra;
    const liningCost = selectedLining.extra;

    const rawPiecePrice = base + heightFactor + finishCost + lidCost + liningCost;

    // Volume discount tiers
    let discountPct = 0;
    if (quantity >= 10000) discountPct = 0.25;
    else if (quantity >= 5000) discountPct = 0.20;
    else if (quantity >= 2000) discountPct = 0.15;
    else if (quantity >= 1000) discountPct = 0.10;
    else if (quantity >= 500) discountPct = 0.05;

    const discountedPiecePrice = Math.max(8.5, rawPiecePrice * (1 - discountPct));
    const finalPiecePrice = Math.round(discountedPiecePrice * 2) / 2; // round to 0.50
    const totalOrderValue = Math.round(finalPiecePrice * quantity);

    return {
      finalPiecePrice: finalPiecePrice.toFixed(2),
      totalOrderValue: totalOrderValue.toLocaleString('en-IN'),
      discountPct: (discountPct * 100).toFixed(0),
      rawPiecePrice: rawPiecePrice.toFixed(2),
    };
  }, [selectedDia, heightInch, selectedFinish, selectedLid, selectedLining, quantity]);

  const whatsappInquiryUrl = useMemo(() => {
    const brandText = customBrandName.trim() ? `Brand Name: ${customBrandName}` : 'Custom Brand';
    const text = `Hello Mr. Deepak Tiwari (Shamshad Enterprises),
I used your Live Packaging Customizer on papertubebox.in and want a formal quotation / physical sample:

📋 *My Tube Specification:*
- ${brandText}
- Diameter: ${selectedDia.label} (${selectedDia.mm} mm Inner Dia)
- Height: ${heightInch} Inches (~${Math.round(heightInch * 25.4)} mm)
- Outer Finish: ${selectedFinish.name}
- Closure Lid: ${selectedLid.name}
- Inner Liner: ${selectedLining.name}
- Order Quantity: ${quantity} Pieces
- Estimated Rate: ₹${calculation.finalPiecePrice} / piece
- Total Estimate: ₹${calculation.totalOrderValue}

Please confirm lead time, sample dispatch & payment details.`;
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [customBrandName, selectedDia, heightInch, selectedFinish, selectedLid, selectedLining, quantity, calculation]);

  return (
    <section id="customizer" className="py-16 lg:py-24 bg-slate-900 text-white relative overflow-hidden border-b border-slate-800">
      {/* Glow backgrounds */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
            <Calculator className="w-3.5 h-3.5 text-amber-400" />
            <span>Interactive 3D Packaging Simulator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            Design Your Tube &amp; <span className="gold-gradient-text">Calculate Cost Live</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Choose your exact diameter, height, lid closure, and inner foil barrier. See instant factory-direct B2B price estimates with volume tiered discounts.
          </p>
        </div>

        {/* Customizer Layout: Controls on Left, Real-time 3D Preview + Quote Card on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column (7 cols) */}
          <div className="lg:col-span-7 bg-slate-950/80 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-8">
            {/* Optional Brand Name */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                1. Your Brand / Product Name (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Royal Incense, Vedic Teas, Nutty Crunch"
                value={customBrandName}
                onChange={(e) => setCustomBrandName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400 transition-colors"
              />
            </div>

            {/* Diameter Selector */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  2. Select Inner Diameter (I.D.)
                </label>
                <span className="text-xs text-amber-400 font-semibold">{selectedDia.label} ({selectedDia.subtitle})</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {DIAMETER_OPTIONS.map((dia) => (
                  <button
                    key={dia.mm}
                    onClick={() => setSelectedDia(dia)}
                    className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                      selectedDia.mm === dia.mm
                        ? 'bg-amber-500/20 border-amber-400 text-white shadow-md shadow-amber-500/10'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div className="font-extrabold text-sm">{dia.label}</div>
                    <div className="text-[10px] text-slate-400 line-clamp-1">{dia.subtitle}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Height Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  3. Tube Height: <span className="text-amber-400">{heightInch} Inches</span> (~{Math.round(heightInch * 25.4)} mm)
                </label>
                <span className="text-[11px] text-slate-400">Range: 4&quot; to 10&quot;</span>
              </div>
              <input
                type="range"
                min="4"
                max="10"
                step="0.5"
                value={heightInch}
                onChange={(e) => setHeightInch(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>4&quot; (100mm - Pocket)</span>
                <span>6&quot; (150mm - Standard)</span>
                <span>8&quot; (200mm - Tall)</span>
                <span>10&quot; (250mm - Jumbo)</span>
              </div>
            </div>

            {/* Finish & Color */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  4. Outer Paper Finish &amp; Color
                </label>
                <span className="text-xs text-amber-400 font-semibold">{selectedFinish.name}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {FINISH_OPTIONS.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFinish(f)}
                    className={`p-2.5 rounded-xl border flex items-center gap-2.5 transition-all text-left cursor-pointer ${
                      selectedFinish.id === f.id
                        ? 'bg-amber-500/15 border-amber-400 shadow-sm'
                        : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full shrink-0 shadow-inner border border-white/20"
                      style={{ backgroundColor: f.color }}
                    />
                    <div className="truncate">
                      <div className="text-xs font-bold text-slate-200 truncate">{f.name}</div>
                      <div className="text-[9px] text-amber-400 truncate">{f.tag}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Lid Option */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  5. Closure / Lid Option
                </label>
                <span className="text-xs text-amber-400 font-semibold">{selectedLid.name}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {LID_OPTIONS.map((lid) => (
                  <button
                    key={lid.id}
                    onClick={() => setSelectedLid(lid)}
                    className={`p-3 rounded-xl border flex items-center justify-between text-left transition-all cursor-pointer ${
                      selectedLid.id === lid.id
                        ? 'bg-amber-500/15 border-amber-400 shadow-sm'
                        : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-lg">{lid.icon}</span>
                      <div>
                        <div className="text-xs font-bold text-white">{lid.name}</div>
                        <div className="text-[10px] text-slate-400">{lid.bestFor}</div>
                      </div>
                    </div>
                    {selectedLid.id === lid.id && <Check className="w-4 h-4 text-amber-400 shrink-0" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Inner Lining */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                6. Interior Barrier Lining
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {LINING_OPTIONS.map((line) => (
                  <button
                    key={line.id}
                    onClick={() => setSelectedLining(line)}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedLining.id === line.id
                        ? 'bg-amber-500/15 border-amber-400 text-white'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-200">{line.name}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{line.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  7. Order Quantity: <span className="text-amber-400 font-bold">{quantity.toLocaleString('en-IN')} Pcs</span>
                </label>
                {parseInt(calculation.discountPct) > 0 && (
                  <span className="text-[11px] font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-800">
                    🔥 {calculation.discountPct}% Volume Discount Applied!
                  </span>
                )}
              </div>
              <input
                type="range"
                min="100"
                max="10000"
                step="100"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>100 (Sample/Trial)</span>
                <span>1,000 (Popular)</span>
                <span>5,000 (Bulk Saver)</span>
                <span>10,000+ (Factory Direct)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Visual Tube Simulator & Price Card (5 cols) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            {/* Visual 3D Cylinder Container */}
            <div className="bg-slate-950 rounded-3xl p-6 border border-slate-800 shadow-2xl relative overflow-hidden flex flex-col items-center justify-center min-h-[340px]">
              {/* Radial gradient background */}
              <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-950 opacity-90" />

              {/* Dynamic Cylinder SVG Simulation */}
              <div className="relative z-10 w-full flex flex-col items-center justify-center py-4">
                <div
                  className="relative transition-all duration-500 flex flex-col items-center shadow-2xl"
                  style={{
                    width: `${Math.min(180, 110 + (selectedDia.mm - 60) * 1.5)}px`,
                    height: `${Math.min(260, 150 + (heightInch - 4) * 16)}px`,
                  }}
                >
                  {/* Top Lid Simulation */}
                  <div
                    className="w-full h-8 rounded-t-xl transition-all duration-300 relative flex items-center justify-center shadow-md border-b border-black/20"
                    style={{
                      backgroundColor:
                        selectedLid.id === 'airtight-metal'
                          ? '#D4AF37'
                          : selectedLid.id === 'easy-open'
                          ? '#9CA3AF'
                          : selectedLid.id === 'pp-plastic'
                          ? '#E5E7EB'
                          : selectedFinish.color,
                    }}
                  >
                    <div className="text-[10px] font-black uppercase tracking-wider text-black/70 truncate px-1">
                      {selectedLid.id === 'airtight-metal' ? '★ GOLD LID ★' : selectedLid.name.split(' ')[0]}
                    </div>
                  </div>

                  {/* Main Cylinder Body */}
                  <div
                    className="w-full flex-1 transition-all duration-500 relative flex flex-col items-center justify-center p-2 shadow-inner"
                    style={{
                      backgroundColor: selectedFinish.color,
                      color: selectedFinish.id === 'white' ? '#0f172a' : '#ffffff',
                    }}
                  >
                    {/* Subtle lighting shine effect */}
                    <div className="absolute inset-y-0 left-3 w-4 bg-white/20 blur-sm pointer-events-none" />
                    <div className="absolute inset-y-0 right-3 w-4 bg-black/20 blur-sm pointer-events-none" />

                    {/* Brand stamp simulation */}
                    <div className="text-center z-10 space-y-1">
                      <div className="text-[10px] font-bold uppercase tracking-widest opacity-80">
                        {customBrandName.trim() || 'PAPER TUBE BOX'}
                      </div>
                      <div className="text-xs font-black tracking-tight drop-shadow">
                        {selectedDia.label} &bull; {heightInch}&quot;
                      </div>
                      {selectedLining.id === 'aluminum' && (
                        <div className="text-[8px] bg-black/40 text-amber-300 px-1.5 py-0.5 rounded-full inline-block backdrop-blur-sm">
                          Alu-Foil Barrier
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Bottom Rim */}
                  <div
                    className="w-full h-4 rounded-b-xl transition-all duration-300 shadow-md"
                    style={{
                      backgroundColor:
                        selectedLid.id === 'airtight-metal' ? '#B8860B' : selectedFinish.color,
                    }}
                  />
                </div>

                <div className="mt-4 text-center">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                    Live 3D Spec Simulation &bull; 2mm Rigid Core
                  </span>
                </div>
              </div>
            </div>

            {/* Price Quote Summary Card */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl p-6 border-2 border-amber-500/40 shadow-2xl space-y-5">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
                    Estimated Factory Price
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-4xl font-black text-white">₹{calculation.finalPiecePrice}</span>
                    <span className="text-xs text-slate-400">/ piece</span>
                  </div>
                  {parseInt(calculation.discountPct) > 0 && (
                    <div className="text-[11px] text-slate-400 line-through">
                      Standard: ₹{calculation.rawPiecePrice} / pc
                    </div>
                  )}
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-slate-400 uppercase font-semibold">Lot Total ({quantity} Pcs)</div>
                  <div className="text-2xl font-bold text-amber-400">₹{calculation.totalOrderValue}</div>
                  <div className="text-[10px] text-emerald-400 font-semibold">Taxes &amp; Bilty extra</div>
                </div>
              </div>

              {/* Specification Checklist */}
              <div className="py-3 border-y border-slate-800 space-y-1.5 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-400">Selected Size:</span>
                  <span className="font-semibold text-white">{selectedDia.label} Dia &times; {heightInch}&quot; Height</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Outer Finish:</span>
                  <span className="font-semibold text-white">{selectedFinish.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Lid Closure:</span>
                  <span className="font-semibold text-white">{selectedLid.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Barrier Liner:</span>
                  <span className="font-semibold text-white">{selectedLining.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Sample Dispatch:</span>
                  <span className="font-semibold text-emerald-400">Within 24-48 Hours</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 hover:from-amber-300 hover:to-amber-500 shadow-xl shadow-amber-500/20 transition-all transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-slate-950" />
                  <span>Lock Price &amp; Order Sample on WhatsApp</span>
                </a>
                <p className="text-[10px] text-center text-slate-500">
                  Instant response from Sales Lead Mr. Deepak Tiwari (+91 9506180203)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
