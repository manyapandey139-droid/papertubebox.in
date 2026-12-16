'use client';

import React, { useState } from 'react';
import { X, Globe, Phone, CheckCircle2, User, ShieldCheck, LogOut } from 'lucide-react';
import { COUNTRY_CODES, useRegion } from '@/contexts/RegionContext';

export default function PhoneLoginModal() {
  const {
    customer,
    isLoginModalOpen,
    setIsLoginModalOpen,
    loginWithPhone,
    logoutCustomer,
  } = useRegion();

  const [selectedCode, setSelectedCode] = useState(customer.countryCode || '+91');
  const [customCode, setCustomCode] = useState('+44');
  const [phone, setPhone] = useState(customer.phone || '');
  const [name, setName] = useState(customer.name || '');
  const [error, setError] = useState('');

  if (!isLoginModalOpen) return null;

  const effectiveCode = selectedCode === 'OTHER' ? customCode.trim() : selectedCode;
  const isIndiaSelection = effectiveCode === '+91';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const digitsOnly = phone.replace(/[^0-9]/g, '');
    if (digitsOnly.length < 6) {
      setError('Please enter a valid mobile or WhatsApp number.');
      return;
    }

    if (selectedCode === 'OTHER' && !effectiveCode.startsWith('+')) {
      setError('Custom country code must start with + (e.g. +39, +64).');
      return;
    }

    const foundCountry = COUNTRY_CODES.find((c) => c.code === selectedCode);
    const label =
      selectedCode === 'OTHER'
        ? `International (${effectiveCode})`
        : foundCountry?.label || `International (${effectiveCode})`;

    loginWithPhone({
      name: name || 'Valued Customer',
      phone: digitsOnly,
      countryCode: effectiveCode,
      countryLabel: label,
    });
    setIsLoginModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[65] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="relative max-w-md w-full bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-5 animate-in zoom-in-95 duration-200">
        <button
          onClick={() => setIsLoginModalOpen(false)}
          aria-label="Close login modal"
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-bold uppercase tracking-wider">
            <Globe className="w-3.5 h-3.5 text-amber-700" />
            <span>Regional Pricing Login</span>
          </div>
          <h3 className="text-2xl font-black text-slate-950">
            Sign In with Mobile Number
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Log in with your country code to view exact factory pricing for your region: <strong>+91 (India Domestic Rates)</strong> or <strong>International Numbers (Export Wholesale Rates)</strong>.
          </p>
        </div>

        {/* Live Pricing Tier Preview */}
        <div
          className={`p-3.5 rounded-2xl border text-xs flex items-center gap-3 ${
            isIndiaSelection
              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
              : 'bg-blue-50 border-blue-300 text-blue-900'
          }`}
        >
          <ShieldCheck className="w-5 h-5 shrink-0" />
          <div>
            <div className="font-black">
              {isIndiaSelection
                ? '🇮🇳 India Domestic Pricing (+91)'
                : `🌍 International Export Wholesale Pricing (${effectiveCode})`}
            </div>
            <div className="text-[11px] opacity-85">
              {isIndiaSelection
                ? 'Direct Kanpur plant prices starting ₹10/pc + 18% GST.'
                : 'Global Export Wholesale Price List rates across all sizes & finishes.'}
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Your Name / Business Name (Optional)
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="e.g. Kabir / Sunrise Foods"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-600"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700">
              Select Country Code &amp; Mobile Number *
            </label>
            <select
              value={selectedCode}
              onChange={(e) => setSelectedCode(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:border-amber-600 cursor-pointer"
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.label} — {c.region === 'india' ? 'Domestic Price' : 'Export Price'}
                </option>
              ))}
            </select>

            {selectedCode === 'OTHER' && (
              <input
                type="text"
                required
                placeholder="Enter Country Code (e.g. +39)"
                value={customCode}
                onChange={(e) => setCustomCode(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-sm font-mono font-bold text-slate-900 focus:outline-none focus:border-amber-600"
              />
            )}

            <div className="flex items-center gap-2">
              <div className="px-3.5 py-2.5 rounded-xl bg-slate-100 border border-slate-300 text-sm font-mono font-black text-slate-800 shrink-0">
                {effectiveCode}
              </div>
              <div className="relative flex-1">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  required
                  placeholder="Enter phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-600"
                />
              </div>
            </div>
          </div>

          {error && (
            <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              Continue with {isIndiaSelection ? 'India Domestic Prices' : 'Export Wholesale Prices'}
            </span>
          </button>
        </form>

        {customer.isLoggedIn && (
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>
              Signed in: <strong>{customer.countryCode} {customer.phone}</strong>
            </span>
            <button
              onClick={() => {
                logoutCustomer();
                setIsLoginModalOpen(false);
              }}
              className="inline-flex items-center gap-1 text-red-600 font-bold hover:underline cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
