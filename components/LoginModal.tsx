'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { X, User, Lock, Mail, Phone, ShieldCheck, ArrowRight } from 'lucide-react';

export default function LoginModal() {
  const { isLoginOpen, setIsLoginOpen, setUser, addNotification } = useApp();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  if (!isLoginOpen) return null;

  const handleDemoLogin = (role: 'super_admin' | 'pharmacist' | 'clinic_admin' | 'delivery_staff' | 'customer') => {
    const demoUsers = {
      super_admin: { id: 'admin1', name: 'Dr. Ramesh Kumar (Super Admin)', email: 'admin@cityclinic.com', role: 'super_admin' as const, phone: '+919840012345' },
      pharmacist: { id: 'pharm1', name: 'Senthil Nathan (Chief Pharmacist)', email: 'pharmacist@cityrx.com', role: 'pharmacist' as const, phone: '+919840054321' },
      clinic_admin: { id: 'clinic1', name: 'Priya Sundaram (Clinic Manager)', email: 'clinic@cityclinic.com', role: 'clinic_admin' as const, phone: '+919840099887' },
      delivery_staff: { id: 'del1', name: 'Karthik Raja (Delivery Partner)', email: 'delivery@cityrx.com', role: 'delivery_staff' as const, phone: '+919840011223' },
      customer: { id: 'cust1', name: 'Anand Kumar', email: 'customer@gmail.com', role: 'customer' as const, phone: '+919840077889' }
    };

    const selected = demoUsers[role];
    setUser(selected);
    addNotification('Logged In Successfully', `Welcome back, ${selected.name} (${role.replace('_', ' ').toUpperCase()})`);
    setIsLoginOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all required fields.');
      return;
    }
    const mockUser = {
      id: Date.now().toString(),
      name: isRegister ? name : 'Demo User',
      email,
      role: 'customer' as const,
      phone: phone || '+919840000000'
    };
    setUser(mockUser);
    addNotification('Authentication Successful', `Welcome to City Clinic & CityRX Pharmacy, ${mockUser.name}`);
    setIsLoginOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsLoginOpen(false)} />

      <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 overflow-hidden z-10 border border-slate-100">
        <button 
          onClick={() => setIsLoginOpen(false)}
          className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6558F5] to-[#18B7A0] flex items-center justify-center text-white mx-auto shadow-lg shadow-indigo-200 mb-3">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-black text-slate-900">
            {isRegister ? 'Create Account' : 'Welcome Back'}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Access City Clinic appointments and CityRX Pharmacy deliveries.
          </p>
        </div>

        <div className="mb-6 p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 space-y-2">
          <p className="text-xs font-bold text-[#6558F5] uppercase tracking-wider text-center mb-2">
            Instant Demo Quick-Login
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button 
              type="button" 
              onClick={() => handleDemoLogin('customer')}
              className="bg-white hover:bg-indigo-50 text-slate-800 font-semibold text-xs py-2 px-3 rounded-xl border border-indigo-100 shadow-sm transition flex items-center justify-center gap-1"
            >
              <span>Customer</span>
            </button>
            <button 
              type="button" 
              onClick={() => handleDemoLogin('pharmacist')}
              className="bg-white hover:bg-teal-50 text-slate-800 font-semibold text-xs py-2 px-3 rounded-xl border border-teal-100 shadow-sm transition flex items-center justify-center gap-1"
            >
              <span>Pharmacist</span>
            </button>
            <button 
              type="button" 
              onClick={() => handleDemoLogin('clinic_admin')}
              className="bg-white hover:bg-indigo-50 text-slate-800 font-semibold text-xs py-2 px-3 rounded-xl border border-indigo-100 shadow-sm transition flex items-center justify-center gap-1"
            >
              <span>Clinic Admin</span>
            </button>
            <button 
              type="button" 
              onClick={() => handleDemoLogin('super_admin')}
              className="bg-white hover:bg-purple-50 text-slate-800 font-semibold text-xs py-2 px-3 rounded-xl border border-purple-100 shadow-sm transition flex items-center justify-center gap-1"
            >
              <span>Super Admin</span>
            </button>
          </div>
        </div>

        <div className="relative flex py-2 items-center mb-4">
          <div className="flex-grow border-t border-slate-200"></div>
          <span className="flex-shrink mx-4 text-xs text-slate-400 font-medium">Or sign in with email</span>
          <div className="flex-grow border-t border-slate-200"></div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 text-[#F05D6C] text-xs font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  value={name} 
                  onChange={e => setName(e.target.value)}
                  placeholder="Anand Kumar"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:outline-none focus:border-[#6558F5]"
                  required={isRegister}
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <input 
                type="email" 
                value={email} 
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:outline-none focus:border-[#6558F5]"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <input 
                type="password" 
                value={password} 
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:outline-none focus:border-[#6558F5]"
                required
              />
            </div>
          </div>

          {isRegister && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Number</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  value={phone} 
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+91 98400 12345"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:outline-none focus:border-[#6558F5]"
                />
              </div>
            </div>
          )}

          <button 
            type="submit"
            className="w-full bg-[#6558F5] hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-200 transition flex items-center justify-center gap-2 mt-2"
          >
            <span>{isRegister ? 'Create Account' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 text-center">
          <button 
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            className="text-xs font-semibold text-[#6558F5] hover:underline"
          >
            {isRegister ? 'Already have an account? Sign In' : "Don't have an account? Register"}
          </button>
        </div>
      </div>
    </div>
  );
}
