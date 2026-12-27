'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  Mail,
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
  Globe,
  UserCheck,
  Video,
} from 'lucide-react';
import { COMPANY_INFO, PRODUCT_CATEGORIES } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useRegion } from '@/contexts/RegionContext';
import { useVideoCalls } from '@/contexts/VideoCallContext';
import { openSampleKitPopup } from '@/components/SampleKitPopup';

interface NavbarProps {
  onOpenQuoteModal?: () => void;
}

export default function Navbar({ onOpenQuoteModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);

  const { items, itemCount, setIsCartOpen, minOrderQty } = useCart();
  const { wishlistCount, setIsWishlistOpen } = useWishlist();
  const { customer, isExport, setIsLoginModalOpen } = useRegion();
  const { openVideoCallModal } = useVideoCalls();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Announcement & Region Pricing Bar */}
      <div className="bg-slate-900 text-slate-100 text-xs py-2 px-4 border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Left: GST & Kanpur Location */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-700/60 font-semibold tracking-wide text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              GSTIN: {COMPANY_INFO.gstin}
            </span>
            <span className="hidden md:inline-flex items-center gap-1 text-slate-300 text-xs">
              <MapPin className="w-3 h-3 text-amber-400" />
              Kanpur Direct Plant &bull; Min Order: {minOrderQty} Pcs &bull; +18% GST
            </span>
          </div>

          {/* Right: Customer Region Login + Phone & WhatsApp to Kabir */}
          <div className="flex items-center gap-3 text-xs font-medium ml-auto">
            <button
              onClick={() => setIsLoginModalOpen(true)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border cursor-pointer transition-colors ${
                isExport
                  ? 'bg-blue-950 text-blue-200 border-blue-600 hover:bg-blue-900'
                  : 'bg-amber-950 text-amber-200 border-amber-600 hover:bg-amber-900'
              }`}
            >
              {customer.isLoggedIn ? (
                <>
                  <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>
                    {customer.countryCode} {customer.phone} ({isExport ? 'Export' : 'India'})
                  </span>
                </>
              ) : (
                <>
                  <Globe className="w-3.5 h-3.5 text-amber-400" />
                  <span>Login (+91 / Global Price)</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                'Paper Tube Boxes Packaging Inquiry'
              )}`}
              className="hidden lg:flex items-center gap-1.5 text-slate-200 hover:text-amber-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-semibold">{COMPANY_INFO.email}</span>
            </a>

            <a
              href={`tel:${COMPANY_INFO.phonePrimary}`}
              className="hidden sm:flex items-center gap-1.5 text-slate-200 hover:text-amber-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-bold text-white">{COMPANY_INFO.phonePrimary}</span>
            </a>

            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                'Hello Kabir (Paper Tube Boxes), I am looking for custom paper tube boxes packaging quote.'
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
              <div className="relative w-11 h-11 rounded-xl overflow-hidden shadow-sm border border-slate-200 bg-white p-0.5 group-hover:scale-105 transition-transform shrink-0">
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
                  papertubeboxes.in &bull; Packaging Store
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1 font-semibold text-sm text-slate-700">
              <Link
                href="/#shop"
                className="px-3 py-2 rounded-xl hover:text-amber-700 hover:bg-slate-100 transition-colors font-bold text-amber-800"
              >
                Shop Boxes
              </Link>

              <button
                type="button"
                onClick={openSampleKitPopup}
                className="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 font-black text-xs inline-flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                <span>Sample Kit</span>
              </button>

              {/* Categories Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setCategoriesDropdownOpen(true)}
                onMouseLeave={() => setCategoriesDropdownOpen(false)}
              >
                <button className="flex items-center gap-1 px-3 py-2 rounded-xl hover:text-amber-700 hover:bg-slate-100 transition-colors cursor-pointer">
                  <span>Categories</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      categoriesDropdownOpen ? 'rotate-180 text-amber-600' : ''
                    }`}
                  />
                </button>

                {categoriesDropdownOpen && (
                  <div className="absolute top-full left-0 w-80 bg-white border border-slate-200 rounded-2xl shadow-2xl p-3 grid grid-cols-1 gap-1 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="px-3 py-1.5 text-[11px] font-black text-amber-700 uppercase tracking-wider border-b border-slate-100 flex items-center justify-between">
                      <span>Packaging Categories</span>
                      <Package className="w-3.5 h-3.5 text-amber-600" />
                    </div>
                    <div className="max-h-80 overflow-y-auto space-y-0.5 py-1">
                      {PRODUCT_CATEGORIES.map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/products#${cat.slug}`}
                          className="flex items-center justify-between px-3 py-2 rounded-xl text-xs text-slate-700 hover:text-amber-800 hover:bg-amber-50 transition-colors group"
                        >
                          <span className="font-semibold group-hover:text-amber-800">{cat.name}</span>
                          {cat.foodGrade && (
                            <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-bold">
                              Food Safe
                            </span>
                          )}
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
                href="/pricing"
                className="px-3 py-2 rounded-xl hover:text-amber-700 hover:bg-slate-100 transition-colors"
              >
                Rate List &amp; Export
              </Link>

              <Link
                href="/#customizer"
                className="px-3 py-2 rounded-xl hover:text-amber-700 hover:bg-slate-100 transition-colors flex items-center gap-1.5"
              >
                <Calculator className="w-4 h-4 text-amber-600" />
                <span>Custom Size</span>
              </Link>

              <Link
                href="/about"
                className="px-3 py-2 rounded-xl hover:text-amber-700 hover:bg-slate-100 transition-colors"
              >
                About Plant
              </Link>

              <Link
                href="/contact"
                className="px-3 py-2 rounded-xl hover:text-amber-700 hover:bg-slate-100 transition-colors"
              >
                Contact
              </Link>

              <Link
                href="/track-order"
                className="px-3 py-2 rounded-xl hover:text-amber-700 hover:bg-slate-100 transition-colors font-bold text-emerald-700"
              >
                Track Order
              </Link>
            </div>

            {/* Desktop Action Buttons: Wishlist, Cart, Quick Quote */}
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
                className="relative inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 font-bold text-xs transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-amber-700" />
                <span>Cart ({itemCount})</span>
              </button>

              <button
                onClick={() => openVideoCallModal()}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-bold text-xs text-indigo-800 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 transition-colors cursor-pointer"
                title="Schedule Video Call to View Products"
              >
                <Video className="w-3.5 h-3.5 text-indigo-600" />
                <span>Video Call</span>
              </button>

              <button
                onClick={onOpenQuoteModal}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 shadow-sm transition-all cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Get Quote</span>
              </button>
            </div>

            {/* Mobile Actions */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={() => setIsLoginModalOpen(true)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-800 text-[10px] font-bold"
              >
                {isExport ? 'Export' : '+91'}
              </button>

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
              <Link href="/#shop" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-slate-100 font-bold text-amber-800">
                Shop Paper Tube Boxes
              </Link>
              <Link href="/products" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-slate-100">
                All 12 Categories
              </Link>
              <Link href="/pricing" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-slate-100">
                Rate List &amp; Export Pricing
              </Link>
              <Link href="/#customizer" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-slate-100">
                Custom Box Calculator
              </Link>
              <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-slate-100">
                Kanpur Plant
              </Link>
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-slate-100">
                Contact &amp; Logistics
              </Link>
              <Link href="/track-order" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-slate-100 text-emerald-700 font-bold">
                Track Order Status &amp; Bill
              </Link>
              <Link href="/terms" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-slate-100 text-amber-800 font-bold">
                Terms &amp; Conditions
              </Link>
            </div>

            <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsLoginModalOpen(true);
                }}
                className="w-full py-2.5 rounded-xl font-bold text-xs text-slate-900 bg-slate-100 border border-slate-200"
              >
                {customer.isLoggedIn
                  ? `Signed in: ${customer.countryCode} ${customer.phone}`
                  : 'Login with Phone (+91 India / International Export)'}
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openVideoCallModal();
                }}
                className="w-full py-2.5 rounded-xl font-bold text-xs text-indigo-900 bg-indigo-50 border border-indigo-200 flex items-center justify-center gap-1.5"
              >
                <Video className="w-4 h-4 text-indigo-600" />
                <span>Book Video Call to View Products</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenQuoteModal) onOpenQuoteModal();
                }}
                className="w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-amber-600 shadow-sm"
              >
                Request Custom Sample / Rate Card
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
