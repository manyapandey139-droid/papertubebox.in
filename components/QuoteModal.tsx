'use client';

import React, { useState } from 'react';
import { X, Send, Sparkles, CheckCircle2, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import { COMPANY_INFO, PRODUCT_CATEGORIES } from '@/data/products';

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
    quantity: '1,000 Pcs',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Trigger celebratory confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });

    setSubmitted(true);

    // Format WhatsApp message
    const message = `*NEW PACKAGING ENQUIRY (PAPERTUBEBOX.IN)*
--------------------------------------
👤 *Client Name:* ${formData.name}
📞 *Contact Number:* ${formData.phone}
📦 *Product Category:* ${formData.category}
📏 *Dimensions:* Dia: ${formData.diameter} | Height: ${formData.height}
🔢 *Requirement Quantity:* ${formData.quantity}
📝 *Custom Notes:* ${formData.notes || 'Need sample & price quotation'}
--------------------------------------
Please send formal proforma invoice & physical sample details.`;

    const waUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;

    // Open WhatsApp after a short delay
    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative max-w-lg w-full bg-slate-900 rounded-3xl border border-slate-700 shadow-2xl overflow-hidden p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Quick Factory Quotation</span>
              </div>
              <h3 className="text-2xl font-black text-white">Get Instant Rate Card</h3>
              <p className="text-xs text-slate-400">
                Direct quote from Shamshad Enterprises &bull; Kanpur Factory
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                  Your Name / Brand *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikram Sharma / Aroma Organics"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                  WhatsApp / Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                    Packaging Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                    Order Quantity
                  </label>
                  <select
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="100 Pcs (Sample Batch)">100 Pcs (Sample)</option>
                    <option value="500 Pcs">500 Pcs</option>
                    <option value="1,000 Pcs">1,000 Pcs</option>
                    <option value="3,000 Pcs">3,000 Pcs</option>
                    <option value="5,000 Pcs">5,000 Pcs</option>
                    <option value="10,000+ Pcs">10,000+ Pcs (Bulk)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                    Inner Diameter
                  </label>
                  <select
                    value={formData.diameter}
                    onChange={(e) => setFormData({ ...formData, diameter: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="60 mm (Standard Dhoop)">60 mm</option>
                    <option value="65 mm (Spices & Teas)">65 mm</option>
                    <option value="76 mm (Dry Fruits)">76 mm</option>
                    <option value="83 mm (Khazoor & Cookies)">83 mm</option>
                    <option value="100 mm (Jumbo Hampers)">100 mm</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                    Tube Height
                  </label>
                  <select
                    value={formData.height}
                    onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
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
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                  Special Notes / Foil / Lid Choice
                </label>
                <textarea
                  rows={2}
                  placeholder="Need food-grade inner aluminium foil / gold metal lid / logo printing..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-amber-400 resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-black text-sm text-slate-950 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 hover:from-amber-300 hover:to-amber-500 shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
            >
              <Send className="w-4 h-4 text-slate-950" />
              <span>Submit &amp; Open WhatsApp Chat</span>
            </button>
          </form>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-black text-white">Inquiry Received!</h3>
            <p className="text-sm text-slate-300 max-w-sm mx-auto leading-relaxed">
              We are forwarding your requirements to Sales Lead <strong>Mr. Deepak Tiwari</strong> on WhatsApp.
            </p>
            <div className="pt-2">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition-colors"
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
