'use client';

import React, { useState } from 'react';
import { X, Send, Sparkles, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { COMPANY_INFO, PRODUCT_CATEGORIES, QUANTITY_OPTIONS } from '@/data/products';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    category: PRODUCT_CATEGORIES[0].name,
    diameter: '60 mm',
    height: '6 Inches (150 mm)',
    quantity: '500 Pcs (Standard MOQ)',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });

    setSubmitted(true);

    const message = `*NEW PACKAGING ENQUIRY (PAPER TUBE BOXES)*
--------------------------------------
👤 *Client Name:* ${formData.name}
📞 *Contact Number:* ${formData.phone}
📦 *Product Category:* ${formData.category}
📏 *Dimensions:* Dia: ${formData.diameter} | Height: ${formData.height}
🔢 *Order Quantity:* ${formData.quantity}
📝 *Custom Notes:* ${formData.notes || 'Need sample & price quotation'}
--------------------------------------
Please send formal proforma invoice & physical sample details.`;

    const waUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;

    fetch('/api/notify-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: formData.name,
        phone: formData.phone,
        subject: `Factory Quote Request: ${formData.category} (${formData.quantity})`,
        message,
      }),
    }).catch(() => {});

    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative max-w-lg w-full bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden p-6 sm:p-8 animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                <span>Direct Factory Quotation</span>
              </div>
              <h3 className="text-2xl font-black text-slate-900">Get Instant Rate Card</h3>
              <p className="text-xs text-slate-500">
                Paper Tube Boxes &bull; Kanpur Manufacturing Plant
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Your Name / Brand *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kabir / Aroma Organics"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  WhatsApp / Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 70078 32410"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Product Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
                  >
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Order Quantity
                  </label>
                  <select
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
                  >
                    {QUANTITY_OPTIONS.map((q) => (
                      <option key={q.value} value={q.label}>
                        {q.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Inner Diameter
                  </label>
                  <select
                    value={formData.diameter}
                    onChange={(e) => setFormData({ ...formData, diameter: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
                  >
                    <option value="60 mm (Standard Dhoop)">60 mm</option>
                    <option value="65 mm (Spices & Teas)">65 mm</option>
                    <option value="76 mm (Dry Fruits)">76 mm</option>
                    <option value="83 mm (Khazoor & Cookies)">83 mm</option>
                    <option value="100 mm (Jumbo Hampers)">100 mm</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Tube Height
                  </label>
                  <select
                    value={formData.height}
                    onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
                  >
                    <option value="4.5 Inches (~115 mm)">4.5 Inches</option>
                    <option value="5.0 Inches (~127 mm)">5.0 Inches</option>
                    <option value="6.0 Inches (150 mm Standard)">6.0 Inches (150 mm)</option>
                    <option value="7.0 Inches (~178 mm)">7.0 Inches</option>
                    <option value="8.5 Inches (Tall Agarbatti)">8.5 Inches</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Special Notes / Foil / Lid Choice
                </label>
                <textarea
                  rows={2}
                  placeholder="Need Easy-Open (EoE) lid with PP cap / food-grade aluminium foil..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600 resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
            >
              <Send className="w-4 h-4" />
              <span>Submit &amp; Open WhatsApp with Kabir</span>
            </button>
          </form>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-black text-slate-900">Enquiry Forwarded!</h3>
            <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
              We are forwarding your specifications to Sales Lead <strong>Kabir</strong> (+91 7007832410) on WhatsApp.
            </p>
            <div className="pt-2">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold"
              >
                Close Window
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
