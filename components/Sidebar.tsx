'use client';

import React from 'react';
import Link from 'next/link';
import { useApp, User } from '@/context/AppContext';
import { 
  Building2, Pill, Stethoscope, FileText, Truck, Briefcase, PhoneCall, 
  LayoutDashboard, ShieldCheck, UserCheck, Stethoscope as DoctorIcon, 
  Package, X, LogIn, LogOut, CheckCircle2 
} from 'lucide-react';

export default function Sidebar() {
  const { isSidebarOpen, setIsSidebarOpen, user, setUser, addNotification, setIsLoginOpen } = useApp();

  if (!isSidebarOpen) return null;

  const handleDemoLogin = (role: 'super_admin' | 'pharmacist' | 'clinic_admin' | 'delivery_staff' | 'customer') => {
    const demoUsers: Record<string, User> = {
      super_admin: { id: 'admin1', name: 'Dr. Ramesh Kumar (Super Admin)', email: 'admin@cityclinic.com', role: 'super_admin', phone: '8438678498' },
      pharmacist: { id: 'pharm1', name: 'Senthil Nathan (Chief Pharmacist)', email: 'pharmacist@cityrx.com', role: 'pharmacist', phone: '8438678498' },
      clinic_admin: { id: 'clinic1', name: 'Priya Sundaram (Clinic Manager)', email: 'clinic@cityclinic.com', role: 'clinic_admin', phone: '8438678498' },
      delivery_staff: { id: 'del1', name: 'Karthik Raja (Delivery Partner)', email: 'delivery@cityrx.com', role: 'delivery_staff', phone: '8438678498' },
      customer: { id: 'cust1', name: 'Anand Kumar (Customer)', email: 'customer@gmail.com', role: 'customer', phone: '8438678498' }
    };

    const selected = demoUsers[role];
    setUser(selected);
    addNotification('Logged In Successfully', `Welcome back, ${selected.name} (${role.replace('_', ' ').toUpperCase()})`);
    setIsSidebarOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
    addNotification('Logged Out', 'You have been successfully signed out.');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
        onClick={() => setIsSidebarOpen(false)} 
      />

      {/* Sidebar Drawer */}
      <div className="relative w-80 max-w-full bg-white h-full shadow-2xl z-10 flex flex-col overflow-y-auto">
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-[#6558F5] to-[#18B7A0] text-white flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center font-bold text-white shadow">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-base leading-tight">CITY CLINIC + RX</h3>
              <p className="text-[11px] text-indigo-100 font-medium">Melur, Madurai • 8438678498</p>
            </div>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current User Status Banner */}
        <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-indigo-100 text-[#6558F5] flex items-center justify-center font-bold text-sm">
                {user.name.charAt(0)}
              </div>
              <div className="overflow-hidden">
                <p className="font-bold text-xs text-slate-900 truncate">{user.name}</p>
                <span className="inline-block bg-[#6558F5] text-white text-[9px] px-1.5 py-0.5 rounded font-semibold uppercase">
                  {user.role ? user.role.replace('_', ' ') : 'USER'}
                </span>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-xs font-bold text-slate-700">Not Logged In</p>
              <p className="text-[11px] text-slate-500">Select portal or sign in below</p>
            </div>
          )}
          {user ? (
            <button 
              onClick={handleLogout}
              className="p-2 rounded-xl bg-red-50 text-[#F05D6C] hover:bg-red-100 text-xs font-bold flex items-center gap-1 transition"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          ) : (
            <button 
              onClick={() => { setIsSidebarOpen(false); setIsLoginOpen(true); }}
              className="px-3 py-1.5 rounded-xl bg-[#6558F5] text-white text-xs font-bold shadow hover:bg-indigo-700 transition flex items-center gap-1"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Login</span>
            </button>
          )}
        </div>

        {/* Administration & Portals Quick Access */}
        <div className="p-4 border-b border-slate-100 space-y-2">
          <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider px-1">
            Administration & Portals
          </p>

          <div className="space-y-1.5">
            {/* Super Admin */}
            <div className="p-3 rounded-2xl bg-purple-50/70 border border-purple-100 hover:bg-purple-100/70 transition flex items-center justify-between">
              <Link 
                href="/dashboard/super_admin" 
                onClick={() => setIsSidebarOpen(false)}
                className="flex items-center gap-2.5 flex-grow"
              >
                <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-xs text-purple-900">Super Administration</p>
                  <p className="text-[10px] text-purple-700">Staff, Salaries & System Master</p>
                </div>
              </Link>
              <button 
                onClick={() => handleDemoLogin('super_admin')}
                className="text-[10px] bg-purple-600 text-white font-bold px-2 py-1 rounded-lg hover:bg-purple-700 shadow transition"
              >
                Login
              </button>
            </div>

            {/* Clinic Admin */}
            <div className="p-3 rounded-2xl bg-indigo-50/70 border border-indigo-100 hover:bg-indigo-100/70 transition flex items-center justify-between">
              <Link 
                href="/dashboard/clinic_admin" 
                onClick={() => setIsSidebarOpen(false)}
                className="flex items-center gap-2.5 flex-grow"
              >
                <div className="w-8 h-8 rounded-xl bg-[#6558F5] text-white flex items-center justify-center">
                  <DoctorIcon className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-xs text-indigo-950">Clinic Administration</p>
                  <p className="text-[10px] text-indigo-700">Doctors, Fees & Appointments</p>
                </div>
              </Link>
              <button 
                onClick={() => handleDemoLogin('clinic_admin')}
                className="text-[10px] bg-[#6558F5] text-white font-bold px-2 py-1 rounded-lg hover:bg-indigo-700 shadow transition"
              >
                Login
              </button>
            </div>

            {/* Pharmacy Admin */}
            <div className="p-3 rounded-2xl bg-teal-50/70 border border-teal-100 hover:bg-teal-100/70 transition space-y-2">
              <div className="flex items-center justify-between">
                <Link 
                  href="/dashboard/pharmacist" 
                  onClick={() => setIsSidebarOpen(false)}
                  className="flex items-center gap-2.5 flex-grow"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#18B7A0] text-white flex items-center justify-center">
                    <Package className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-xs text-teal-950">Pharmacy Administration</p>
                    <p className="text-[10px] text-teal-700">Inventory, Purchase & Orders</p>
                  </div>
                </Link>
                <button 
                  onClick={() => handleDemoLogin('pharmacist')}
                  className="text-[10px] bg-[#18B7A0] text-white font-bold px-2 py-1 rounded-lg hover:bg-teal-600 shadow transition"
                >
                  Login
                </button>
              </div>
              <div className="pt-2 border-t border-teal-100 flex justify-between items-center text-[11px]">
                <Link 
                  href="/dashboard/pharmacist"
                  onClick={() => setIsSidebarOpen(false)}
                  className="font-bold text-[#18B7A0] hover:underline flex items-center gap-1"
                >
                  <span>+ Pharmacy Purchase Entry</span>
                </Link>
              </div>
            </div>

            {/* Customer Portal */}
            <div className="p-3 rounded-2xl bg-blue-50/70 border border-blue-100 hover:bg-blue-100/70 transition flex items-center justify-between">
              <Link 
                href="/dashboard/customer" 
                onClick={() => setIsSidebarOpen(false)}
                className="flex items-center gap-2.5 flex-grow"
              >
                <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                  <UserCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-xs text-blue-950">Customer Dashboard</p>
                  <p className="text-[10px] text-blue-700">Medical History, Prescriptions</p>
                </div>
              </Link>
              <button 
                onClick={() => handleDemoLogin('customer')}
                className="text-[10px] bg-blue-600 text-white font-bold px-2 py-1 rounded-lg hover:bg-blue-700 shadow transition"
              >
                Login
              </button>
            </div>

            {/* Delivery Partner */}
            <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-100 hover:bg-amber-100/70 transition flex items-center justify-between">
              <Link 
                href="/dashboard/delivery_staff" 
                onClick={() => setIsSidebarOpen(false)}
                className="flex items-center gap-2.5 flex-grow"
              >
                <div className="w-8 h-8 rounded-xl bg-[#FFB547] text-white flex items-center justify-center">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-xs text-amber-950">Delivery Staff Portal</p>
                  <p className="text-[10px] text-amber-700">Live Deliveries & Tracking</p>
                </div>
              </Link>
              <button 
                onClick={() => handleDemoLogin('delivery_staff')}
                className="text-[10px] bg-[#FFB547] text-white font-bold px-2 py-1 rounded-lg hover:bg-amber-600 shadow transition"
              >
                Login
              </button>
            </div>
          </div>
        </div>

        {/* General Navigation Links */}
        <div className="p-4 space-y-1">
          <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider px-1 mb-2">
            Platform Navigation
          </p>

          <Link 
            href="/" 
            onClick={() => setIsSidebarOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-xs text-slate-700 hover:bg-indigo-50 hover:text-[#6558F5] transition"
          >
            <Building2 className="w-4 h-4 text-[#6558F5]" />
            <span>Home & Quick Services</span>
          </Link>
          <Link 
            href="/pharmacy" 
            onClick={() => setIsSidebarOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-xs text-slate-700 hover:bg-teal-50 hover:text-[#18B7A0] transition"
          >
            <Pill className="w-4 h-4 text-[#18B7A0]" />
            <span>24/7 Online Pharmacy Store</span>
          </Link>
          <Link 
            href="/doctors" 
            onClick={() => setIsSidebarOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-xs text-slate-700 hover:bg-indigo-50 hover:text-[#6558F5] transition"
          >
            <Stethoscope className="w-4 h-4 text-[#6558F5]" />
            <span>Doctor Directory & Appointments</span>
          </Link>
          <Link 
            href="/prescription" 
            onClick={() => setIsSidebarOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-xs text-slate-700 hover:bg-amber-50 hover:text-[#FFB547] transition"
          >
            <FileText className="w-4 h-4 text-[#FFB547]" />
            <span>Upload Prescription (PDF/XLS/Scan)</span>
          </Link>
          <Link 
            href="/track" 
            onClick={() => setIsSidebarOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-xs text-slate-700 hover:bg-emerald-50 hover:text-[#25B87A] transition"
          >
            <Truck className="w-4 h-4 text-[#25B87A]" />
            <span>Live Order Tracking</span>
          </Link>
          <Link 
            href="/careers" 
            onClick={() => setIsSidebarOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-xs text-slate-700 hover:bg-indigo-50 hover:text-[#6558F5] transition"
          >
            <Briefcase className="w-4 h-4 text-[#6558F5]" />
            <span>Careers & Vacancies</span>
          </Link>
          <Link 
            href="/contact" 
            onClick={() => setIsSidebarOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-xs text-slate-700 hover:bg-indigo-50 hover:text-[#6558F5] transition"
          >
            <PhoneCall className="w-4 h-4 text-[#6558F5]" />
            <span>Contact & Location</span>
          </Link>
        </div>

        {/* Footer info */}
        <div className="mt-auto p-4 bg-slate-50 border-t border-slate-100 text-center">
          <p className="text-[11px] font-bold text-slate-700">CITY CLINIC & CITY PHARMACY</p>
          <p className="text-[10px] text-slate-500 mt-0.5">Dindigul Main Rd, Chokkalingapuram, Melur</p>
          <p className="text-[10px] text-[#6558F5] font-bold mt-1">Helpline: +91 8438678498</p>
        </div>
      </div>
    </div>
  );
}
