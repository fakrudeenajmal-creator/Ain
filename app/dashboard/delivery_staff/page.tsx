'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Truck, MapPin, Phone, CheckCircle2, Navigation } from 'lucide-react';

export default function DeliveryDashboard() {
  const { addNotification } = useApp();
  const [orders, setOrders] = useState([
    { id: '1', orderId: 'ORD-482910', customer: 'Anand Kumar', phone: '+91 98400 77889', address: '42 T. Nagar 1st Street, Chennai', amount: 328, status: 'out_for_delivery' },
    { id: '2', orderId: 'ORD-918234', customer: 'Priya Sundaram', phone: '+91 98400 33445', address: '15 Anna Nagar 2nd Avenue, Chennai', amount: 450, status: 'dispatched' }
  ]);

  const handleUpdateStatus = (orderId: string, newStatus: string) => {
    setOrders(prev => prev.map(o => o.orderId === orderId ? { ...o, status: newStatus } : o));
    addNotification('Order Status Updated', `Order ${orderId} marked as ${newStatus.replace('_', ' ')}.`);
  };

  return (
    <div className="min-h-screen bg-[#F4F5FC] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="bg-gradient-to-r from-[#25B87A] to-emerald-800 rounded-3xl p-8 text-white shadow-xl flex justify-between items-center">
          <div>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold">CityRX Delivery Partner</span>
            <h1 className="text-3xl font-black mt-1">Delivery Staff Dashboard</h1>
            <p className="text-sm text-emerald-100">Manage assigned deliveries, customer contact, and delivery confirmations.</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-6">
          <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <Truck className="w-5 h-5 text-[#25B87A]" />
            Assigned Deliveries ({orders.length})
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {orders.map(o => (
              <div key={o.id} className="p-6 rounded-3xl bg-slate-50 border border-slate-100 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-[#25B87A]">{o.orderId}</span>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                    {o.status.replace(/_/g, ' ')}
                  </span>
                </div>

                <div>
                  <h4 className="font-bold text-base text-slate-900">{o.customer}</h4>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#25B87A]" />
                    <span>{o.phone}</span>
                  </p>
                  <p className="text-xs text-slate-600 mt-2 flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#6558F5] shrink-0 mt-0.5" />
                    <span>{o.address}</span>
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/60 flex justify-between items-center">
                  <span className="font-black text-slate-900">₹{o.amount}</span>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleUpdateStatus(o.orderId, 'delivered')}
                      className="bg-[#25B87A] hover:bg-emerald-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition shadow flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Mark Delivered</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
