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
    icon: <Factory className="w-6 h-6 text-amber-400" />,
    title: 'Direct Kanpur Manufacturer',
    description:
      'We own and operate our manufacturing plant at Machhariya Road, Kanpur. No trading intermediaries or agency commissions — pure factory direct pricing.',
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
    title: 'Food-Grade Certified Safety',
    description:
      'Aluminium barrier foil lining certified safe for direct contact with dry foods, confectionery, dates, teas, and spices without odor migration.',
  },
  {
    icon: <Leaf className="w-6 h-6 text-green-400" />,
    title: '100% Recyclable Eco Kraft',
    description:
      'Zero single-use plastics. Crafted from high-tensile multi-ply recycled kraft paperboard that biodegrades naturally and enhances your brand’s green credentials.',
  },
  {
    icon: <Truck className="w-6 h-6 text-blue-400" />,
    title: 'Pan-India Bilty & Freight Support',
    description:
      'Dedicated logistics officers (Noor Alam & Aditya Mathur) manage palletized shipping, same-day LR/Bilty dispatch, and doorstep transport tracking.',
  },
  {
    icon: <Sparkles className="w-6 h-6 text-purple-400" />,
    title: 'High-End Luxury Finishes',
    description:
      'State-of-the-art gold hot foil stamping, debossing, spot UV varnishing, and velvety soft-touch matte lamination that commands a premium on retail shelves.',
  },
  {
    icon: <Clock className="w-6 h-6 text-yellow-400" />,
    title: 'Rapid 48-Hour Sample Dispatch',
    description:
      'Physical samples dispatched within 24 to 48 hours so your team can test fit, review closures, and finalize artwork without delay.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 lg:py-24 bg-slate-900 text-white relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>The Manufacturer Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            Why Indian Brands Choose <span className="gold-gradient-text">Shamshad Enterprises</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            From emerging D2C brands to established FMCG corporations, we provide precision-engineered cylindrical packaging that looks incredible and protects flawlessly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADVANTAGES.map((adv, idx) => (
            <div
              key={idx}
              className="bg-slate-950/80 rounded-2xl p-6 border border-slate-800 hover:border-slate-700 transition-all space-y-4 flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {adv.icon}
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                  {adv.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {adv.description}
                </p>
              </div>
              <div className="pt-3 border-t border-slate-900 flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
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
