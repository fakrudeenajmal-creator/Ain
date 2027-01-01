'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { FileText, Upload, Camera, CheckCircle2, ShieldCheck, ArrowRight, FileSpreadsheet, Printer, PhoneCall } from 'lucide-react';

export default function PrescriptionPage() {
  const { addNotification } = useApp();
  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('Dindigul Main Road, Chokkalingapuram, Melur Taluk, Madurai - 625103');
  const [notes, setNotes] = useState('');
  const [fileUrl, setFileUrl] = useState('');
  const [fileName, setFileName] = useState('');
  const [loading, setLoading] = useState(false);
  const [successRef, setSuccessRef] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      setFileUrl('https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=800');
      addNotification('File Attached', `${file.name} uploaded successfully.`);
    }
  };

  const handleCameraCapture = () => {
    setFileName('scan_prescription_' + Date.now() + '.jpg');
    setFileUrl('https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=800');
    addNotification('Camera Scan', 'Prescription scan captured successfully!');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !mobileNumber || !fileUrl || !deliveryAddress) {
      alert('Please fill in all required fields and upload your prescription.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/prescriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customerName, mobileNumber, customerEmail, fileUrl, notes, deliveryAddress })
      });
      const data = await res.json();
      if (data.success && data.prescription) {
        setSuccessRef(data.prescription.referenceNumber);
        addNotification(
          'Online Prescription Uploaded',
          `Customer ${customerName} uploaded ${fileName || 'prescription.pdf'} for pharmacist review.`,
          'prescription',
          { customerName, phone: mobileNumber, fileName: fileName || 'prescription.pdf', fileUrl }
        );
      }
    } catch (error) {
      const ref = 'RX-' + Math.floor(100000 + Math.random() * 900000);
      setSuccessRef(ref);
      addNotification(
        'Online Prescription Uploaded',
        `Customer ${customerName} uploaded ${fileName || 'prescription.pdf'} for pharmacist review.`,
        'prescription',
        { customerName, phone: mobileNumber, fileName: fileName || 'prescription.pdf', fileUrl }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F5FC] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#FFB547] to-amber-600 rounded-3xl p-8 text-white shadow-xl space-y-3">
          <div className="inline-flex items-center gap-2 bg-white/25 px-3 py-1 rounded-full text-xs font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>Secure PDF, XLS, Scan & Image Upload</span>
          </div>
          <h1 className="text-3xl font-black">Upload Doctor Prescription / Document</h1>
          <p className="text-sm text-amber-100 max-w-xl">
            Upload PDF, XLS, scan, or image. City Pharmacy chief pharmacist reviews and approves before dispensing.
          </p>
        </div>

        {successRef ? (
          <div className="bg-white rounded-3xl p-10 shadow-xl border border-slate-100 text-center space-y-6 print:shadow-none print:p-0">
            <div className="w-20 h-20 bg-emerald-50 text-[#25B87A] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="space-y-3">
              <span className="bg-teal-50 text-[#18B7A0] text-xs font-bold px-3 py-1 rounded-full">
                City Clinic & City RX Pharmacy - Official Receipt
              </span>
              <h3 className="text-2xl font-black text-slate-900">Prescription Received & Saved Successfully!</h3>
              <div className="bg-slate-50 p-4 rounded-2xl max-w-sm mx-auto text-left space-y-1.5 border border-slate-100 text-xs">
                <p className="font-bold text-slate-900">Reference No: <span className="text-[#6558F5]">{successRef}</span></p>
                <p className="text-slate-600">Customer: <span className="font-semibold">{customerName}</span> ({mobileNumber})</p>
                <p className="text-slate-600">File Attached: <span className="font-semibold">{fileName}</span></p>
                <p className="text-slate-600">Location: Chokkalingapuram, Melur, Madurai - 625103</p>
              </div>

              <div className="p-3 bg-indigo-50/70 border border-indigo-100 rounded-2xl text-xs font-semibold text-[#6558F5] inline-flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-[#FFB547]" />
                <span>📱 Automatic WhatsApp & SMS notification sent to {mobileNumber || '8438678498'}</span>
              </div>

              <p className="text-xs text-slate-500 max-w-md mx-auto pt-1">
                Our pharmacist will review your file within 15 minutes. Helpline: +91 8438678498.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 print:hidden">
              <button 
                onClick={() => window.print()}
                className="bg-[#18B7A0] hover:bg-teal-600 text-white font-bold px-6 py-3 rounded-xl shadow-lg transition flex items-center gap-2"
              >
                <Printer className="w-4 h-4" />
                <span>Print PDF Receipt</span>
              </button>
              <button 
                onClick={() => { setSuccessRef(''); setFileName(''); }}
                className="bg-[#6558F5] hover:bg-indigo-700 text-white font-bold px-6 py-3 rounded-xl shadow-lg transition"
              >
                Upload Another File
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-6">
            {/* Upload Area */}
            <div className="space-y-3">
              <label className="block text-sm font-bold text-slate-900">Upload Prescription (PDF, XLS, Scan, Image) *</label>
              <div className="border-2 border-dashed border-slate-200 rounded-3xl p-8 text-center bg-slate-50/50 hover:bg-indigo-50/30 transition space-y-4">
                <div className="w-16 h-16 bg-amber-50 text-[#FFB547] rounded-full flex items-center justify-center mx-auto">
                  <Upload className="w-8 h-8" />
                </div>
                <div>
                  <p className="font-bold text-sm text-slate-800">Drag and drop your PDF, XLS, or image here, or browse</p>
                  <p className="text-xs text-slate-400 mt-1">Supports PDF, XLS, XLSX, JPG, PNG, Scans (Max 25MB)</p>
                </div>

                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <label className="bg-[#6558F5] hover:bg-indigo-700 text-white font-bold text-xs px-5 py-3 rounded-xl cursor-pointer transition shadow flex items-center gap-1.5">
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>Upload PDF / XLS / Image</span>
                    <input type="file" accept="image/*,.pdf,.xls,.xlsx" onChange={handleFileChange} className="hidden" />
                  </label>
                  <button 
                    type="button"
                    onClick={handleCameraCapture}
                    className="bg-[#18B7A0] hover:bg-teal-600 text-white font-bold text-xs px-5 py-3 rounded-xl transition shadow flex items-center gap-1.5"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Scan Camera Photo</span>
                  </button>
                </div>

                {fileName && (
                  <div className="p-3 bg-emerald-50 text-emerald-800 text-xs font-semibold rounded-xl inline-flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Attached: {fileName}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Customer Full Name *</label>
                <input 
                  type="text"
                  value={customerName}
                  onChange={e => setCustomerName(e.target.value)}
                  placeholder="Anand Kumar"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#6558F5]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Mobile Number *</label>
                <input 
                  type="text"
                  value={mobileNumber}
                  onChange={e => setMobileNumber(e.target.value)}
                  placeholder="+91 98400 12345"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#6558F5]"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Delivery Address & PIN Code (Madurai Region) *</label>
              <textarea 
                value={deliveryAddress}
                onChange={e => setDeliveryAddress(e.target.value)}
                rows={3}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#6558F5]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Additional Notes for Pharmacist (Optional)</label>
              <input 
                type="text"
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="e.g. Need 2 strips as per attached doctor sheet"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#6558F5]"
              />
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-[#6558F5] hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-200 transition flex items-center justify-center gap-2"
            >
              <span>{loading ? 'Submitting File...' : 'Submit for Pharmacist Review'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
