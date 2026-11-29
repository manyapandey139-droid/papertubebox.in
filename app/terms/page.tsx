import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import {
  FileText,
  CreditCard,
  Clock,
  RotateCcw,
  AlertTriangle,
  Search,
  Truck,
  Tag,
  Receipt,
  CloudLightning,
  Scale,
  ShieldCheck,
  Building,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/products';

export const metadata = {
  title: 'Terms & Conditions | Shamshad Enterprises & Co.',
  description:
    'Official Terms & Conditions for paper tube packaging manufacturing, advance payments, production lead times, and dispatch policies for Shamshad Enterprises & Co., Kanpur.',
};

export const TERMS_AND_CONDITIONS = [
  {
    number: 1,
    title: 'Payment Terms',
    icon: CreditCard,
    accent: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    description:
      '100% advance payment is required to confirm the order. Proforma invoice is issued upon quotation confirmation, and work commences once the advance is credited.',
    keyRule: '100% Advance Payment Mandatory',
  },
  {
    number: 2,
    title: 'Order Confirmation',
    icon: CheckCircle2,
    accent: 'bg-amber-50 text-amber-800 border-amber-200',
    description:
      'Production and raw material procurement will begin only after the advance payment is received and approved by our accounts team.',
    keyRule: 'Production Post-Payment',
  },
  {
    number: 3,
    title: 'Delivery Time',
    icon: Clock,
    accent: 'bg-blue-50 text-blue-800 border-blue-200',
    description:
      'Standard production time is 10 to 15 working days, depending on order quantity, cylinder diameter, custom printing, and finishing requirements.',
    keyRule: '10 To 15 Working Days Lead Time',
  },
  {
    number: 4,
    title: 'Replacement & Return',
    icon: RotateCcw,
    accent: 'bg-purple-50 text-purple-800 border-purple-200',
    description:
      'Products can be replaced or returned within 7 days of delivery only if they are damaged, defective, or supplied incorrectly as compared to approved samples.',
    keyRule: '7 Days Return Window (Defects Only)',
  },
  {
    number: 5,
    title: 'Customized Orders',
    icon: AlertTriangle,
    accent: 'bg-red-50 text-red-800 border-red-200',
    description:
      'Printed or custom-made packaging products cannot be returned or cancelled once production has started, unless there is an evident manufacturing defect.',
    keyRule: 'Non-Cancellable Once In Production',
  },
  {
    number: 6,
    title: 'Quality Check & Reporting',
    icon: Search,
    accent: 'bg-cyan-50 text-cyan-800 border-cyan-200',
    description:
      'Customers are requested to inspect the goods immediately at the time of delivery from the transporter and report any issues or discrepancies within 48 hours.',
    keyRule: 'Report Issues Within 48 Hours',
  },
  {
    number: 7,
    title: 'Transportation & Transit Risk',
    icon: Truck,
    accent: 'bg-amber-50 text-amber-900 border-amber-300',
    description:
      'Once the goods are handed over to the transporter/courier and Bilty / LR is generated, the risk transfers to the buyer. However, our dedicated logistics desk will provide full support in case of transit-related issues.',
    keyRule: 'Ex-Factory Kanpur / Transport Assistance',
  },
  {
    number: 8,
    title: 'Price Validity',
    icon: Tag,
    accent: 'bg-stone-50 text-stone-800 border-stone-200',
    description:
      'Raw material prices (kraft board, tin plate, tinplate lids) fluctuate. Prices are subject to change without prior notice unless a quotation has been confirmed with advance payment.',
    keyRule: 'Quotation Valid On Advance Lock',
  },
  {
    number: 9,
    title: 'GST & Invoicing',
    icon: Receipt,
    accent: 'bg-emerald-50 text-emerald-900 border-emerald-300',
    description:
      'GST will be charged extra as applicable (18% for paper packaging), unless otherwise specifically mentioned in the proforma invoice. Valid tax invoices with Input Tax Credit (ITC) pass-through are provided.',
    keyRule: 'GST Extra As Applicable',
  },
  {
    number: 10,
    title: 'Force Majeure',
    icon: CloudLightning,
    accent: 'bg-slate-50 text-slate-800 border-slate-300',
    description:
      'Delivery schedules may be affected due to circumstances beyond our control, such as natural disasters, industrial strikes, transport strikes/delays, raw material embargoes, or government restrictions.',
    keyRule: 'Unforeseen Contingencies Protection',
  },
  {
    number: 11,
    title: 'Legal Jurisdiction',
    icon: Scale,
    accent: 'bg-indigo-50 text-indigo-900 border-indigo-200',
    description:
      'All agreements, purchases, transactions, and potential disputes shall be subject to the exclusive jurisdiction of the competent courts of Kanpur, Uttar Pradesh, India only.',
    keyRule: 'Jurisdiction: Kanpur, UP Only',
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Banner */}
        <section className="bg-gradient-to-b from-white via-amber-50/30 to-slate-50 border-b border-slate-200 pt-12 pb-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider">
              <FileText className="w-3.5 h-3.5 text-amber-700" />
              <span>Commercial Terms &amp; Policies</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight">
              TERMS &amp; CONDITIONS
            </h1>

            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
              Official manufacturing, payment, production, return, and transportation terms of{' '}
              <strong className="text-slate-900">SHAMSHAD ENTERPRISES &amp; Co.</strong> Please read these terms carefully before placing custom packaging orders.
            </p>

            <div className="pt-2 text-xs text-slate-500 flex flex-wrap items-center justify-center gap-4">
              <span>Plant: Kanpur Nagar, Uttar Pradesh</span>
              <span>&bull;</span>
              <span>Effective Year: 2026</span>
              <span>&bull;</span>
              <span>Direct B2B Manufacturing</span>
            </div>
          </div>
        </section>

        {/* 11 Terms Grid */}
        <section className="py-12 lg:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-5">
            {TERMS_AND_CONDITIONS.map((term) => {
              const IconComp = term.icon;
              return (
                <div
                  key={term.number}
                  className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row items-start gap-5"
                >
                  <div className="flex items-center gap-3 sm:block shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-800 flex items-center justify-center font-black text-lg">
                      {term.number}
                    </div>
                  </div>

                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-black text-slate-950 flex items-center gap-2">
                        <IconComp className="w-4 h-4 text-amber-700 shrink-0" />
                        <span>
                          {term.number}. {term.title}
                        </span>
                      </h3>
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${term.accent}`}>
                        {term.keyRule}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {term.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Acknowledgement / Trust Box */}
          <div className="mt-12 p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl space-y-5 text-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto border border-amber-500/30">
              <ShieldCheck className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl sm:text-2xl font-black">
                Thank You for Choosing Shamshad Enterprises
              </h3>
              <p className="text-amber-400 font-semibold text-sm">
                Your Trusted Packaging Partner &bull; High-Tensile Paper Tubes &amp; Canisters
              </p>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
              For any clarification regarding custom mold development, proforma invoices, or urgent production scheduling, connect directly with our Sales &amp; Management team in Kanpur.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href="https://wa.me/917007832410?text=Namaste%20Kabir%20ji!%20I%20have%20reviewed%20the%20Terms%20%26%20Conditions%20and%20would%20like%20to%20proceed%20with%20an%20order."
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-2"
              >
                <span>Discuss Order with Kabir (7007832410)</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <Link
                href="/pricing"
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition-colors"
              >
                View Pricing &amp; MOQs
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
