'use client';

import Link from 'next/link';
import { Building2, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F4F5FC] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 text-center shadow-xl space-y-6 border border-slate-100">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-[#6558F5] flex items-center justify-center mx-auto shadow">
          <Building2 className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-slate-900">404 - Page Not Found</h1>
          <p className="text-xs text-slate-500">
            The page you are looking for does not exist at City Clinic & City RX Pharmacy, Melur, Madurai.
          </p>
        </div>
        <Link 
          href="/"
          className="inline-flex items-center justify-center gap-2 bg-[#6558F5] hover:bg-indigo-700 text-white font-bold px-6 py-3 rounded-xl shadow transition text-sm"
        >
          <Home className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}
