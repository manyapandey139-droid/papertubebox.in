'use client';

import React from 'react';
import Image from 'next/image';
import { Shield, Sparkles, Layers, Leaf, Check } from 'lucide-react';
import { LID_OPTIONS, COMPANY_INFO } from '@/data/products';

export default function LidOptionsSection() {
  const getIcon = (id: string) => {
    switch (id) {
      case 'easy-open-eoe-pp':
        return <Sparkles className="w-6 h-6 text-amber-700" />;
      case 'airtight-metal':
        return <Shield className="w-6 h-6 text-amber-600" />;
      case 'pp-plastic-lid':
        return <Layers className="w-6 h-6 text-blue-600" />;
      case 'rolled-paper-lid':
        return <Leaf className="w-6 h-6 text-emerald-600" />;
      default:
        return <Shield className="w-6 h-6 text-amber-600" />;
    }
  };

  return (
    <section id="lids" className="py-16 lg:py-24 bg-white text-slate-900 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider border border-amber-300">
            <Shield className="w-3.5 h-3.5 text-amber-700" />
            <span>Engineered Closures</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950">
            Precision Lid &amp; <span className="gold-gradient-text">Closure Options</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            From our new 100% airtight Easy Open (EoE) pull ring with reusable PP plastic cap to luxury gold electroplated metallic caps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {LID_OPTIONS.map((lid) => (
            <div
              key={lid.id}
              className={`rounded-3xl p-6 border shadow-md flex flex-col justify-between space-y-5 transition-all ${
                lid.id === 'easy-open-eoe-pp'
                  ? 'bg-amber-50/50 border-2 border-amber-500 shadow-xl'
                  : 'bg-white border-slate-200 hover:border-amber-400'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center">
                    {getIcon(lid.id)}
                  </div>
                  {lid.badge && (
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-600 text-white shadow-sm">
                      {lid.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-black text-slate-900">
                    {lid.name}
                  </h3>
                  <p className="text-xs text-amber-800 font-bold mt-0.5">{lid.subtitle}</p>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">{lid.description}</p>
                </div>

                {/* Features */}
                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  {lid.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-1.5 text-xs text-slate-700">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended For */}
              <div className="pt-3 border-t border-slate-100">
                <div className="text-[10px] uppercase font-bold text-slate-400 mb-1.5">
                  Best Suited For:
                </div>
                <div className="flex flex-wrap gap-1">
                  {lid.recommendedFor.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded text-[10px] bg-slate-100 text-slate-700 border border-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
