'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { COMPANY_INFO, PRODUCT_CATEGORIES, TEAM_CONTACTS } from '@/data/products';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 text-xs border-t border-slate-800">
      {/* Top Banner with Quick Contact Strip */}
      <div className="bg-gradient-to-r from-amber-600 via-amber-700 to-amber-600 text-white py-4 px-4 font-bold">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-sm">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-200" />
            <span>Ready to transform your brand packaging with premium paper tubes?</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                'Paper Tube Boxes Order / Sample Inquiry'
              )}`}
              className="px-4 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-black tracking-wide hover:bg-slate-800 transition-colors shadow-md inline-flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              <span>Email: {COMPANY_INFO.email}</span>
            </a>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                'Hello Kabir! I want to discuss a bulk custom paper tube order for my brand.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-1.5 rounded-xl bg-white text-slate-900 text-xs font-black uppercase tracking-wider hover:bg-slate-100 transition-colors shadow-md inline-flex items-center gap-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
              <span>WhatsApp Kabir: 7007832410</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1 & 2: Brand & Factory Details */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden shadow-sm border border-slate-700 bg-white p-0.5 shrink-0">
                <Image
                  src="/images/logo-ptb.jpg"
                  alt="Paper Tube Boxes Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <span className="font-black text-xl tracking-tight text-white">
                  PAPER TUBE <span className="text-amber-500">BOXES</span>
                </span>
                <p className="text-[10px] uppercase font-bold tracking-widest text-amber-400">
                  Paper Core &amp; Tube &bull; Full Packaging Solution
                </p>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed text-xs">
              Premier Indian manufacturer and supplier of customized cylindrical cardboard packaging, composite cans with Easy-Open (EoE) lids, and luxury dhoopbatti boxes for domestic &amp; export brands.
            </p>

            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                <ShieldCheck className="w-4 h-4" />
                <span>GST Registered: {COMPANY_INFO.gstin}</span>
              </div>
              <div className="text-[11px] text-slate-400 flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                <span>
                  {COMPANY_INFO.address.line1}, {COMPANY_INFO.address.locality}, {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} - {COMPANY_INFO.address.pincode}
                </span>
              </div>
            </div>
          </div>

          {/* Col 3: Product Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">Top Categories</h4>
            <ul className="space-y-2">
              {PRODUCT_CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products#${cat.slug}`}
                    className="hover:text-amber-400 transition-colors flex items-center justify-between"
                  >
                    <span>{cat.name}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/products" className="text-amber-400 font-bold hover:underline">
                  View All 12 Categories &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">Direct Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-amber-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#customizer" className="hover:text-amber-400 transition-colors text-amber-400 font-semibold">
                  3D Tube Customizer &amp; Calculator
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-amber-400 transition-colors">
                  Standard Pricing &amp; MOQ
                </Link>
              </li>
              <li>
                <Link href="/custom-packaging" className="hover:text-amber-400 transition-colors">
                  Custom Printing &amp; Finishes
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-amber-400 transition-colors">
                  Kanpur Manufacturing Plant
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-amber-400 transition-colors">
                  Contact &amp; Bilty Support
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-amber-400 transition-colors font-semibold text-emerald-400">
                  Track Order Status &amp; Bill
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-amber-400 transition-colors font-medium text-amber-300">
                  Terms &amp; Conditions (11 Rules)
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Direct Hotline & Officers */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">Contact &amp; Support</h4>
            <div className="space-y-2.5">
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Sales Lead (Kabir):</div>
                <a
                  href={`tel:${COMPANY_INFO.phonePrimary}`}
                  className="font-bold text-white hover:text-amber-400 transition-colors block text-sm"
                >
                  {COMPANY_INFO.phonePrimary}
                </a>
              </div>

              <div>
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Transportation &amp; Bilty:</div>
                <div className="text-slate-300 font-medium">Noor Alam: +91 74579 20519</div>
              </div>

              <div>
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Email Desk:</div>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-amber-400 hover:underline block"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-[11px]">
          <div>
            &copy; 2026 <strong>PAPER TUBE BOXES</strong> &bull; All Rights Reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-400 font-semibold">Full Packaging Solution</span>
            <span>&bull;</span>
            <Link href="/admin" className="text-slate-400 hover:text-amber-400 font-semibold transition-colors">
              Executive Admin Portal
            </Link>
            <span>&bull;</span>
            <span>Kanpur Nagar, Uttar Pradesh</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
