'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { Building2, Phone, Mail, MapPin, Clock, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const { t } = useApp();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6558F5] to-[#18B7A0] flex items-center justify-center text-white">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="font-black text-lg text-white tracking-tight">
                {t.brandClinic} <span className="text-[#18B7A0]">+</span> {t.brandPharmacy}
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              City Pharmacy & City Clinic - Dindigul Main Road, Chokkalingapuram, Melur Taluk, Madurai District, Pin Code: 625103. Trusted healthcare and 24/7 verified pharmacy.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#25B87A] font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Licensed Pharmacy & Certified Medical Clinic</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white text-base mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-[#6558F5] transition">Home</Link></li>
              <li><Link href="/pharmacy" className="hover:text-[#18B7A0] transition">City Pharmacy</Link></li>
              <li><Link href="/doctors" className="hover:text-[#6558F5] transition">City Clinic Doctors</Link></li>
              <li><Link href="/prescription" className="hover:text-[#FFB547] transition">Upload Prescription / PDF / XLS</Link></li>
              <li><Link href="/track" className="hover:text-[#25B87A] transition">Order Tracking</Link></li>
            </ul>
          </div>

          {/* Clinic & Pharmacy Hours */}
          <div>
            <h4 className="font-bold text-white text-base mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#FFB547]" />
              Working Hours
            </h4>
            <div className="space-y-3 text-sm text-slate-400">
              <div>
                <p className="font-semibold text-white">City Clinic Consultations</p>
                <p>Mon - Sat: 09:00 AM - 01:00 PM</p>
                <p>& 05:00 PM - 09:00 PM</p>
                <p className="text-xs text-[#F05D6C] mt-0.5">Sunday: Emergency Only</p>
              </div>
              <div>
                <p className="font-semibold text-white">City Pharmacy</p>
                <p className="text-[#25B87A] font-medium">24 Hours / 7 Days Open</p>
              </div>
            </div>
          </div>

          {/* Contact & Address */}
          <div>
            <h4 className="font-bold text-white text-base mb-4">Contact & Location</h4>
            <div className="space-y-3 text-sm text-slate-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#6558F5] shrink-0 mt-1" />
                <span>Dindigul Main Road, Chokkalingapuram, Melur Taluk, Madurai District - 625103</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#18B7A0] shrink-0" />
                <span>+91 8438678498</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#FFB547] shrink-0" />
                <span>care@cityclinicpharmacy.com</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} CITY CLINIC + CITY PHARMACY (Melur, Madurai). All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-slate-300 transition">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-300 transition">Terms of Service</Link>
            <Link href="/contact" className="hover:text-slate-300 transition">Help & Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
