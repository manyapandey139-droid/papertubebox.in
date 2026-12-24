'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { COMPANY_INFO, TEAM_CONTACTS } from '@/data/products';
import {
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Send,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    requirement: '',
  });
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailStatusMsg, setEmailStatusMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    confetti({ particleCount: 80, spread: 60 });
    const text = `*NEW CONTACT MESSAGE VIA WEBSITE (PAPER TUBE BOXES)*
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email || 'N/A'}
Requirement: ${formData.requirement}`;

    // Also notify Shamshadenterprisesmail@gmail.com silently in background
    fetch('/api/notify-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    }).catch(() => {});

    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleDirectEmailSend = async () => {
    if (!formData.name || !formData.phone || !formData.requirement) {
      setEmailStatusMsg('Please fill Name, Phone, and Packaging Requirement first.');
      return;
    }
    setSendingEmail(true);
    setEmailStatusMsg('');
    try {
      const res = await fetch('/api/notify-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        confetti({ particleCount: 70, spread: 60 });
        setEmailStatusMsg(`Your inquiry has been sent to ${COMPANY_INFO.email}!`);
      } else {
        window.location.href = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
          `Packaging Inquiry from ${formData.name}`
        )}&body=${encodeURIComponent(
          `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\n\nRequirement:\n${formData.requirement}`
        )}`;
      }
    } catch {
      window.location.href = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
        `Packaging Inquiry from ${formData.name}`
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\n\nRequirement:\n${formData.requirement}`
      )}`;
    } finally {
      setSendingEmail(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-slate-50 border-b border-slate-200 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider border border-amber-300">
            <Phone className="w-3.5 h-3.5 text-amber-700" />
            <span>Direct Plant Communication</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-950">
            Contact &amp; <span className="gold-gradient-text">Factory Orders</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Connect directly with sales leadership, schedule a Kanpur manufacturing facility visit, or track your in-transit Bilty consignments.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details & Cards (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-black uppercase tracking-widest text-amber-700">
                Official Head Office &amp; Works
              </span>
              <h2 className="text-3xl font-black text-slate-950">PAPER TUBE BOXES</h2>
              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900 text-sm">Manufacturing Plant Address</div>
                    <div className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {COMPANY_INFO.address.line1}, {COMPANY_INFO.address.locality}, {COMPANY_INFO.address.city}, {COMPANY_INFO.address.district}, {COMPANY_INFO.address.state} &bull; PIN: {COMPANY_INFO.address.pincode}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-slate-200 text-xs">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span className="text-slate-700 font-semibold">
                    GST Registration No: <strong>{COMPANY_INFO.gstin}</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Contacts Grid */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Direct Line Key Officers:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TEAM_CONTACTS.map((officer, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2 hover:border-amber-400 transition-colors"
                  >
                    <div className="text-[10px] text-amber-700 font-bold uppercase">{officer.role}</div>
                    <div className="font-black text-base text-slate-900">{officer.name}</div>
                    <a
                      href={`tel:${officer.phone}`}
                      className="text-xs text-slate-600 hover:text-slate-900 block font-semibold"
                    >
                      Call: {officer.phone}
                    </a>
                    <a
                      href={`https://wa.me/${officer.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp Directly</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* General Enquiries */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white border border-slate-200 flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-600" />
                <div>
                  <div className="text-[10px] text-slate-500 uppercase font-bold">Helpline (Kabir)</div>
                  <a href={`tel:${COMPANY_INFO.phonePrimary}`} className="text-sm font-bold text-slate-900 hover:text-amber-700">
                    {COMPANY_INFO.phonePrimary}
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-600" />
                <div>
                  <div className="text-[10px] text-slate-500 uppercase font-bold">Email Desk</div>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="text-sm font-bold text-slate-900 hover:text-amber-700">
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Message Form (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h3 className="text-2xl font-black text-slate-900">Send Direct Message</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Sales Lead Kabir responds within 15 minutes during factory working hours.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full Name / Brand"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 70078 32410"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Packaging Requirement *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Specify dimensions, quantity (e.g. 500 pcs), product type, lid choice (EoE + PP cap)..."
                    value={formData.requirement}
                    onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600 resize-none"
                  />
                </div>
              </div>

              {emailStatusMsg && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
                  {emailStatusMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="submit"
                  className="py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send on WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleDirectEmailSend}
                  disabled={sendingEmail}
                  className="py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-60 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-amber-400" />
                  <span>{sendingEmail ? 'Sending Email...' : 'Send via Email'}</span>
                </button>
              </div>

              <a
                href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                  'Paper Tube Packaging Requirement'
                )}`}
                className="block text-center text-[11px] font-bold text-slate-500 hover:text-amber-700"
              >
                Or open your Mail app: {COMPANY_INFO.email}
              </a>
            </form>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
