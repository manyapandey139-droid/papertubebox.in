'use client';

import React from 'react';
import {
  Factory,
  ShieldCheck,
  Leaf,
  Clock,
  Sparkles,
  Award,
  Truck,
  CheckCircle2,
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/products';

const ADVANTAGES = [
  {
    icon: <Factory className="w-6 h-6 text-amber-700" />,
    title: 'Direct Kanpur Manufacturer',
    description:
      'We own and operate our manufacturing plant at Machhariya Road, Kanpur. No trading intermediaries or agency commissions — direct factory rates.',
  },
  {
    icon: <Sparkles className="w-6 h-6 text-amber-700" />,
    title: 'New Dual EoE + PP Over-Cap',
    description:
      'Tamper-evident aluminium foil pull-ring seal topped with reusable PP plastic cap for unmatched aroma, gas, and freshness preservation.',
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
    title: 'Food-Grade Certified Safety',
    description:
      'Internal barrier foil lining certified safe for direct contact with dry fruits, makhanas, dates, confectionery, teas, and spices.',
  },
  {
    icon: <Leaf className="w-6 h-6 text-green-600" />,
    title: '100% Recyclable Eco Kraft',
    description:
      'Multi-ply high-strength recycled kraft cardboard core that biodegrades naturally and commands respect from environmentally conscious consumers.',
  },
  {
    icon: <Truck className="w-6 h-6 text-blue-600" />,
    title: 'Pan-India Bilty & Freight Support',
    description:
      'Coordinated shipping via leading carriers (VRL, TCI, Safechem, Delhivery) with same-day LR/Bilty dispatch across all 28 states.',
  },
  {
    icon: <Clock className="w-6 h-6 text-yellow-700" />,
    title: 'Rapid 48-Hour Sample Dispatch',
    description:
      'Physical samples and custom mockups dispatched within 24 to 48 hours so you can test fitment before placing mass production orders.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 lg:py-24 bg-slate-50 text-slate-900 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider border border-amber-300">
            <Award className="w-3.5 h-3.5 text-amber-700" />
            <span>The Manufacturer Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950">
            Why Indian Brands Choose <span className="gold-gradient-text">Shamshad Enterprises</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            From emerging D2C brands to established FMCG corporations, we provide precision-engineered cylindrical packaging that protects flawlessly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADVANTAGES.map((adv, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-slate-200 hover:border-amber-400 shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {adv.icon}
                </div>
                <h3 className="text-lg font-black text-slate-900 group-hover:text-amber-800 transition-colors">
                  {adv.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {adv.description}
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs text-emerald-700 font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Factory Standard</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
