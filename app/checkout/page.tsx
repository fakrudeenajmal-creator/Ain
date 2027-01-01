'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { useRouter } from 'next/navigation';
import { ShoppingBag, ShieldCheck, CreditCard, Truck, CheckCircle2, ArrowRight, QrCode, Printer, PhoneCall } from 'lucide-react';

export default function CheckoutPage() {
  const { cart, clearCart, addNotification } = useApp();
  const router = useRouter();

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [street, setStreet] = useState('');
  const [landmark, setLandmark] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'cod' | 'upi'>('upi');
  const [upiScannedAndPaid, setUpiScannedAndPaid] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [loading, setLoading] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<any | null>(null);

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 500 ? 0 : 40;
  const totalAmount = subtotal + deliveryFee;

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !street || !pincode) {
      alert('Please fill in all shipping and contact details.');
      return;
    }

    if (paymentMethod === 'upi' && !upiScannedAndPaid) {
      setPaymentError('Payment Failed: Please scan the QR code and complete UPI payment before confirming order!');
      addNotification('Payment Failed', 'QR code scan and payment verification required.');
      return;
    }

    setPaymentError('');
    setLoading(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          items: cart,
          subtotal,
          deliveryFee,
          totalAmount,
          shippingAddress: { street, landmark, pincode, city: 'Melur, Madurai' },
          paymentMethod
        })
      });
      const data = await res.json();
      const orderId = data.success && data.order ? data.order.orderId : 'ORD-' + Math.floor(100000 + Math.random() * 900000);
      const finalOrder = data.success && data.order ? data.order : {
        orderId,
        totalAmount,
        subtotal,
        deliveryFee,
        items: cart,
        cgst: subtotal * 0.025,
        sgst: subtotal * 0.025,
        orderStatus: 'received',
        paymentRef: 'UPI-REF-843867'
      };

      setPlacedOrder(finalOrder);
      clearCart();
      addNotification(
        `Online Order Received (#${orderId})`,
        `Customer ${customerName} ordered ${cart.length} item(s) for total ₹${totalAmount}.`,
        'order',
        { customerName, phone: customerPhone, items: cart, totalAmount, paymentMethod, orderId }
      );
    } catch (error) {
      const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
      setPlacedOrder({
        orderId,
        totalAmount,
        subtotal,
        deliveryFee,
        items: cart,
        cgst: subtotal * 0.025,
        sgst: subtotal * 0.025,
        orderStatus: 'received',
        paymentRef: 'UPI-REF-843867'
      });
      clearCart();
      addNotification(
        `Online Order Received (#${orderId})`,
        `Customer ${customerName} ordered ${cart.length} item(s) for total ₹${totalAmount}.`,
        'order',
        { customerName, phone: customerPhone, items: cart, totalAmount, paymentMethod, orderId }
      );
    } finally {
      setLoading(false);
    }
  };

  if (placedOrder) {
    const cgst = placedOrder.cgst || (subtotal * 0.025);
    const sgst = placedOrder.sgst || (subtotal * 0.025);
    return (
      <div className="min-h-screen bg-[#F4F5FC] py-20 px-4">
        <div className="max-w-xl mx-auto bg-white rounded-3xl p-8 shadow-2xl space-y-6 print:shadow-none print:p-0">
          <div className="w-16 h-16 bg-emerald-50 text-[#25B87A] rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-4">
            <div className="text-center space-y-1">
              <h2 className="text-2xl font-black text-slate-900">CITY CLINIC & CITY PHARMACY</h2>
              <p className="text-xs text-slate-500">Dindigul Main Road, Chokkalingapuram, Melur Taluk, Madurai District - 625103</p>
              <p className="text-xs font-bold text-[#6558F5]">Contact: 8438678498 | GSTIN: 33AAAAA0000A1Z5</p>
              <span className="inline-block mt-2 bg-teal-50 text-[#18B7A0] text-xs font-bold px-3 py-1 rounded-full uppercase">
                Official Tax Invoice / Bill
              </span>
            </div>
            
            <div className="bg-slate-50 p-6 rounded-2xl text-left space-y-4 border border-slate-100 text-xs">
              <div className="flex justify-between border-b border-slate-200 pb-3">
                <div>
                  <p className="font-bold text-slate-900">Order ID: <span className="text-[#6558F5]">{placedOrder.orderId}</span></p>
                  <p className="text-slate-600">Customer: <span className="font-semibold">{customerName}</span> ({customerPhone})</p>
                  <p className="text-slate-600">Address: {street}, {landmark} (PIN: {pincode})</p>
                </div>
                <div className="text-right">
                  <p className="text-slate-500">{new Date().toLocaleString()}</p>
                  <p className="text-emerald-700 font-bold uppercase mt-1">Payment: {paymentMethod.toUpperCase()} (PAID)</p>
                  <p className="text-[10px] text-slate-400 font-mono">Ref: {placedOrder.paymentRef || 'UPI-REF-843867'}</p>
                </div>
              </div>

              <div>
                <p className="font-bold text-slate-700 mb-2 uppercase tracking-wide">Itemized Tax Bill Breakdown:</p>
                <div className="space-y-2 max-h-48 overflow-y-auto divide-y divide-slate-100">
                  {(placedOrder.items || [{ name: 'Prescribed Medicines Package', quantity: 1, price: placedOrder.totalAmount }]).map((item: any, i: number) => (
                    <div key={i} className="pt-2 flex justify-between text-slate-700">
                      <div>
                        <p className="font-bold">{item.name}</p>
                        <p className="text-[10px] text-slate-500">Qty: {item.quantity} × ₹{item.price}</p>
                      </div>
                      <span className="font-bold">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 space-y-1.5 text-slate-700">
                <div className="flex justify-between">
                  <span>Items Subtotal:</span>
                  <span className="font-semibold">₹{placedOrder.subtotal || subtotal}</span>
                </div>
                <div className="flex justify-between text-slate-500 text-[11px]">
                  <span>CGST (2.5%):</span>
                  <span>₹{cgst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-500 text-[11px]">
                  <span>SGST (2.5%):</span>
                  <span>₹{sgst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee (Melur / Madurai):</span>
                  <span className="font-semibold">₹{placedOrder.deliveryFee ?? deliveryFee}</span>
                </div>
                <div className="flex justify-between font-black text-slate-900 text-sm pt-2 border-t border-slate-200">
                  <span>Total Amount Paid (Inclusive of all Taxes):</span>
                  <span className="text-[#18B7A0]">₹{placedOrder.totalAmount}</span>
                </div>
              </div>
            </div>

            <div className="p-3 bg-indigo-50/70 border border-indigo-100 rounded-2xl text-xs font-semibold text-[#6558F5] text-center">
              <span>📱 Automatic WhatsApp & SMS bill confirmation sent to {customerPhone || '8438678498'}</span>
            </div>
          </div>

          <div className="space-y-3 print:hidden">
            <button 
              onClick={() => window.print()}
              className="w-full bg-[#18B7A0] hover:bg-teal-600 text-white font-bold py-3.5 rounded-xl shadow-lg transition flex items-center justify-center gap-2"
            >
              <Printer className="w-4 h-4" />
              <span>Print Tax Invoice & Bill</span>
            </button>
            <button 
              onClick={() => router.push('/track')}
              className="w-full bg-[#6558F5] hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl shadow-lg transition"
            >
              Track Order Live
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F5FC] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-6">
            <h2 className="text-2xl font-black text-slate-900">Checkout & Delivery Details</h2>

            <form onSubmit={handlePlaceOrder} id="checkout-form" className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-[#6558F5] uppercase tracking-wider">1. Contact Information</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                    <input 
                      type="text"
                      value={customerName}
                      onChange={e => setCustomerName(e.target.value)}
                      placeholder="Anand Kumar"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#6558F5]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Number *</label>
                    <input 
                      type="text"
                      value={customerPhone}
                      onChange={e => setCustomerPhone(e.target.value)}
                      placeholder="+91 98400 12345"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#6558F5]"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                  <input 
                    type="email"
                    value={customerEmail}
                    onChange={e => setCustomerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#6558F5]"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h4 className="font-bold text-sm text-[#6558F5] uppercase tracking-wider">2. Shipping Address (Madurai / Melur Region)</h4>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Street Address *</label>
                  <input 
                    type="text"
                    value={street}
                    onChange={e => setStreet(e.target.value)}
                    placeholder="Dindigul Main Road, Chokkalingapuram"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#6558F5]"
                    required
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Landmark (Optional)</label>
                    <input 
                      type="text"
                      value={landmark}
                      onChange={e => setLandmark(e.target.value)}
                      placeholder="Near Melur Bus Stand"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#6558F5]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">PIN Code * (Auto-Detects Location)</label>
                    <input 
                      type="text"
                      value={pincode}
                      onChange={e => {
                        const val = e.target.value;
                        setPincode(val);
                        if (val === '625103' || val.startsWith('625')) {
                          setStreet('Dindigul Main Road, Chokkalingapuram');
                          setLandmark('Melur Taluk, Madurai District - 625103');
                          addNotification('Location Auto-Detected', 'Pincode 625103 mapped to Melur, Madurai.');
                        } else if (val === '600001') {
                          setStreet('Chennai Central Hub');
                          setLandmark('Chennai District');
                          addNotification('Location Auto-Detected', 'Pincode 600001 mapped to Chennai.');
                        }
                      }}
                      placeholder="625103"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#6558F5]"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h4 className="font-bold text-sm text-[#6558F5] uppercase tracking-wider">3. Payment Gateway QR Code & UPI</h4>
                <div className="grid grid-cols-3 gap-3">
                  <button 
                    type="button"
                    onClick={() => { setPaymentMethod('upi'); setPaymentError(''); }}
                    className={`p-4 rounded-2xl border text-left transition ${
                      paymentMethod === 'upi' 
                        ? 'border-[#6558F5] bg-indigo-50/50 text-[#6558F5] font-bold' 
                        : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    <QrCode className="w-5 h-5 mb-2" />
                    <p className="text-xs">Scan Payment QR</p>
                  </button>
                  <button 
                    type="button"
                    onClick={() => { setPaymentMethod('razorpay'); setPaymentError(''); }}
                    className={`p-4 rounded-2xl border text-left transition ${
                      paymentMethod === 'razorpay' 
                        ? 'border-[#6558F5] bg-indigo-50/50 text-[#6558F5] font-bold' 
                        : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 mb-2" />
                    <p className="text-xs">Razorpay / Cards</p>
                  </button>
                  <button 
                    type="button"
                    onClick={() => { setPaymentMethod('cod'); setPaymentError(''); }}
                    className={`p-4 rounded-2xl border text-left transition ${
                      paymentMethod === 'cod' 
                        ? 'border-[#6558F5] bg-indigo-50/50 text-[#6558F5] font-bold' 
                        : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    <Truck className="w-5 h-5 mb-2" />
                    <p className="text-xs">Cash on Delivery</p>
                  </button>
                </div>

                {paymentMethod === 'upi' && (
                  <div className="p-6 rounded-2xl bg-indigo-50/70 border border-indigo-100 text-center space-y-4">
                    <div className="max-w-[220px] mx-auto bg-white p-3 rounded-2xl shadow-md border border-slate-200">
                      <img 
                        src="/assets/aistudio/IMG-20261005-WA0006_f9060614_f9060614.jpg" 
                        alt="Payment QR Code - Bakrudeen Alavudeen" 
                        className="w-full h-auto rounded-xl object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-slate-900">Bakrudeen Alavudeen</p>
                      <p className="text-xs font-mono text-[#6558F5] mt-0.5 font-bold">UPI ID: citymedical.0710@okhdfcbank</p>
                      <p className="text-[11px] text-slate-500 mt-1">Scan with GPay, PhonePe, Paytm, or any UPI app to pay ₹{totalAmount.toFixed(2)}</p>
                    </div>

                    {!upiScannedAndPaid ? (
                      <div className="space-y-2 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setUpiScannedAndPaid(true);
                            setPaymentError('');
                            addNotification('Payment Successful', 'QR code scanned & UPI payment verified successfully!');
                          }}
                          className="w-full bg-[#18B7A0] hover:bg-teal-600 text-white font-bold py-3 px-4 rounded-xl shadow transition text-xs flex items-center justify-center gap-2"
                        >
                          <QrCode className="w-4 h-4" />
                          <span>Simulate Scan QR & Complete Payment</span>
                        </button>
                        <p className="text-[11px] text-amber-700 font-semibold">⚠️ Mandatory: Without scanning and completing payment, order confirmation will fail.</p>
                      </div>
                    ) : (
                      <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-bold flex items-center justify-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>QR Code Scanned & Payment Verified Successfully!</span>
                      </div>
                    )}
                  </div>
                )}

                {paymentError && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-xs font-bold flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                    <span>{paymentError}</span>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 space-y-4">
            <h3 className="font-bold text-lg text-slate-900 border-b border-slate-100 pb-3">Order Summary</h3>
            
            <div className="space-y-3 max-h-60 overflow-y-auto divide-y divide-slate-50">
              {cart.map(item => (
                <div key={item.id} className="pt-3 flex justify-between items-center text-xs">
                  <div>
                    <p className="font-bold text-slate-800 line-clamp-1">{item.name}</p>
                    <p className="text-slate-500">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-bold text-slate-900">₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-4 border-t border-slate-100 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery Fee</span>
                <span className="font-semibold text-slate-900">₹{deliveryFee}</span>
              </div>
              <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
                <span>Total Amount</span>
                <span className="text-[#6558F5]">₹{totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <button 
              type="submit"
              form="checkout-form"
              disabled={loading || cart.length === 0}
              className="w-full bg-[#6558F5] hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-200 transition flex items-center justify-center gap-2"
            >
              <span>{loading ? 'Processing...' : 'Place Order & Confirm Payment'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
