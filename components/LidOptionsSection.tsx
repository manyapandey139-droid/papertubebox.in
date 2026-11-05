'use client';

import React from 'react';
import { Shield, Sparkles, Layers, Leaf, Check } from 'lucide-react';
import { LID_OPTIONS, COMPANY_INFO } from '@/data/products';

export default function LidOptionsSection() {
  const getIcon = (id: string) => {
    switch (id) {
      case 'airtight-metal':
        return <Shield className="w-6 h-6 text-amber-400" />;
      case 'easy-open-eoe':
        return <Sparkles className="w-6 h-6 text-blue-400" />;
      case 'pp-plastic-lid':
        return <Layers className="w-6 h-6 text-purple-400" />;
      case 'rolled-paper-lid':
        return <Leaf className="w-6 h-6 text-emerald-400" />;
      default:
        return <Shield className="w-6 h-6 text-amber-400" />;
    }
  };

  return (
    <section id="lids" className="py-16 lg:py-24 bg-slate-950 text-white relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
            <Shield className="w-3.5 h-3.5 text-amber-400" />
            <span>Engineered Closures</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            Precision Lid &amp; <span className="gold-gradient-text">Closure Options</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            From 100% airtight food seals to luxury gold electroplated metallic caps — pick the closure that matches your brand aesthetics and product shelf-life requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {LID_OPTIONS.map((lid) => (
            <div
              key={lid.id}
              className="bg-slate-900/90 rounded-3xl p-6 border border-slate-800 hover:border-amber-500/50 shadow-xl flex flex-col justify-between space-y-5 transition-all group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getIcon(lid.id)}
                  </div>
                  {lid.badge && (
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40">
                      {lid.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                    {lid.name}
                  </h3>
                  <p className="text-xs text-amber-400/90 font-medium mt-0.5">{lid.subtitle}</p>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">{lid.description}</p>
                </div>

                {/* Features */}
                <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                  {lid.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-1.5 text-xs text-slate-300">
                      <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended For */}
              <div className="pt-3 border-t border-slate-800/80">
                <div className="text-[10px] uppercase font-bold text-slate-500 mb-1.5">
                  Best Suited For:
                </div>
                <div className="flex flex-wrap gap-1">
                  {lid.recommendedFor.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded text-[10px] bg-slate-950 text-slate-400 border border-slate-800"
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
