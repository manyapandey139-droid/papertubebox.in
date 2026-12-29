'use client';

import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  Check,
  Calculator,
  MessageSquare,
  ShoppingBag,
  Info,
  CheckCircle2,
  Zap,
} from 'lucide-react';
import { COMPANY_INFO, QUANTITY_OPTIONS } from '@/data/products';
import { useCart, GST_RATE_PERCENT } from '@/contexts/CartContext';
import { useRegion } from '@/contexts/RegionContext';

const DIAMETER_OPTIONS = [
  { mm: 60, label: '60 mm', subtitle: 'Standard Dhoop & Agarbatti', basePrice: 10, exportBasePrice: 14 },
  { mm: 65, label: '65 mm', subtitle: 'Spices, Teas & 250g Nuts', basePrice: 12, exportBasePrice: 17 },
  { mm: 76, label: '76 mm', subtitle: 'Makhanas & 500g Dry Fruits', basePrice: 15, exportBasePrice: 24 },
  { mm: 83, label: '83 mm', subtitle: 'Dates, Cookies & Chips', basePrice: 20, exportBasePrice: 31 },
  { mm: 100, label: '100 mm', subtitle: 'Jumbo Hampers & 1kg Nuts', basePrice: 28, exportBasePrice: 38 },
];

const FINISH_OPTIONS = [
  { id: 'kraft', name: 'Natural Brown Kraft', color: '#92400e', extra: 0, tag: 'Eco Best-Seller' },
  { id: 'custom-printed', name: 'Full Custom CMYK Offset Print', color: '#d97706', extra: 3, tag: 'Brand Signature' },
  { id: 'black', name: 'Obsidian Matte Black', color: '#18181b', extra: 2, tag: 'Luxury Tier' },
  { id: 'maroon', name: 'Royal Matte Maroon', color: '#7f1d1d', extra: 2, tag: 'Spiritual / Dhoop' },
  { id: 'lavender', name: 'Pastel Lilac Lavender', color: '#a855f7', extra: 2.5, tag: 'Cosmetics' },
  { id: 'green', name: 'Forest Emerald Green', color: '#166534', extra: 2, tag: 'Herbal & Teas' },
  { id: 'white', name: 'Pure Snow White', color: '#f8fafc', extra: 1.5, tag: 'Minimal' },
];

const LID_OPTIONS = [
  { id: 'easy-open-pp', name: 'Easy Open (EoE) + PP Plastic Cap', extra: 4, icon: '🥫', bestFor: 'Dual Airtight & Reclosable' },
  { id: 'airtight-metal', name: 'Airtight Gold Metal Lid', extra: 3, icon: '🛡️', bestFor: 'Aroma & Luxury Lock' },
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
  const [selectedFinish, setSelectedFinish] = useState(FINISH_OPTIONS[1]); // Default to Custom Printed
  const [selectedLid, setSelectedLid] = useState(LID_OPTIONS[0]); // Default to Easy-Open EoE + PP
  const [selectedLining, setSelectedLining] = useState(LINING_OPTIONS[0]);
  const [selectedQtyIdx, setSelectedQtyIdx] = useState(0); // Default to 5,000 Pcs
  const [customBrandName, setCustomBrandName] = useState('');

  const { addToCart, buyNow, triggerMinOrderAlert, minOrderQty } = useCart();
  const { isExport } = useRegion();
  const quantity = (QUANTITY_OPTIONS[selectedQtyIdx] ?? QUANTITY_OPTIONS[0]).value;

  const calculation = useMemo(() => {
    const base = isExport ? selectedDia.exportBasePrice : selectedDia.basePrice;
    const heightFactor = Math.max(0, (heightInch - 5) * (isExport ? 2.5 : 1.5));
    const finishCost = selectedFinish.extra;
    const lidCost = selectedLid.extra;
    const liningCost = selectedLining.extra;

    const rawPiecePrice = base + heightFactor + finishCost + lidCost + liningCost;

    let discountPct = 0;
    if (quantity >= 10000) discountPct = 0.25;
    else if (quantity >= 5000) discountPct = 0.20;
    else if (quantity >= 3000) discountPct = 0.15;
    else if (quantity >= 1000) discountPct = 0.10;
    else if (quantity >= 500) discountPct = 0.05;

    const discountedPiecePrice = Math.max(isExport ? 14.0 : 10.0, rawPiecePrice * (1 - discountPct));
    const finalPiecePrice = Math.round(discountedPiecePrice * 2) / 2;
    const subtotalValue = Math.round(finalPiecePrice * quantity);
    const gstAmount = Math.round(subtotalValue * (GST_RATE_PERCENT / 100));
    const totalOrderValue = subtotalValue + gstAmount;

    return {
      finalPiecePrice: finalPiecePrice.toFixed(2),
      subtotalFormatted: subtotalValue.toLocaleString('en-IN'),
      gstFormatted: gstAmount.toLocaleString('en-IN'),
      totalOrderValue: totalOrderValue.toLocaleString('en-IN'),
      rawSubtotal: subtotalValue,
      rawTotal: totalOrderValue,
      discountPct: (discountPct * 100).toFixed(0),
    };
  }, [selectedDia, heightInch, selectedFinish, selectedLid, selectedLining, quantity, isExport]);

  const handleAddToCart = () => {
    addToCart({
      id: `custom-tube-${Date.now()}`,
      name: customBrandName.trim()
        ? `${customBrandName} Custom Tube`
        : `Custom ${selectedDia.label} Tube (${heightInch}")`,
      size: `${selectedDia.label} Dia x ${heightInch}" Height`,
      quantity: quantity,
      unitPrice: parseFloat(calculation.finalPiecePrice),
      image: '/images/product-dual-canisters.jpg',
      finish: selectedFinish.name,
      lid: selectedLid.name,
    });
  };

  const handleBuyNowCustom = () => {
    if (quantity < minOrderQty) {
      triggerMinOrderAlert(quantity);
      return;
    }
    buyNow({
      id: `custom-tube-${Date.now()}`,
      name: customBrandName.trim()
        ? `${customBrandName} Custom Tube`
        : `Custom ${selectedDia.label} Tube (${heightInch}")`,
      size: `${selectedDia.label} Dia x ${heightInch}" Height`,
      quantity: quantity,
      unitPrice: parseFloat(calculation.finalPiecePrice),
      image: '/images/product-dual-canisters.jpg',
      finish: selectedFinish.name,
      lid: selectedLid.name,
    });
  };

  const whatsappInquiryUrl = useMemo(() => {
    const brandText = customBrandName.trim() ? `Brand: ${customBrandName}` : 'Custom Brand';
    const text = `Hello Kabir (Paper Tube Boxes),
I configured a custom tube packaging order on your website:

📋 *Specification:*
- ${brandText}
- Pricing Tier: ${isExport ? 'Export Wholesale' : 'India Domestic (+91)'}
- Diameter: ${selectedDia.label} (${selectedDia.mm} mm I.D.)
- Height: ${heightInch} Inches (~${Math.round(heightInch * 25.4)} mm)
- Outer Finish: ${selectedFinish.name}
- Closure Lid: ${selectedLid.name}
- Inner Liner: ${selectedLining.name}
- Quantity: ${quantity} Pieces
- Rate: ₹${calculation.finalPiecePrice} / pc
- Subtotal: ₹${calculation.subtotalFormatted}
- GST (18%): ₹${calculation.gstFormatted}
- Grand Total: ₹${calculation.totalOrderValue}

Please confirm proforma invoice & dispatch schedule.`;
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [customBrandName, selectedDia, heightInch, selectedFinish, selectedLid, selectedLining, quantity, calculation, isExport]);

  return (
    <section id="customizer" className="py-16 lg:py-24 bg-white text-slate-900 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider border border-amber-300">
            <Calculator className="w-3.5 h-3.5 text-amber-700" />
            <span>Interactive 3D Packaging Simulator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950">
            Design Your Tube &amp; <span className="gold-gradient-text">Calculate Cost Live</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Choose diameter, height, lid closure (Easy Open EoE with PP cap), and inner foil. Standard MOQ 500 Pcs with direct add to cart &amp; Razorpay checkout.
          </p>
        </div>

        {/* Customizer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column (7 cols) - Clean Light Card */}
          <div className="lg:col-span-7 bg-slate-50/70 rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-7">
            {/* 1. Brand Name */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-1.5">
                1. Your Brand / Product Name (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Royal Incense, Vedic Teas, Nutty Crunch"
                value={customBrandName}
                onChange={(e) => setCustomBrandName(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-600 shadow-sm"
              />
            </div>

            {/* 2. Diameter */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  2. Select Inner Diameter (I.D.)
                </label>
                <span className="text-xs text-amber-800 font-bold">{selectedDia.label} ({selectedDia.subtitle})</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {DIAMETER_OPTIONS.map((dia) => (
                  <button
                    key={dia.mm}
                    onClick={() => setSelectedDia(dia)}
                    className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                      selectedDia.mm === dia.mm
                        ? 'bg-amber-600 text-white border-amber-600 shadow-md font-bold'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <div className="font-extrabold text-sm">{dia.label}</div>
                    <div className={`text-[10px] line-clamp-1 ${selectedDia.mm === dia.mm ? 'text-amber-100' : 'text-slate-400'}`}>
                      {dia.subtitle}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Height Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  3. Tube Height: <span className="text-amber-800 font-black">{heightInch} Inches</span> (~{Math.round(heightInch * 25.4)} mm)
                </label>
                <span className="text-[11px] text-slate-500">Range: 4&quot; to 10&quot;</span>
              </div>
              <input
                type="range"
                min="4"
                max="10"
                step="0.5"
                value={heightInch}
                onChange={(e) => setHeightInch(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>4&quot; (100mm)</span>
                <span>6&quot; (150mm Standard)</span>
                <span>8&quot; (200mm)</span>
                <span>10&quot; (250mm Jumbo)</span>
              </div>
            </div>

            {/* 4. Finish & Color */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  4. Outer Paper Finish &amp; Printing
                </label>
                <span className="text-xs text-amber-800 font-bold">{selectedFinish.name}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {FINISH_OPTIONS.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFinish(f)}
                    className={`p-2.5 rounded-xl border flex items-center gap-2.5 transition-all text-left cursor-pointer ${
                      selectedFinish.id === f.id
                        ? 'bg-amber-50 border-amber-600 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full shrink-0 shadow-inner border border-slate-300"
                      style={{ backgroundColor: f.color }}
                    />
                    <div className="truncate">
                      <div className="text-xs font-bold text-slate-900 truncate">{f.name}</div>
                      <div className="text-[10px] text-amber-700 font-medium truncate">{f.tag}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Closure Lid */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  5. Closure / Lid Option
                </label>
                <span className="text-xs text-amber-800 font-bold">{selectedLid.name}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {LID_OPTIONS.map((lid) => (
                  <button
                    key={lid.id}
                    onClick={() => setSelectedLid(lid)}
                    className={`p-3 rounded-xl border flex items-center justify-between text-left transition-all cursor-pointer ${
                      selectedLid.id === lid.id
                        ? 'bg-amber-50 border-amber-600 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-lg">{lid.icon}</span>
                      <div>
                        <div className="text-xs font-bold text-slate-900">{lid.name}</div>
                        <div className="text-[10px] text-slate-500">{lid.bestFor}</div>
                      </div>
                    </div>
                    {selectedLid.id === lid.id && <Check className="w-4 h-4 text-amber-700 shrink-0" />}
                  </button>
                ))}
              </div>
            </div>

            {/* 6. Inner Liner */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                6. Interior Barrier Lining
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {LINING_OPTIONS.map((line) => (
                  <button
                    key={line.id}
                    onClick={() => setSelectedLining(line)}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedLining.id === line.id
                        ? 'bg-amber-50 border-amber-600 text-slate-900 font-bold'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-xs font-bold">{line.name}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{line.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 7. Quantity Selector (100, 200, 300, 400, 500, 1000, 2000, 3000, 5000, 10000) */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  7. Select Order Quantity: <span className="text-amber-800 font-black">{quantity.toLocaleString('en-IN')} Pcs</span>
                </label>
                {parseInt(calculation.discountPct) > 0 && (
                  <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                    🎉 {calculation.discountPct}% Volume Discount!
                  </span>
                )}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-2">
                {QUANTITY_OPTIONS.map((opt, idx) => (
                  <button
                    key={opt.value}
                    onClick={() => setSelectedQtyIdx(idx)}
                    className={`p-2 rounded-xl border text-center transition-all cursor-pointer ${
                      selectedQtyIdx === idx
                        ? 'bg-amber-600 text-white border-amber-600 font-black shadow-sm'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 text-xs font-semibold'
                    }`}
                  >
                    <div className="text-xs">{opt.label.split(' ')[0]} Pcs</div>
                    <div className={`text-[9px] ${selectedQtyIdx === idx ? 'text-amber-100' : 'text-slate-400'}`}>
                      {opt.label.includes('MOQ') ? 'Standard MOQ' : 'Bulk'}
                    </div>
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-600 mt-2 font-medium">
                Minimum online quantity starts from <strong>5,000 pcs</strong>. If you need fewer than 5,000 pcs, please{' '}
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                    'Hello Kabir, I need fewer than 5,000 pcs custom paper tube boxes. Please share options.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 font-bold hover:underline"
                >
                  WhatsApp us on +91 7007832410
                </a>
                .
              </p>
            </div>
          </div>

          {/* Right Column: 3D Visualization & Pricing Action Card (5 cols) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            {/* Visual 3D Cylinder Container */}
            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200 shadow-sm relative overflow-hidden flex flex-col items-center justify-center min-h-[320px]">
              <div
                className="relative transition-all duration-500 flex flex-col items-center shadow-xl"
                style={{
                  width: `${Math.min(180, 110 + (selectedDia.mm - 60) * 1.5)}px`,
                  height: `${Math.min(250, 140 + (heightInch - 4) * 16)}px`,
                }}
              >
                {/* Top Lid Simulation */}
                <div
                  className="w-full h-8 rounded-t-xl transition-all duration-300 relative flex items-center justify-center shadow-md border-b border-black/10"
                  style={{
                    backgroundColor:
                      selectedLid.id === 'airtight-metal'
                        ? '#D4AF37'
                        : selectedLid.id === 'easy-open-pp'
                        ? '#E2E8F0'
                        : selectedLid.id === 'pp-plastic'
                        ? '#FFFFFF'
                        : selectedFinish.color,
                  }}
                >
                  <div className="text-[10px] font-black uppercase tracking-wider text-slate-800 truncate px-1">
                    {selectedLid.id === 'easy-open-pp' ? 'EoE + PP CAP' : selectedLid.name.split(' ')[0]}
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
                  <div className="text-center z-10 space-y-1">
                    <div className="text-[10px] font-bold uppercase tracking-widest opacity-90">
                      {customBrandName.trim() || 'PAPER TUBE BOXES'}
                    </div>
                    <div className="text-xs font-black drop-shadow-sm">
                      {selectedDia.label} &bull; {heightInch}&quot;
                    </div>
                    {selectedLining.id === 'aluminum' && (
                      <div className="text-[8px] bg-black/40 text-amber-300 px-1.5 py-0.5 rounded-full inline-block">
                        Alu Foil Barrier
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Rim */}
                <div
                  className="w-full h-4 rounded-b-xl transition-all duration-300 shadow-sm"
                  style={{
                    backgroundColor: selectedLid.id === 'airtight-metal' ? '#B8860B' : selectedFinish.color,
                  }}
                />
              </div>

              <div className="mt-4 text-center">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  Live 3D Customizer &bull; 2.0 mm Spiral Core
                </span>
              </div>
            </div>

            {/* Price Quote Summary Card */}
            <div className="bg-white rounded-3xl p-6 border-2 border-amber-500 shadow-xl space-y-5">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-amber-800">
                    Calculated Factory Rate
                  </span>
                  <div className="flex items-baseline gap-1.5 mt-1">
                    <span className="text-4xl font-black text-slate-900">₹{calculation.finalPiecePrice}</span>
                    <span className="text-xs text-slate-500">/ piece</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-slate-500 uppercase font-bold">Total Incl. 18% GST</div>
                  <div className="text-2xl font-black text-amber-700">₹{calculation.totalOrderValue}</div>
                  <div className="text-[10px] text-emerald-700 font-bold">
                    Subtotal: ₹{calculation.subtotalFormatted} + GST: ₹{calculation.gstFormatted}
                  </div>
                </div>
              </div>

              <div className="py-3 border-y border-slate-100 space-y-1.5 text-xs text-slate-700">
                <div className="flex justify-between">
                  <span className="text-slate-500">Dimensions:</span>
                  <span className="font-bold text-slate-900">{selectedDia.label} I.D. &times; {heightInch}&quot; Height</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Finish:</span>
                  <span className="font-bold text-slate-900">{selectedFinish.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Lid Option:</span>
                  <span className="font-bold text-slate-900">{selectedLid.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Order Quantity / MOQ:</span>
                  <span className="font-bold text-emerald-700">{quantity.toLocaleString('en-IN')} Pieces Selected</span>
                </div>
              </div>

              {/* Action Buttons: Buy Now, Add to Cart & WhatsApp */}
              <div className="space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={handleAddToCart}
                    className="py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-amber-900 bg-amber-100 hover:bg-amber-200 border border-amber-300 flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>
                  <button
                    onClick={handleBuyNowCustom}
                    className="py-3.5 rounded-xl font-black text-xs uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                  >
                    <Zap className="w-4 h-4" />
                    <span>Buy Now (₹{calculation.totalOrderValue})</span>
                  </button>
                </div>

                <a
                  href={whatsappInquiryUrl}
                  onClick={(e) => {
                    if (quantity < minOrderQty) {
                      e.preventDefault();
                      triggerMinOrderAlert(quantity);
                    }
                  }}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-xs text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-700" />
                  <span>Order on WhatsApp with Kabir</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
