'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { MapPin, Phone, Mail, Clock, ShieldCheck, QrCode, Send, CheckCircle2, Edit3 } from 'lucide-react';

export default function ContactPage() {
  const { addNotification } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isEditingMap, setIsEditingMap] = useState(false);
  const [mapAddress, setMapAddress] = useState('Dindigul Main Road, Chokkalingapuram, Melur Taluk, Madurai District - 625103');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) return;
    setSubmitted(true);
    addNotification('Message Sent', 'Our support team will contact you within 2 hours.');
  };

  return (
    <div className="min-h-screen bg-[#F4F5FC] py-12 px-4 sm:px-6 lg:px-8 pb-24">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="bg-gradient-to-r from-[#6558F5] via-indigo-700 to-[#18B7A0] rounded-3xl p-8 sm:p-12 text-white shadow-xl space-y-3">
          <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold text-[#FFB547]">
            Get in Touch & Location
          </span>
          <h1 className="text-3xl sm:text-4xl font-black">City Clinic & City Pharmacy</h1>
          <p className="text-sm text-indigo-100 max-w-xl">
            Dindigul Main Road, Chokkalingapuram, Melur Taluk, Madurai District - 625103. Open 24/7 for pharmacy delivery and expert clinical care.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Details & Info */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-8">
            <h3 className="text-2xl font-black text-slate-900">Contact Information</h3>

            <div className="space-y-6 text-sm text-slate-600">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-[#6558F5] flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-slate-900">Registered Location</h4>
                    <button 
                      onClick={() => setIsEditingMap(!isEditingMap)}
                      className="text-xs text-[#6558F5] font-bold flex items-center gap-1 hover:underline"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>{isEditingMap ? 'Save Address' : 'Edit Map/Address'}</span>
                    </button>
                  </div>
                  {isEditingMap ? (
                    <textarea 
                      value={mapAddress}
                      onChange={e => setMapAddress(e.target.value)}
                      className="w-full mt-2 bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-900"
                      rows={2}
                    />
                  ) : (
                    <p className="mt-1">{mapAddress}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 text-[#18B7A0] flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Telephone & WhatsApp</h4>
                  <p className="mt-1 font-bold text-slate-800">+91 8438678498</p>
                  <p className="text-xs text-emerald-600 font-semibold mt-0.5">WhatsApp Helpline active 24/7</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#FFB547] flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Working Hours</h4>
                  <p className="mt-1">City Clinic: Mon - Sat (09:00 AM - 01:00 PM & 05:00 PM - 09:00 PM)</p>
                  <p className="text-teal-600 font-semibold mt-0.5">City Pharmacy: 24 Hours Open</p>
                </div>
              </div>
            </div>

            {/* Map Embed or Card */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 h-64 bg-slate-100 relative flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px]"></div>
              <div className="relative z-10 text-center p-6 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg max-w-sm mx-4 space-y-2">
                <MapPin className="w-8 h-8 text-[#6558F5] mx-auto animate-bounce" />
                <h4 className="font-bold text-sm text-slate-900">City Clinic & City Pharmacy</h4>
                <p className="text-xs text-slate-600">{mapAddress}</p>
                <a 
                  href={`https://maps.google.com/?q=${encodeURIComponent(mapAddress)}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block mt-2 bg-[#6558F5] text-white text-xs font-bold px-4 py-2 rounded-xl shadow"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
            <h3 className="text-2xl font-black text-slate-900 mb-6">Send Us a Message</h3>

            {submitted ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 bg-emerald-50 text-[#25B87A] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-lg text-slate-900">Message Received!</h4>
                <p className="text-xs text-slate-500">Thank you for reaching out. Our support staff will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Your Name *</label>
                  <input 
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Anand Kumar"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#6558F5]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                  <input 
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#6558F5]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Message / Inquiry *</label>
                  <textarea 
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder="How can we help you with your health or pharmacy order today?"
                    rows={4}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#6558F5]"
                    required
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-[#6558F5] hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl shadow-lg transition flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
