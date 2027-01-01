'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { 
  Building2, Pill, Stethoscope, FileText, ShoppingCart, 
  User as UserIcon, Globe, Bell, Menu, X, PhoneCall, ShieldCheck, Truck, LayoutDashboard, Briefcase, Calendar 
} from 'lucide-react';

export default function Navbar() {
  const { lang, setLang, t, user, setUser, cart, setIsCartOpen, setIsLoginOpen, setIsSidebarOpen, notifications } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [selectedNotif, setSelectedNotif] = useState<any | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const totalCartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const unreadNotifs = notifications.filter(n => !n.read).length;

  const handleLogout = () => {
    setUser(null);
    setUserMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-md">
        {/* Top emergency & hours banner */}
        <div className="bg-[#6558F5] text-white text-xs py-1.5 px-4">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1 font-medium">
                <PhoneCall className="w-3.5 h-3.5 text-[#FFB547]" /> 
                {t.emergencyHelpline}
              </span>
              <span className="hidden md:inline text-indigo-100">|</span>
              <span className="hidden md:inline text-indigo-100">
                {t.clinicHours}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="bg-[#18B7A0] text-white px-2 py-0.5 rounded-full text-[10px] font-semibold animate-pulse">
                {t.pharmacyStatus}
              </span>
              <button 
                onClick={() => setLang(lang === 'en' ? 'ta' : 'en')}
                className="flex items-center gap-1 bg-white/10 hover:bg-white/20 px-2 py-0.5 rounded transition font-medium"
              >
                <Globe className="w-3 h-3 text-[#FFB547]" />
                {lang === 'en' ? 'தமிழ்' : 'English'}
              </button>
            </div>
          </div>
        </div>

        {/* Main Nav Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Brand Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#6558F5] to-[#18B7A0] flex items-center justify-center text-white shadow-lg shadow-indigo-200 group-hover:scale-105 transition">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <div className="font-black text-xl tracking-tight text-slate-900 flex items-center gap-2">
                  <span className="text-[#6558F5]">{t.brandClinic}</span>
                  <span className="text-slate-300">+</span>
                  <span className="text-[#18B7A0]">{t.brandPharmacy}</span>
                </div>
                <p className="text-[11px] font-medium text-slate-500">{t.tagline}</p>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              <Link href="/" className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#6558F5] hover:bg-indigo-50 transition">
                {t.home}
              </Link>
              <Link href="/pharmacy" className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#18B7A0] hover:bg-teal-50 transition flex items-center gap-1.5">
                <Pill className="w-4 h-4 text-[#18B7A0]" />
                {t.pharmacy}
              </Link>
              <Link href="/doctors" className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#6558F5] hover:bg-indigo-50 transition flex items-center gap-1.5">
                <Stethoscope className="w-4 h-4 text-[#6558F5]" />
                {t.doctors}
              </Link>
              <Link href="/prescription" className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#FFB547] hover:bg-amber-50 transition flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#FFB547]" />
                {t.prescription}
              </Link>
              <Link href="/track" className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#25B87A] hover:bg-emerald-50 transition flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#25B87A]" />
                {t.trackOrder}
              </Link>
              <Link href="/careers" className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#6558F5] hover:bg-indigo-50 transition flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-[#6558F5]" />
                <span>Careers</span>
              </Link>
              <Link href="/contact" className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#6558F5] hover:bg-indigo-50 transition">
                {t.contact}
              </Link>
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="ml-2 px-3.5 py-2 rounded-xl text-sm font-bold bg-indigo-50 hover:bg-indigo-100 text-[#6558F5] transition flex items-center gap-1.5 shadow-sm"
              >
                <ShieldCheck className="w-4 h-4 text-[#6558F5]" />
                <span>Portals & Logins</span>
              </button>
            </nav>

            {/* Right Action Icons & User Menu */}
            <div className="flex items-center gap-3">
              {/* Cart Button */}
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 rounded-xl bg-slate-100 hover:bg-indigo-50 hover:text-[#6558F5] text-slate-700 transition"
                title="Shopping Cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {totalCartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#F05D6C] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow">
                    {totalCartCount}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => setNotifOpen(!notifOpen)}
                  className="relative p-2.5 rounded-xl bg-slate-100 hover:bg-indigo-50 hover:text-[#6558F5] text-slate-700 transition"
                  title="Notifications"
                >
                  <Bell className="w-5 h-5" />
                  {unreadNotifs > 0 && (
                    <span className="absolute -top-1 -right-1 bg-[#FFB547] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow">
                      {unreadNotifs}
                    </span>
                  )}
                </button>

                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 py-3 z-50">
                    <div className="px-4 pb-2 border-b border-slate-100 flex justify-between items-center">
                      <h4 className="font-bold text-slate-900 text-sm">Notifications</h4>
                      <span className="text-xs text-[#6558F5] font-semibold">{unreadNotifs} unread</span>
                    </div>
                    <div className="max-h-72 overflow-y-auto divide-y divide-slate-50">
                      {notifications.map(n => (
                        <div 
                          key={n.id} 
                          onClick={() => { setSelectedNotif(n); setNotifOpen(false); }}
                          className="p-3 hover:bg-indigo-50/60 transition cursor-pointer"
                        >
                          <div className="flex items-center justify-between">
                            <p className="font-bold text-xs text-slate-800">{n.title}</p>
                            {n.type === 'prescription' && (
                              <span className="bg-amber-100 text-amber-800 text-[9px] font-bold px-2 py-0.5 rounded-full">PDF Rx</span>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">{n.message}</p>
                          <span className="text-[10px] text-slate-400 mt-1 block">{n.time} • Click to view details</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

      {/* Notification Details Modal */}
      {selectedNotif && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl space-y-6 relative border border-slate-100">
            <button 
              onClick={() => setSelectedNotif(null)}
              className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-3">
              <span className="bg-indigo-50 text-[#6558F5] text-xs font-bold px-3 py-1 rounded-full uppercase">
                {selectedNotif.type === 'prescription' ? 'Online Prescription' : 'Notification'} Details
              </span>
              <h3 className="text-xl font-black text-slate-900">{selectedNotif.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{selectedNotif.message}</p>
              <span className="text-xs text-slate-400 block">Received: {selectedNotif.time}</span>

              {selectedNotif.metadata && (
                <div className="bg-slate-50 p-4 rounded-2xl space-y-2 border border-slate-100 text-xs text-slate-700">
                  <p className="font-bold text-slate-900">Online Customer Upload Details:</p>
                  {selectedNotif.metadata.customerName && <p>Customer Name: <span className="font-semibold">{selectedNotif.metadata.customerName}</span></p>}
                  {selectedNotif.metadata.phone && <p>Mobile Number: <span className="font-semibold">{selectedNotif.metadata.phone}</span></p>}
                  {selectedNotif.metadata.fileName && <p>Prescription Document: <span className="font-semibold text-[#6558F5]">{selectedNotif.metadata.fileName}</span></p>}
                </div>
              )}
            </div>

            <div className="space-y-3 pt-2">
              {selectedNotif.type === 'prescription' && (
                <button 
                  onClick={() => {
                    const printWindow = window.open('', '_blank');
                    if (printWindow) {
                      printWindow.document.write(`
                        <html>
                          <head><title>Prescription PDF - City Clinic & Pharmacy</title></head>
                          <body style="font-family: Arial, sans-serif; padding: 40px;">
                            <h2 style="color: #6558F5;">CITY CLINIC & CITY PHARMACY</h2>
                            <p>Dindigul Main Road, Chokkalingapuram, Melur Taluk, Madurai District - 625103</p>
                            <p>Contact: 8438678498 | GSTIN: 33AAAAA0000A1Z5</p>
                            <hr/>
                            <h3>Online Customer Prescription Document (PDF Format)</h3>
                            <p><strong>Title:</strong> ${selectedNotif.title}</p>
                            <p><strong>Details:</strong> ${selectedNotif.message}</p>
                            <p><strong>Customer Name:</strong> ${selectedNotif.metadata?.customerName || 'N/A'}</p>
                            <p><strong>Mobile Number:</strong> ${selectedNotif.metadata?.phone || 'N/A'}</p>
                            <p><strong>File Name:</strong> ${selectedNotif.metadata?.fileName || 'prescription.pdf'}</p>
                            <p><strong>Date & Time:</strong> ${new Date().toLocaleString()}</p>
                            <br/><br/>
                            <p style="color: #18B7A0; font-weight: bold; border: 2px dashed #18B7A0; padding: 15px; text-align: center;">
                              [STATUS: VERIFIED & APPROVED FOR PHARMACIST DISPENSING]
                            </p>
                          </body>
                        </html>
                      `);
                      printWindow.document.close();
                      printWindow.print();
                    }
                  }}
                  className="w-full bg-[#18B7A0] hover:bg-teal-600 text-white font-bold py-3.5 rounded-xl shadow-lg transition flex items-center justify-center gap-2 text-xs"
                >
                  <FileText className="w-4 h-4" />
                  <span>Download Prescription (PDF Format)</span>
                </button>
              )}
              <button 
                onClick={() => setSelectedNotif(null)}
                className="w-full bg-[#6558F5] hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl text-xs shadow"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

              {/* User Account / Dashboard */}
              {user ? (
                <div className="relative">
                  <button 
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 bg-indigo-50 hover:bg-indigo-100 text-[#6558F5] px-3.5 py-2 rounded-xl font-bold text-sm transition"
                  >
                    <UserIcon className="w-4 h-4" />
                    <span className="hidden sm:inline">{user.name.split(' ')[0]}</span>
                    <span className="bg-[#6558F5] text-white text-[10px] px-1.5 py-0.5 rounded uppercase font-semibold">
                      {user.role ? user.role.replace('_', ' ') : 'USER'}
                    </span>
                  </button>

                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 z-50">
                      <div className="px-4 py-2 border-b border-slate-100">
                        <p className="font-bold text-sm text-slate-900">{user.name}</p>
                        <p className="text-xs text-slate-500 truncate">{user.email}</p>
                      </div>

                      <Link 
                        href={`/dashboard/${user.role === 'customer' ? 'customer' : user.role}`}
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-indigo-50 hover:text-[#6558F5]"
                      >
                        <LayoutDashboard className="w-4 h-4 text-[#6558F5]" />
                        {t.dashboard}
                      </Link>

                      <button 
                        onClick={handleLogout}
                        className="w-full text-left flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#F05D6C] hover:bg-red-50"
                      >
                        {t.logout}
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button 
                  onClick={() => setIsLoginOpen(true)}
                  className="bg-[#6558F5] hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-indigo-200 transition flex items-center gap-2"
                >
                  <UserIcon className="w-4 h-4" />
                  <span>{t.login}</span>
                </button>
              )}

              {/* Mobile Menu Button */}
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2.5 rounded-xl bg-slate-100 text-slate-700"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-6 space-y-2 shadow-xl">
            <Link 
              href="/" 
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-3 rounded-xl font-bold text-slate-700 hover:bg-indigo-50 hover:text-[#6558F5]"
            >
              {t.home}
            </Link>
            <Link 
              href="/pharmacy" 
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-3 rounded-xl font-bold text-slate-700 hover:bg-teal-50 hover:text-[#18B7A0]"
            >
              {t.pharmacy}
            </Link>
            <Link 
              href="/doctors" 
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-3 rounded-xl font-bold text-slate-700 hover:bg-indigo-50 hover:text-[#6558F5]"
            >
              {t.doctors}
            </Link>
            <Link 
              href="/prescription" 
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-3 rounded-xl font-bold text-slate-700 hover:bg-amber-50 hover:text-[#FFB547]"
            >
              {t.prescription}
            </Link>
            <Link 
              href="/track" 
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-3 rounded-xl font-bold text-slate-700 hover:bg-emerald-50 hover:text-[#25B87A]"
            >
              {t.trackOrder}
            </Link>
            <Link 
              href="/careers" 
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-3 rounded-xl font-bold text-slate-700 hover:bg-indigo-50 hover:text-[#6558F5]"
            >
              Careers
            </Link>
            <Link 
              href="/contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-3 rounded-xl font-bold text-slate-700 hover:text-[#6558F5]"
            >
              {t.contact}
            </Link>
            <button 
              onClick={() => { setMobileMenuOpen(false); setIsSidebarOpen(true); }}
              className="w-full text-left px-4 py-3 rounded-xl font-bold bg-indigo-50 text-[#6558F5] flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Clinic, Pharmacy & Admin Logins (Sidebar)</span>
            </button>
          </div>
        )}
      </header>

      {/* Mobile Bottom Tab Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-2 flex justify-around items-center shadow-2xl">
        <Link href="/" className="flex flex-col items-center text-slate-600 hover:text-[#6558F5] text-[10px] font-bold">
          <Building2 className="w-5 h-5 mb-0.5" />
          <span>Home</span>
        </Link>
        <Link href="/pharmacy" className="flex flex-col items-center text-slate-600 hover:text-[#18B7A0] text-[10px] font-bold">
          <Pill className="w-5 h-5 mb-0.5" />
          <span>Pharmacy</span>
        </Link>
        <Link href="/doctors" className="flex flex-col items-center text-slate-600 hover:text-[#6558F5] text-[10px] font-bold">
          <Calendar className="w-5 h-5 mb-0.5" />
          <span>Appointments</span>
        </Link>
        <Link href={user ? `/dashboard/${user.role === 'customer' ? 'customer' : user.role}` : '/prescription'} className="flex flex-col items-center text-slate-600 hover:text-[#6558F5] text-[10px] font-bold">
          <LayoutDashboard className="w-5 h-5 mb-0.5" />
          <span>Dashboard</span>
        </Link>
      </div>
    </>
  );
}
