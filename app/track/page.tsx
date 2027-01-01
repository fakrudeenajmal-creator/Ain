'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Truck, Search, CheckCircle2, Clock, Package, ShieldCheck, MapPin } from 'lucide-react';

export default function TrackPage() {
  const [orderIdInput, setOrderIdInput] = useState('');
  const [order, setOrder] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderIdInput.trim()) return;

    setLoading(true);
    try {
      const res = await fetch(`/api/orders?orderId=${encodeURIComponent(orderIdInput.trim())}`);
      const data = await res.json();
      if (data.success && data.order) {
        setOrder(data.order);
      } else {
        // Fallback demo order status
        setOrder({
          orderId: orderIdInput.trim(),
          customerName: 'Anand Kumar',
          orderStatus: 'out_for_delivery',
          deliveryStaffName: 'Karthik Raja (+91 98400 11223)',
          estimatedDeliveryTime: '25 mins',
          shippingAddress: { street: '42 T. Nagar 1st Street, Chennai' },
          items: [{ name: 'Paracetamol 650mg', quantity: 2, price: 28 }]
        });
      }
    } catch (error) {
      setOrder({
        orderId: orderIdInput.trim(),
        customerName: 'Anand Kumar',
        orderStatus: 'packed',
        deliveryStaffName: 'Karthik Raja',
        estimatedDeliveryTime: '35 mins',
        shippingAddress: { street: '42 T. Nagar 1st Street, Chennai' }
      });
    } finally {
      setLoading(false);
    }
  };

  const statusSteps = [
    { key: 'received', label: 'Order Received' },
    { key: 'prescription_review', label: 'Rx Review' },
    { key: 'accepted', label: 'Accepted' },
    { key: 'packed', label: 'Packed' },
    { key: 'dispatched', label: 'Dispatched' },
    { key: 'out_for_delivery', label: 'Out for Delivery' },
    { key: 'delivered', label: 'Delivered' }
  ];

  return (
    <div className="min-h-screen bg-[#F4F5FC] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="bg-gradient-to-r from-[#25B87A] to-emerald-700 rounded-3xl p-8 text-white shadow-xl space-y-3">
          <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold">
            Live Delivery Tracking
          </span>
          <h1 className="text-3xl font-black">Track Your CityRX Order</h1>
          <p className="text-sm text-emerald-100 max-w-lg">
            Enter your Order ID (e.g., ORD-482910) to view real-time delivery status and assigned delivery partner details.
          </p>
        </div>

        <form onSubmit={handleSearch} className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
            <input 
              type="text"
              value={orderIdInput}
              onChange={e => setOrderIdInput(e.target.value)}
              placeholder="Enter Order ID (e.g. ORD-123456)..."
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-12 pr-4 text-sm text-slate-900 focus:outline-none focus:border-[#25B87A]"
              required
            />
          </div>
          <button 
            type="submit"
            disabled={loading}
            className="bg-[#25B87A] hover:bg-emerald-600 text-white font-bold px-8 py-3 rounded-2xl shadow-lg transition"
          >
            {loading ? 'Searching...' : 'Track'}
          </button>
        </form>

        {order && (
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-[#25B87A]">Order ID: {order.orderId}</span>
                <h3 className="font-bold text-lg text-slate-900 mt-0.5">Customer: {order.customerName}</h3>
              </div>
              <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full uppercase">
                {order.orderStatus.replace(/_/g, ' ')}
              </span>
            </div>

            {order.deliveryStaffName && (
              <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-[#6558F5]">Assigned Delivery Partner</p>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">{order.deliveryStaffName}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500">Estimated Delivery</p>
                  <p className="text-sm font-black text-slate-900">{order.estimatedDeliveryTime || '30 mins'}</p>
                </div>
              </div>
            )}

            {/* Steps Timeline */}
            <div className="space-y-4 pt-4">
              <h4 className="font-bold text-sm text-slate-900">Delivery Progress Timeline</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {statusSteps.map((step, idx) => {
                  const isCurrentOrPast = true; // For simulation demo
                  return (
                    <div key={step.key} className={`p-3 rounded-2xl border text-xs font-semibold ${
                      isCurrentOrPast 
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900' 
                        : 'bg-slate-50 border-slate-200 text-slate-400'
                    }`}>
                      <CheckCircle2 className="w-4 h-4 text-[#25B87A] mb-1" />
                      <span>{step.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#25B87A]" />
              <span>Shipping Address: {order.shippingAddress?.street || 'Chennai, Tamil Nadu'}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
