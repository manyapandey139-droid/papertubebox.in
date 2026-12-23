'use client';

import React, { useState, useEffect } from 'react';
import { X, Video, Calendar, Clock, CheckCircle2, MessageSquare, Phone } from 'lucide-react';
import { useVideoCalls } from '@/contexts/VideoCallContext';
import { useProducts } from '@/contexts/ProductContext';
import { useRegion, COUNTRY_CODES } from '@/contexts/RegionContext';
import { COMPANY_INFO } from '@/data/products';
import { VideoCallBooking } from '@/app/api/video-calls/route';

const TIME_SLOTS = [
  '10:00 AM - 12:00 PM IST',
  '12:00 PM - 02:00 PM IST',
  '02:00 PM - 04:00 PM IST',
  '04:00 PM - 06:30 PM IST',
];

export default function VideoCallModal() {
  const { isVideoModalOpen, closeVideoCallModal, preselectedProduct, bookVideoCall } = useVideoCalls();
  const { products } = useProducts();
  const { customer } = useRegion();

  const [formData, setFormData] = useState({
    customerName: '',
    countryCode: '+91',
    phone: '',
    productName: '',
    preferredDate: '',
    timeSlot: TIME_SLOTS[0],
    platform: 'WhatsApp Video Call' as VideoCallBooking['platform'],
    notes: '',
  });

  const [confirmedBooking, setConfirmedBooking] = useState<VideoCallBooking | null>(null);

  useEffect(() => {
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
    setFormData((prev) => ({
      ...prev,
      customerName: prev.customerName || customer.name || '',
      countryCode: customer.isLoggedIn ? customer.countryCode : prev.countryCode,
      phone: prev.phone || customer.phone || '',
      productName: preselectedProduct || prev.productName || products[0]?.name || 'Paper Tube Box',
      preferredDate: prev.preferredDate || tomorrow,
    }));
  }, [isVideoModalOpen, preselectedProduct, customer, products]);

  if (!isVideoModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const booked = await bookVideoCall(formData);
    setConfirmedBooking(booked);
  };

  const resetAndClose = () => {
    setConfirmedBooking(null);
    closeVideoCallModal();
  };

  return (
    <div className="fixed inset-0 z-[75] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative max-w-lg w-full bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 max-h-[92vh] overflow-y-auto space-y-5 animate-in zoom-in-95 duration-200">
        <button
          onClick={resetAndClose}
          aria-label="Close video call booking"
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {!confirmedBooking ? (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 text-indigo-900 border border-indigo-200 font-bold uppercase tracking-wider text-[10px]">
                <Video className="w-3.5 h-3.5 text-indigo-700" />
                <span>Live Product Inspection</span>
              </div>
              <h3 className="text-2xl font-black text-slate-950">Schedule a Video Call</h3>
              <p className="text-slate-600 leading-relaxed">
                Want to check box quality, lid closure, wall thickness, or size in person before ordering? Book a live factory video call with our team!
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Your Name / Brand *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul / Aroma Herbals"
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-indigo-600"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Video Platform *</label>
                <select
                  value={formData.platform}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      platform: e.target.value as VideoCallBooking['platform'],
                    })
                  }
                  className="w-full border border-slate-300 rounded-xl px-3 py-2 font-semibold text-slate-900"
                >
                  <option value="WhatsApp Video Call">WhatsApp Video Call</option>
                  <option value="Google Meet">Google Meet</option>
                  <option value="Zoom">Zoom Call</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">WhatsApp / Mobile Number *</label>
              <div className="flex gap-2">
                <select
                  value={formData.countryCode}
                  onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                  className="w-32 border border-slate-300 rounded-xl px-2 py-2 font-semibold"
                >
                  {COUNTRY_CODES.filter((c) => c.code !== 'OTHER').map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.code}
                    </option>
                  ))}
                </select>
                <div className="relative flex-1">
                  <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    placeholder="Phone number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl pl-8 pr-3 py-2 text-slate-900 focus:outline-none focus:border-indigo-600"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Select Product to Inspect *</label>
              <select
                value={formData.productName}
                onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 font-semibold text-slate-900"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name} ({p.diameter} × {p.height})
                  </option>
                ))}
                <option value="All Boxes & Custom Samples">All Boxes &amp; Custom Samples</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-indigo-600" /> Preferred Date *
                </label>
                <input
                  type="date"
                  required
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2 font-semibold text-slate-900"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-indigo-600" /> Time Slot *
                </label>
                <select
                  value={formData.timeSlot}
                  onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2 font-semibold text-slate-900"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Questions / Sizes to Show (Optional)</label>
              <textarea
                rows={2}
                placeholder="e.g. Want to see 500g dry fruit lid strength & printing sample"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-indigo-600"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black uppercase tracking-wider shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Video className="w-4 h-4" />
              <span>Confirm Video Call Appointment</span>
            </button>
          </form>
        ) : (
          <div className="py-4 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div className="space-y-1">
              <span className="text-xs font-bold text-indigo-800 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
                Booking ID: #{confirmedBooking.id}
              </span>
              <h3 className="text-2xl font-black text-slate-950">Video Call Scheduled!</h3>
              <p className="text-xs text-slate-600 max-w-sm mx-auto">
                Your live product inspection call for <strong>{confirmedBooking.productName}</strong> is booked for{' '}
                <strong>{confirmedBooking.preferredDate}</strong> ({confirmedBooking.timeSlot}) via{' '}
                <strong>{confirmedBooking.platform}</strong>.
              </p>
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Hello Kabir (Paper Tube Boxes), I have booked a Video Call (#${confirmedBooking.id}) to inspect *${confirmedBooking.productName}* on *${confirmedBooking.preferredDate}* (${confirmedBooking.timeSlot}) via ${confirmedBooking.platform}. My phone: ${confirmedBooking.countryCode} ${confirmedBooking.phone}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send Slot Confirmation to Kabir on WhatsApp</span>
              </a>
              <button
                onClick={resetAndClose}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
