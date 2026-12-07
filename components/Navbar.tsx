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
  MapPin,
  ShoppingBag,
  Heart,
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useProducts } from '@/contexts/ProductContext';

interface NavbarProps {
  onOpenQuoteModal?: () => void;
}

export default function Navbar({ onOpenQuoteModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);

  const { items, itemCount, setIsCartOpen } = useCart();
  const { wishlistCount, setIsWishlistOpen } = useWishlist();
  const { products } = useProducts();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const visibleProducts = products.filter((p) => p.inStock !== false);

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-slate-900 text-slate-100 text-xs py-2 px-4 border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-700/60 font-semibold tracking-wide text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              GSTIN: {COMPANY_INFO.gstin}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-slate-300 text-xs">
              <MapPin className="w-3 h-3 text-amber-400" />
              Kanpur Direct Manufacturing Plant &bull; Min. Order: 500 Pcs
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium ml-auto">
            <a
              href={`tel:${COMPANY_INFO.phonePrimary}`}
              className="flex items-center gap-1.5 text-slate-200 hover:text-amber-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-bold text-white">Call: {COMPANY_INFO.phonePrimary}</span>
            </a>
            <span className="text-slate-600 hidden sm:inline">|</span>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                'Hello Kabir (Paper Tube Boxes), I am looking for a custom paper tube boxes quote.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-bold transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Kabir</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky White Navbar */}
      <nav
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-2.5 border-b border-slate-200'
            : 'bg-white py-3.5 border-b border-slate-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden shadow-sm border border-slate-200 bg-white p-0.5 group-hover:scale-105 transition-transform shrink-0">
                <Image
                  src="/images/logo-ptb.jpg"
                  alt="Paper Tube Boxes Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-lg sm:text-xl tracking-tight text-slate-900 group-hover:text-amber-700 transition-colors">
                  PAPER TUBE <span className="text-amber-600">BOXES</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">
                  PaperTubeBoxes.in &bull; Packaging Store
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1 font-semibold text-sm text-slate-700">
              <Link
                href="/"
                className="px-3 py-2 rounded-xl hover:text-amber-700 hover:bg-slate-100 transition-colors"
              >
                Home
              </Link>

              <Link
                href="/#quick-shop"
                className="px-3 py-2 rounded-xl hover:text-amber-700 hover:bg-amber-50 text-amber-700 font-bold transition-colors"
              >
                Shop Boxes
              </Link>

              {/* Products Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setCategoriesDropdownOpen(true)}
                onMouseLeave={() => setCategoriesDropdownOpen(false)}
              >
                <button className="flex items-center gap-1 px-3 py-2 rounded-xl hover:text-amber-700 hover:bg-slate-100 transition-colors cursor-pointer">
                  <span>All Products ({visibleProducts.length})</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      categoriesDropdownOpen ? 'rotate-180 text-amber-600' : ''
                    }`}
                  />
                </button>

                {categoriesDropdownOpen && (
                  <div className="absolute top-full left-0 w-80 bg-white border border-slate-200 rounded-2xl shadow-2xl p-3 grid grid-cols-1 gap-1 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="px-3 py-1.5 text-[11px] font-black text-amber-700 uppercase tracking-wider border-b border-slate-100 flex items-center justify-between">
                      <span>Product Catalog</span>
                      <Package className="w-3.5 h-3.5 text-amber-600" />
                    </div>
                    <div className="max-h-80 overflow-y-auto space-y-0.5 py-1">
                      {visibleProducts.map((prod) => (
                        <Link
                          key={prod.id}
                          href={`/products/${prod.slug}`}
                          className="flex items-center justify-between px-3 py-2 rounded-xl text-xs text-slate-700 hover:text-amber-800 hover:bg-amber-50 transition-colors group"
                        >
                          <span className="font-semibold group-hover:text-amber-800 truncate pr-2">
                            {prod.name}
                          </span>
                          <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-bold shrink-0">
                            ₹{prod.unitPrice}
                          </span>
                        </Link>
                      ))}
                    </div>
                    <div className="pt-2 border-t border-slate-100">
                      <Link
                        href="/products"
                        className="block text-center text-xs font-bold text-amber-700 hover:text-amber-800 py-1"
                      >
                        View Complete Catalog &rarr;
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/#customizer"
                className="px-3 py-2 rounded-xl hover:text-amber-700 hover:bg-slate-100 transition-colors flex items-center gap-1.5"
              >
                <Calculator className="w-4 h-4 text-amber-600" />
                <span>Price Calculator</span>
              </Link>

              <Link
                href="/pricing"
                className="px-3 py-2 rounded-xl hover:text-amber-700 hover:bg-slate-100 transition-colors"
              >
                Pricing &amp; MOQ
              </Link>

              <Link
                href="/contact"
                className="px-3 py-2 rounded-xl hover:text-amber-700 hover:bg-slate-100 transition-colors"
              >
                Contact
              </Link>
            </div>

            {/* Desktop Action Buttons */}
            <div className="hidden lg:flex items-center gap-2.5">
              <button
                onClick={() => setIsWishlistOpen(true)}
                aria-label="Wishlist"
                className="relative p-2.5 rounded-xl hover:bg-slate-100 text-slate-700 hover:text-red-500 transition-colors cursor-pointer"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-black flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setIsCartOpen(true)}
                aria-label="Cart"
                className="relative inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-amber-50 text-slate-800 hover:text-amber-800 border border-slate-200 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="text-xs font-bold">Cart</span>
                {itemCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-amber-600 text-white text-[10px] font-black">
                    {items.length}
                  </span>
                )}
              </button>

              <button
                onClick={onOpenQuoteModal}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-700 shadow-md shadow-amber-600/20 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Get Quote</span>
              </button>
            </div>

            {/* Mobile Actions */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={() => setIsCartOpen(true)}
                aria-label="Cart"
                className="relative p-2 rounded-lg bg-slate-100 text-slate-700"
              >
                <ShoppingBag className="w-5 h-5" />
                {items.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-600 text-white text-[9px] font-bold flex items-center justify-center">
                    {items.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle mobile menu"
                className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slide-down Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
            <div className="grid grid-cols-1 gap-1 text-sm font-semibold text-slate-800">
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-slate-100">
                Home
              </Link>
              <Link
                href="/#quick-shop"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl bg-amber-50 text-amber-800 font-bold"
              >
                Shop Boxes (Quick Order)
              </Link>
              <Link
                href="/products"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl hover:bg-slate-100 flex items-center justify-between"
              >
                <span>All Products ({visibleProducts.length})</span>
                <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-bold">
                  View
                </span>
              </Link>
              <Link
                href="/#customizer"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl hover:bg-slate-100 flex items-center gap-2"
              >
                <Calculator className="w-4 h-4 text-amber-700" />
                <span>Custom Size &amp; Price Calculator</span>
              </Link>
              <Link href="/pricing" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-slate-100">
                Pricing &amp; MOQ
              </Link>
              <Link href="/custom-packaging" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-slate-100">
                Custom Printing &amp; Finishes
              </Link>
              <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-slate-100">
                Kanpur Manufacturing Plant
              </Link>
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-slate-100">
                Contact &amp; Logistics
              </Link>
              <Link href="/terms" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-slate-100 text-amber-800 font-bold">
                Terms &amp; Conditions
              </Link>
            </div>

            <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenQuoteModal) onOpenQuoteModal();
                }}
                className="w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-amber-600 shadow-sm"
              >
                Request Custom Sample / Rate Card
              </button>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Hello Kabir, I need a custom packaging quote from Paper Tube Boxes.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl font-bold text-xs text-center text-emerald-800 bg-emerald-100 border border-emerald-300 flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-emerald-700" />
                <span>WhatsApp Kabir: 7007832410</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
