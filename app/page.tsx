'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { 
  Building2, Pill, Stethoscope, FileText, Truck, ShieldCheck, 
  Clock, PhoneCall, Star, ArrowRight, MapPin, Sparkles, CheckCircle2, User, Lock, Mail, Phone 
} from 'lucide-react';

export default function HomePage() {
  const { t, user, setUser, addNotification } = useApp();
  const [doctors, setDoctors] = useState<any[]>([]);
  const [medicines, setMedicines] = useState<any[]>([]);

  // Inline customer login state for homepage dashboard below order medicine
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginName, setLoginName] = useState('');
  const [isRegisterMode, setIsRegisterMode] = useState(false);

  useEffect(() => {
    fetch('/api/init').catch(() => {});
    fetch('/api/doctors').then(res => res.json()).then(data => {
      if (data.doctors) setDoctors(data.doctors.slice(0, 3));
    }).catch(() => {});
    fetch('/api/medicines').then(res => res.json()).then(data => {
      if (data.medicines) setMedicines(data.medicines.slice(0, 4));
    }).catch(() => {});
  }, []);

  const handleCustomerLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) return;

    const loggedInUser = {
      id: 'cust_' + Date.now(),
      name: loginName || 'Anand Kumar',
      email: loginEmail,
      role: 'customer' as const,
      phone: '+91 8438678498'
    };
    setUser(loggedInUser);
    addNotification('Login Successful', `Welcome to City Clinic & City Pharmacy, ${loggedInUser.name}`);
  };

  const handleDemoLogin = () => {
    const demoUser = {
      id: 'cust1',
      name: 'Anand Kumar',
      email: 'customer@gmail.com',
      role: 'customer' as const,
      phone: '+91 8438678498'
    };
    setUser(demoUser);
    addNotification('Demo Customer Login', 'Logged in successfully as Anand Kumar (+91 8438678498)');
  };

  return (
    <div className="min-h-screen bg-[#F4F5FC] pb-24">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#6558F5] via-indigo-700 to-[#18B7A0] text-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold text-[#FFB547]">
              <Sparkles className="w-4 h-4" />
              <span>City Clinic & 24/7 Verified City Pharmacy</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Your Complete Health & Wellness Destination in Melur, Madurai
            </h1>

            <p className="text-base sm:text-lg text-indigo-100 leading-relaxed max-w-xl">
              Book consultations with top medical specialists at City Clinic or order genuine prescription and wellness medicines with fast delivery from City Pharmacy.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Link 
                href="/doctors" 
                className="bg-[#FFB547] hover:bg-amber-500 text-slate-950 font-bold px-8 py-4 rounded-2xl shadow-xl shadow-amber-500/20 transition flex items-center gap-2"
              >
                <Stethoscope className="w-5 h-5" />
                <span>{t.bookAppointment}</span>
              </Link>
              <Link 
                href="/pharmacy" 
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-bold px-8 py-4 rounded-2xl transition flex items-center gap-2"
              >
                <Pill className="w-5 h-5 text-[#18B7A0]" />
                <span>{t.orderMedicines}</span>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
              <div>
                <p className="text-2xl font-black text-white">15+ Years</p>
                <p className="text-xs text-indigo-200">Clinical Excellence</p>
              </div>
              <div>
                <p className="text-2xl font-black text-[#FFB547]">24/7</p>
                <p className="text-xs text-indigo-200">Pharmacy Delivery</p>
              </div>
              <div>
                <p className="text-2xl font-black text-emerald-400">100%</p>
                <p className="text-xs text-indigo-200">Genuine Medicines</p>
              </div>
            </div>
          </div>

          {/* Hero Visual Card */}
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-xl p-6 rounded-3xl border border-white/20 shadow-2xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#18B7A0] flex items-center justify-center text-white">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white">City Clinic & City Pharmacy</h3>
                    <p className="text-xs text-indigo-200">Dindigul Main Road, Chokkalingapuram, Melur, Madurai - 625103</p>
                  </div>
                </div>
                <span className="bg-emerald-500 text-white text-[11px] font-bold px-3 py-1 rounded-full animate-pulse">
                  Open Now
                </span>
              </div>

              <div className="space-y-3">
                <div className="bg-white/5 p-4 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-[#FFB547]" />
                    <div>
                      <p className="text-xs font-bold text-white">Clinic Consultation Hours</p>
                      <p className="text-xs text-indigo-200">Morning 09:00 AM - 01:00 PM | Evening 05:00 PM - 09:00 PM</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 p-4 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Truck className="w-5 h-5 text-[#18B7A0]" />
                    <div>
                      <p className="text-xs font-bold text-white">Express Home Delivery</p>
                      <p className="text-xs text-indigo-200">Delivering across Melur & Madurai District</p>
                    </div>
                  </div>
                </div>
              </div>

              <Link 
                href="/prescription"
                className="w-full bg-[#18B7A0] hover:bg-teal-600 text-white font-bold py-3.5 px-4 rounded-xl transition flex items-center justify-center gap-2 shadow-lg"
              >
                <FileText className="w-5 h-5" />
                <span>Upload Prescription / PDF / XLS / Scan</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Link href="/doctors" className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 hover:scale-105 transition space-y-3 group">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-[#6558F5] flex items-center justify-center group-hover:bg-[#6558F5] group-hover:text-white transition">
              <Stethoscope className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-900">Doctor Appointments</h3>
            <p className="text-xs text-slate-500">Consult expert specialists at City Clinic with instant token generation.</p>
          </Link>

          <Link href="/pharmacy" className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 hover:scale-105 transition space-y-3 group">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-[#18B7A0] flex items-center justify-center group-hover:bg-[#18B7A0] group-hover:text-white transition">
              <Pill className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-900">City Pharmacy</h3>
            <p className="text-xs text-slate-500">Browse genuine medicines, wellness items, and medical devices.</p>
          </Link>

          <Link href="/prescription" className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 hover:scale-105 transition space-y-3 group">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#FFB547] flex items-center justify-center group-hover:bg-[#FFB547] group-hover:text-white transition">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-900">Prescription Upload</h3>
            <p className="text-xs text-slate-500">Upload PDF, XLS, camera scan or image for verified pharmacist dispensing.</p>
          </Link>

          <Link href="/track" className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 hover:scale-105 transition space-y-3 group">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#25B87A] flex items-center justify-center group-hover:bg-[#25B87A] group-hover:text-white transition">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-900">Live Order Tracking</h3>
            <p className="text-xs text-slate-500">Track medicine dispatch and delivery status in real-time.</p>
          </Link>
        </div>
      </section>

      {/* Customer Login Section below Order Medicine */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-indigo-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-50 rounded-full blur-3xl -z-10"></div>
          
          <div className="max-w-md mx-auto space-y-6">
            <div className="text-center space-y-2">
              <span className="bg-indigo-100 text-[#6558F5] text-xs font-bold px-3.5 py-1 rounded-full">
                Quick Patient Portal Access
              </span>
              <h3 className="text-2xl font-black text-slate-900">
                {user ? `Welcome Back, ${user.name}` : (isRegisterMode ? 'Customer Registration' : 'Customer Login / Order Access')}
              </h3>
              <p className="text-xs text-slate-500">
                {user ? 'You are successfully signed in. Manage your orders, prescriptions, and medical history.' : 'Sign in below to manage medicine orders, track deliveries, and view prescriptions.'}
              </p>
            </div>

            {user ? (
              <div className="p-6 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-center space-y-4">
                <p className="text-sm font-bold text-slate-800">Logged in as {user.name} ({user.email})</p>
                <div className="flex gap-3 justify-center">
                  <Link 
                    href="/dashboard/customer"
                    className="bg-[#6558F5] text-white font-bold text-xs px-6 py-3 rounded-xl shadow transition"
                  >
                    Go to Customer Dashboard
                  </Link>
                  <button 
                    onClick={() => setUser(null)}
                    className="bg-white border border-slate-200 text-[#F05D6C] font-bold text-xs px-6 py-3 rounded-xl transition"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 text-center space-y-2">
                  <p className="text-xs font-bold text-[#6558F5]">Instant Demo Customer Access</p>
                  <button 
                    type="button"
                    onClick={handleDemoLogin}
                    className="bg-[#6558F5] hover:bg-indigo-700 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow transition w-full"
                  >
                    Login as Demo Customer (Anand Kumar)
                  </button>
                </div>

                <div className="relative flex py-1 items-center">
                  <div className="flex-grow border-t border-slate-200"></div>
                  <span className="flex-shrink mx-4 text-xs text-slate-400 font-medium">Or sign in with email</span>
                  <div className="flex-grow border-t border-slate-200"></div>
                </div>

                <form onSubmit={handleCustomerLogin} className="space-y-4">
                  {isRegisterMode && (
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                        <input 
                          type="text" 
                          value={loginName} 
                          onChange={e => setLoginName(e.target.value)}
                          placeholder="Anand Kumar"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm"
                          required={isRegisterMode}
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
                        value={loginEmail} 
                        onChange={e => setLoginEmail(e.target.value)}
                        placeholder="customer@gmail.com"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm"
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
                        value={loginPassword} 
                        onChange={e => setLoginPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm"
                        required
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-[#18B7A0] hover:bg-teal-600 text-white font-bold py-3.5 rounded-xl shadow-lg transition flex items-center justify-center gap-2"
                  >
                    <span>{isRegisterMode ? 'Register & Sign In' : 'Sign In to Order Medicines'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                <div className="text-center pt-2">
                  <button 
                    type="button"
                    onClick={() => setIsRegisterMode(!isRegisterMode)}
                    className="text-xs font-semibold text-[#6558F5] hover:underline"
                  >
                    {isRegisterMode ? 'Already have an account? Sign In' : "Don't have an account? Register"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <span className="text-xs font-bold text-[#6558F5] uppercase tracking-wider">Expert Medical Care</span>
            <h2 className="text-3xl font-black text-slate-900 mt-1">Our Specialist Doctors</h2>
          </div>
          <Link href="/doctors" className="font-bold text-sm text-[#6558F5] hover:underline flex items-center gap-1">
            <span>View All Doctors</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {doctors.map((doc) => (
            <div key={doc._id} className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden hover:shadow-2xl transition group">
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img src={doc.photoUrl} alt={doc.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <span className="absolute top-4 right-4 bg-[#6558F5] text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                  {doc.speciality}
                </span>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-bold text-lg text-slate-900">{doc.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{doc.qualifications}</p>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-slate-100 text-sm">
                  <span className="text-slate-600">Consultation Fee</span>
                  <span className="font-black text-[#6558F5]">₹{doc.consultationFee}</span>
                </div>
                <Link 
                  href={`/doctors`}
                  className="w-full bg-indigo-50 hover:bg-[#6558F5] hover:text-white text-[#6558F5] font-bold py-3 rounded-xl transition flex items-center justify-center gap-2"
                >
                  <Stethoscope className="w-4 h-4" />
                  <span>Book Appointment</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Medicines */}
      <section className="bg-white py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <span className="text-xs font-bold text-[#18B7A0] uppercase tracking-wider">City Pharmacy</span>
              <h2 className="text-3xl font-black text-slate-900 mt-1">Featured Medicines & Healthcare</h2>
            </div>
            <Link href="/pharmacy" className="font-bold text-sm text-[#18B7A0] hover:underline flex items-center gap-1">
              <span>Browse Pharmacy Catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {medicines.map((med) => (
              <div key={med._id} className="bg-slate-50 rounded-3xl p-5 border border-slate-100 hover:shadow-xl transition space-y-4 flex flex-col justify-between">
                <div>
                  <div className="relative h-44 rounded-2xl overflow-hidden bg-white mb-4">
                    <img src={med.image} alt={med.name} className="w-full h-full object-cover" />
                    {med.isPrescriptionRequired && (
                      <span className="absolute top-2 right-2 bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
                        Rx Required
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-semibold text-[#18B7A0]">{med.category}</span>
                  <h4 className="font-bold text-sm text-slate-900 mt-1 line-clamp-1">{med.name}</h4>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{med.description}</p>
                </div>

                <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 line-through">₹{med.price}</span>
                    <p className="text-base font-black text-slate-900">₹{med.discountPrice || med.price}</p>
                  </div>
                  <Link 
                    href="/pharmacy"
                    className="bg-[#18B7A0] hover:bg-teal-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow"
                  >
                    View / Buy
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
