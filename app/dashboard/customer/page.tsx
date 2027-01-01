'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { User, ShoppingBag, FileText, Calendar, MapPin, Bell, ShieldCheck, ArrowRight, HeartPulse, Stethoscope, Lock, Mail, Phone, MessageSquare, Send, Bot } from 'lucide-react';
import Link from 'next/link';

export default function CustomerDashboard() {
  const { user, setUser, addNotification } = useApp();
  const [activeTab, setActiveTab] = useState<'orders' | 'prescriptions' | 'appointments' | 'medicalHistory' | 'askDoctor' | 'profile'>('orders');

  // Customer inline login state if not logged in
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginName, setLoginName] = useState('');
  const [isRegisterMode, setIsRegisterMode] = useState(false);

  // Ask a Doctor chat state
  const [chatMessages, setChatMessages] = useState([
    { id: '1', sender: 'doctor', text: 'Hello! I am Dr. Ramesh Kumar, Duty Medical Officer at City Clinic, Melur, Madurai. How can I help you with your health query today?', time: 'Just now' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = { id: Date.now().toString(), sender: 'user', text: chatInput, time: 'Just now' };
    setChatMessages(prev => [...prev, userMsg]);
    const query = chatInput;
    setChatInput('');
    setIsTyping(true);

    setTimeout(() => {
      let replyText = "Thank you for your query. For accurate diagnosis, please visit City Clinic at Dindigul Main Road, Melur, or book an appointment with our specialists. Stay hydrated and rest well.";
      const lower = query.toLowerCase();
      if (lower.includes('fever') || lower.includes('pain') || lower.includes('dolo') || lower.includes('paracetamol')) {
        replyText = "For mild fever or body ache, Paracetamol 650mg (Dolo) is standard (1 tablet every 6 hours after food). If fever persists above 101°F for more than 48 hours, please consult Dr. Meenakshi Raman at City Clinic.";
      } else if (lower.includes('bp') || lower.includes('pressure') || lower.includes('heart') || lower.includes('cardio')) {
        replyText = "For blood pressure management, maintain a low-salt diet and take your prescribed medication on time. You can consult our Cardiologist Dr. A.K. Sundaram (Morning sessions 9 AM - 1 PM).";
      } else if (lower.includes('timing') || lower.includes('time') || lower.includes('open')) {
        replyText = "City Clinic & City Pharmacy are open 24/7 for emergency pharmacy deliveries. Clinic consultation hours are Morning 9 AM - 1 PM & Evening 5 PM - 9 PM (Mon-Sat). Helpline: 8438678498.";
      }

      const docMsg = { id: (Date.now() + 1).toString(), sender: 'doctor', text: replyText, time: 'Just now' };
      setChatMessages(prev => [...prev, docMsg]);
      setIsTyping(false);
    }, 1200);
  };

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
    addNotification('Login Successful', `Welcome to City Clinic & Pharmacy, ${loggedInUser.name}`);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F4F5FC] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center pb-24">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-2xl border border-slate-100 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#6558F5] to-[#18B7A0] flex items-center justify-center text-white mx-auto shadow-lg">
              <User className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black text-slate-900">
              {isRegisterMode ? 'Customer Registration' : 'Customer Dashboard Login'}
            </h3>
            <p className="text-xs text-slate-500">
              Sign in to view your pharmacy orders, prescriptions, medical history, and Ask a Doctor chat at Melur, Madurai.
            </p>
          </div>

          <div className="p-3 bg-indigo-50 rounded-2xl text-center">
            <button 
              type="button"
              onClick={() => {
                setUser({ id: 'cust1', name: 'Anand Kumar', email: 'customer@gmail.com', role: 'customer', phone: '+91 8438678498' });
                addNotification('Demo Login', 'Logged in as Anand Kumar (+91 8438678498)');
              }}
              className="text-xs font-bold text-[#6558F5] hover:underline"
            >
              Click here for Instant Demo Customer Login
            </button>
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
              className="w-full bg-[#6558F5] hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl shadow-lg transition flex items-center justify-center gap-2"
            >
              <span>{isRegisterMode ? 'Register Account' : 'Sign In to Dashboard'}</span>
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
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F5FC] py-12 px-4 sm:px-6 lg:px-8 pb-24">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#6558F5] to-indigo-800 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white text-2xl font-black">
              {user?.name?.[0] || 'C'}
            </div>
            <div>
              <span className="bg-white/20 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase">Customer Portal</span>
              <h1 className="text-2xl font-black mt-1">{user?.name || 'Anand Kumar'}</h1>
              <p className="text-xs text-indigo-100">{user?.email || 'customer@gmail.com'} | {user?.phone || '+91 8438678498'}</p>
            </div>
          </div>

          <div className="flex gap-3">
            <Link href="/pharmacy" className="bg-[#18B7A0] hover:bg-teal-600 text-white font-bold text-xs px-5 py-3 rounded-xl transition shadow">
              Order Medicines
            </Link>
            <Link href="/doctors" className="bg-[#FFB547] hover:bg-amber-500 text-slate-950 font-bold text-xs px-5 py-3 rounded-xl transition shadow">
              Book Doctor
            </Link>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 bg-white p-2 rounded-2xl shadow-sm border border-slate-100 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('orders')}
            className={`px-5 py-3 rounded-xl text-xs font-bold transition flex items-center gap-2 ${activeTab === 'orders' ? 'bg-[#6558F5] text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Orders</span>
          </button>
          <button 
            onClick={() => setActiveTab('prescriptions')}
            className={`px-5 py-3 rounded-xl text-xs font-bold transition flex items-center gap-2 ${activeTab === 'prescriptions' ? 'bg-[#6558F5] text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <FileText className="w-4 h-4" />
            <span>Prescriptions</span>
          </button>
          <button 
            onClick={() => setActiveTab('appointments')}
            className={`px-5 py-3 rounded-xl text-xs font-bold transition flex items-center gap-2 ${activeTab === 'appointments' ? 'bg-[#6558F5] text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Calendar className="w-4 h-4" />
            <span>Appointments</span>
          </button>
          <button 
            onClick={() => setActiveTab('medicalHistory')}
            className={`px-5 py-3 rounded-xl text-xs font-bold transition flex items-center gap-2 ${activeTab === 'medicalHistory' ? 'bg-[#6558F5] text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <HeartPulse className="w-4 h-4 text-[#FFB547]" />
            <span>Medical History</span>
          </button>
          <button 
            onClick={() => setActiveTab('askDoctor')}
            className={`px-5 py-3 rounded-xl text-xs font-bold transition flex items-center gap-2 ${activeTab === 'askDoctor' ? 'bg-[#18B7A0] text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <MessageSquare className="w-4 h-4 text-emerald-500" />
            <span>Ask a Doctor</span>
          </button>
          <button 
            onClick={() => setActiveTab('profile')}
            className={`px-5 py-3 rounded-xl text-xs font-bold transition flex items-center gap-2 ${activeTab === 'profile' ? 'bg-[#6558F5] text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <User className="w-4 h-4" />
            <span>Addresses</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 min-[300px]">
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h3 className="text-xl font-black text-slate-900">Recent Pharmacy Orders</h3>
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <span className="text-xs font-bold text-[#6558F5]">Order #ORD-482910</span>
                    <h4 className="font-bold text-sm text-slate-900 mt-0.5">Paracetamol 650mg, Pantoprazole 40mg</h4>
                    <p className="text-xs text-slate-500 mt-1">Delivered to: Chokkalingapuram, Melur, Madurai - 625103</p>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-slate-900">₹328.00</p>
                    <span className="inline-block bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full mt-1">
                      Delivered Successfully
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'prescriptions' && (
            <div className="space-y-6">
              <h3 className="text-xl font-black text-slate-900">Uploaded Prescriptions</h3>
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 flex justify-between items-center">
                  <div>
                    <span className="text-xs font-bold text-[#FFB547]">Reference #RX-928104</span>
                    <h4 className="font-bold text-sm text-slate-900 mt-0.5">Doctor Prescription Sheet.pdf</h4>
                    <p className="text-xs text-slate-500 mt-1">Uploaded on 28 Nov 2026</p>
                  </div>
                  <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">
                    Approved by Pharmacist
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'appointments' && (
            <div className="space-y-6">
              <h3 className="text-xl font-black text-slate-900">Clinic Appointments</h3>
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 flex justify-between items-center">
                  <div>
                    <span className="text-xs font-bold text-[#6558F5]">Token #3</span>
                    <h4 className="font-bold text-sm text-slate-900 mt-0.5">Dr. A. K. Sundaram (Cardiologist)</h4>
                    <p className="text-xs text-slate-500 mt-1">Date: 29 Nov 2026 | Morning Slot: 10:00 AM</p>
                  </div>
                  <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">
                    Confirmed (WhatsApp Reminder Set)
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'medicalHistory' && (
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <HeartPulse className="w-6 h-6 text-[#6558F5]" />
                <h3 className="text-xl font-black text-slate-900">Patient Medical History & Visit Records</h3>
              </div>
              <p className="text-xs text-slate-500">Summary of past appointment notes, diagnosis, and prescribed medicines from City Clinic doctors.</p>

              <div className="space-y-4 pt-2">
                <div className="p-6 rounded-2xl bg-indigo-50/50 border border-indigo-100 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-bold text-[#6558F5]">Consultation Date: 15 Oct 2026</span>
                      <h4 className="font-bold text-base text-slate-900 mt-0.5">Dr. A. K. Sundaram (Cardiologist)</h4>
                    </div>
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">
                      Completed
                    </span>
                  </div>
                  <div className="text-xs space-y-1 text-slate-700">
                    <p><span className="font-bold">Diagnosis / Notes:</span> Mild hypertension and seasonal fatigue. Advised regular BP monitoring and light cardio.</p>
                    <p><span className="font-bold">Prescribed Medicines:</span> Pantoprazole 40mg (1-0-0), Multivitamin & Ginseng (0-1-0)</p>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-teal-50/50 border border-teal-100 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-bold text-[#18B7A0]">Consultation Date: 02 Sep 2026</span>
                      <h4 className="font-bold text-base text-slate-900 mt-0.5">Dr. Meenakshi Raman (Pediatric / General)</h4>
                    </div>
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">
                      Completed
                    </span>
                  </div>
                  <div className="text-xs space-y-1 text-slate-700">
                    <p><span className="font-bold">Diagnosis / Notes:</span> Upper respiratory tract infection. Paracetamol prescribed for fever.</p>
                    <p><span className="font-bold">Prescribed Medicines:</span> Paracetamol 650mg (SOS), Azithromycin 500mg (1 daily for 3 days)</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'askDoctor' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-teal-50 text-[#18B7A0] flex items-center justify-center font-bold">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900 text-base">Ask a Doctor - Instant Medical Query</h3>
                    <p className="text-xs text-slate-500">Connected with City Clinic Duty Medical Officer (Melur, Madurai)</p>
                  </div>
                </div>
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                  Online Now
                </span>
              </div>

              {/* Chat Messages Box */}
              <div className="bg-slate-50 rounded-2xl p-4 h-80 overflow-y-auto space-y-3 border border-slate-200">
                {chatMessages.map(msg => (
                  <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-md rounded-2xl p-4 text-xs ${
                      msg.sender === 'user' 
                        ? 'bg-[#6558F5] text-white rounded-br-none' 
                        : 'bg-white text-slate-800 rounded-bl-none shadow-sm border border-slate-100'
                    }`}>
                      <div className="flex items-center gap-1.5 mb-1 opacity-75 font-bold">
                        {msg.sender === 'doctor' ? <Stethoscope className="w-3 h-3 text-[#18B7A0]" /> : <User className="w-3 h-3" />}
                        <span>{msg.sender === 'doctor' ? 'Dr. Ramesh Kumar (City Clinic)' : 'You'}</span>
                      </div>
                      <p className="leading-relaxed">{msg.text}</p>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white text-slate-500 rounded-2xl p-3 text-xs shadow-sm border border-slate-100 flex items-center gap-2">
                      <span className="animate-pulse">Dr. Ramesh Kumar is typing...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Query Pills */}
              <div className="flex flex-wrap gap-2">
                <button 
                  type="button"
                  onClick={() => setChatInput("What is the dosage for Paracetamol fever?")}
                  className="bg-indigo-50 hover:bg-indigo-100 text-[#6558F5] text-xs font-semibold px-3 py-1.5 rounded-xl transition"
                >
                  💊 Paracetamol Dosage?
                </button>
                <button 
                  type="button"
                  onClick={() => setChatInput("When are the clinic consultation timings?")}
                  className="bg-teal-50 hover:bg-teal-100 text-[#18B7A0] text-xs font-semibold px-3 py-1.5 rounded-xl transition"
                >
                  🕒 Clinic Timings?
                </button>
                <button 
                  type="button"
                  onClick={() => setChatInput("I have high blood pressure, what should I do?")}
                  className="bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-xl transition"
                >
                  ❤️ Blood Pressure Guidance
                </button>
              </div>

              {/* Chat Input Form */}
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <input 
                  type="text"
                  value={chatInput}
                  onChange={e => setChatInput(e.target.value)}
                  placeholder="Type your medical query or symptoms here..."
                  className="flex-grow bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6558F5]"
                  required
                />
                <button 
                  type="submit"
                  className="bg-[#6558F5] hover:bg-indigo-700 text-white font-bold px-6 py-3 rounded-xl transition shadow flex items-center gap-1.5"
                >
                  <Send className="w-4 h-4" />
                  <span>Send</span>
                </button>
              </form>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h3 className="text-xl font-black text-slate-900">Saved Addresses & Profile</h3>
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                <p className="font-bold text-sm text-slate-900">Home Address (Default)</p>
                <p className="text-xs text-slate-600">Dindigul Main Road, Chokkalingapuram, Melur Taluk, Madurai District - 625103</p>
                <p className="text-xs text-slate-500">Phone: +91 8438678498</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
