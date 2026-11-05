'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  MessageSquare,
  ShieldCheck,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  Package,
  Calculator,
  Truck,
  MapPin,
} from 'lucide-react';
import { COMPANY_INFO, PRODUCT_CATEGORIES } from '@/data/products';

interface NavbarProps {
  onOpenQuoteModal?: () => void;
}

export default function Navbar({ onOpenQuoteModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Announcement & Verification Bar */}
      <div className="bg-slate-950 text-slate-200 text-xs py-2 px-4 border-b border-amber-900/40">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Left: GST & Factory Trust */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 font-semibold tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Govt. Registered GST: {COMPANY_INFO.gstin}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-slate-400">
              <MapPin className="w-3 h-3 text-amber-500" />
              Kanpur Direct Manufacturing Facility
            </span>
          </div>

          {/* Right: Direct Hotline & WhatsApp */}
          <div className="flex items-center gap-4 text-xs font-medium ml-auto">
            <a
              href={`tel:${COMPANY_INFO.phonePrimary}`}
              className="flex items-center gap-1.5 hover:text-amber-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden md:inline text-slate-400">Hotline:</span>
              <span className="font-semibold text-white">{COMPANY_INFO.phonePrimary}</span>
            </a>
            <span className="text-slate-700 hidden sm:inline">|</span>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                'Hello Shamshad Enterprises, I am looking for custom paper tube boxes packaging quote.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <nav
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-slate-900/95 backdrop-blur-md shadow-xl py-3 border-b border-slate-800'
            : 'bg-slate-900 py-4 border-b border-slate-800/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden shadow-md border border-amber-600/40 bg-white p-0.5 group-hover:scale-105 transition-transform">
                <Image
                  src="/images/logo-shamshad.jpg"
                  alt="Shamshad Paper Core & Tube Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-xl tracking-tight text-white group-hover:text-amber-400 transition-colors">
                    PAPER TUBE BOX<span className="text-amber-500">.IN</span>
                  </span>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-amber-500/90">
                  Powered by Shamshad Enterprises & Co.
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1 font-medium text-sm text-slate-300">
              <Link
                href="/"
                className="px-3 py-2 rounded-lg hover:text-white hover:bg-slate-800/60 transition-colors"
              >
                Home
              </Link>

              {/* Products Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setCategoriesDropdownOpen(true)}
                onMouseLeave={() => setCategoriesDropdownOpen(false)}
              >
                <button className="flex items-center gap-1 px-3 py-2 rounded-lg hover:text-white hover:bg-slate-800/60 transition-colors">
                  <span>Products (12 Categories)</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      categoriesDropdownOpen ? 'rotate-180 text-amber-400' : ''
                    }`}
                  />
                </button>

                {categoriesDropdownOpen && (
                  <div className="absolute top-full left-0 w-80 bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl p-3 grid grid-cols-1 gap-1 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="px-3 py-1.5 text-[11px] font-bold text-amber-400 uppercase tracking-wider border-b border-slate-800 flex items-center justify-between">
                      <span>Packaging Categories</span>
                      <Package className="w-3.5 h-3.5" />
                    </div>
                    <div className="max-h-80 overflow-y-auto space-y-0.5 py-1">
                      {PRODUCT_CATEGORIES.map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/products#${cat.slug}`}
                          className="flex items-center justify-between px-3 py-2 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-slate-800 transition-colors group"
                        >
                          <span className="font-semibold group-hover:text-amber-300">
                            {cat.name}
                          </span>
                          {cat.foodGrade && (
                            <span className="text-[9px] bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-800">
                              Food Safe
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                    <div className="pt-2 border-t border-slate-800">
                      <Link
                        href="/products"
                        className="block text-center text-xs font-bold text-amber-400 hover:text-amber-300 py-1"
                      >
                        View Complete Catalog &rarr;
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/#customizer"
                className="px-3 py-2 rounded-lg hover:text-white hover:bg-slate-800/60 transition-colors flex items-center gap-1.5"
              >
                <Calculator className="w-3.5 h-3.5 text-amber-400" />
                <span>Tube Customizer</span>
              </Link>

              <Link
                href="/pricing"
                className="px-3 py-2 rounded-lg hover:text-white hover:bg-slate-800/60 transition-colors"
              >
                Pricing & MOQ
              </Link>

              <Link
                href="/custom-packaging"
                className="px-3 py-2 rounded-lg hover:text-white hover:bg-slate-800/60 transition-colors"
              >
                Custom Printing
              </Link>

              <Link
                href="/about"
                className="px-3 py-2 rounded-lg hover:text-white hover:bg-slate-800/60 transition-colors"
              >
                Factory & GST
              </Link>

              <Link
                href="/contact"
                className="px-3 py-2 rounded-lg hover:text-white hover:bg-slate-800/60 transition-colors"
              >
                Contact & Logistics
              </Link>
            </div>

            {/* Desktop Action Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={onOpenQuoteModal}
                className="relative inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 hover:from-amber-300 hover:to-amber-500 shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-slate-950" />
                <span>Instant Quote</span>
              </button>
            </div>

            {/* Mobile Menu Hamburger */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={onOpenQuoteModal}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 text-slate-950"
              >
                Quote
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle mobile menu"
                className="p-2 rounded-lg bg-slate-800 text-slate-200 hover:text-white hover:bg-slate-700"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slide-out Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
            <div className="grid grid-cols-1 gap-1 text-sm font-medium text-slate-200">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-800"
              >
                Home
              </Link>
              <Link
                href="/products"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-800 flex items-center justify-between"
              >
                <span>All 12 Product Categories</span>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full">
                  Explore
                </span>
              </Link>
              <Link
                href="/#customizer"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-800 text-amber-400 font-semibold flex items-center gap-2"
              >
                <Calculator className="w-4 h-4" />
                <span>Interactive Tube Customizer</span>
              </Link>
              <Link
                href="/pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-800"
              >
                Transparent Pricing & MOQ
              </Link>
              <Link
                href="/custom-packaging"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-800"
              >
                Custom Printing & Foil Stamping
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-800"
              >
                Kanpur Factory & GST Certificate
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-800"
              >
                Contact & Bilty Support
              </Link>
            </div>

            <div className="pt-3 border-t border-slate-800 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenQuoteModal) onOpenQuoteModal();
                }}
                className="w-full py-3 rounded-xl font-bold text-center text-slate-950 bg-amber-500 shadow-md"
              >
                Request Custom Sample / Quote
              </button>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Hello Deepak Ji, I need custom packaging quote from Paper Tube Box.in'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl font-bold text-center text-emerald-400 bg-emerald-950/60 border border-emerald-800/80 flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp: +91 {COMPANY_INFO.phoneDirectSales}</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
