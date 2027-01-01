'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Stethoscope, Calendar, Clock, Plus, CheckCircle2, ShieldCheck, Users, Edit3, Trash2, Upload, User } from 'lucide-react';

const initialDoctors = [
  { 
    id: 'doc1', 
    name: 'Dr. A. K. Sundaram, MD, DM', 
    speciality: 'Cardiologist', 
    fee: 800, 
    qualifications: 'MBBS, MD, DM',
    photoUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600',
    bio: 'Senior consultant cardiologist with 15+ years experience in interventional cardiology and heart failure care.',
    experienceYears: 15,
    isAvailableToday: true
  },
  { 
    id: 'doc2', 
    name: 'Dr. Meenakshi Raman, MS, MCh', 
    speciality: 'Pediatrician', 
    fee: 700, 
    qualifications: 'MBBS, MS, MCh',
    photoUrl: 'https://images.unsplash.com/photo-1594824813576-9c7ef938479e?auto=format&fit=crop&q=80&w=600',
    bio: 'Dedicated pediatrician specializing in newborn care, child development, and pediatric immunization.',
    experienceYears: 12,
    isAvailableToday: true
  },
  { 
    id: 'doc3', 
    name: 'Dr. Vijayaraghavan Srinivasan, MS', 
    speciality: 'Orthopedic Surgeon', 
    fee: 750, 
    qualifications: 'MBBS, MS',
    photoUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=600',
    bio: 'Expert orthopedic and joint replacement surgeon with extensive experience in trauma and sports injuries.',
    experienceYears: 14,
    isAvailableToday: false
  }
];

export default function ClinicAdminDashboard() {
  const { addNotification } = useApp();
  const [doctors, setDoctors] = useState<any[]>(() => {
    if (typeof window === 'undefined') return initialDoctors;
    try {
      const saved = localStorage.getItem('city_clinic_doctors');
      return saved ? JSON.parse(saved) : initialDoctors;
    } catch (e) {
      return initialDoctors;
    }
  });

  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [speciality, setSpeciality] = useState('Cardiologist');
  const [fee, setFee] = useState('');
  const [qualifications, setQualifications] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [bio, setBio] = useState('');
  const [experienceYears, setExperienceYears] = useState('10');
  const [editingId, setEditingId] = useState<string | null>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          setPhotoUrl(uploadEvent.target.result as string);
          addNotification('Photo Uploaded', `${file.name} attached successfully.`);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !fee) return;

    let updated;
    if (editingId) {
      updated = doctors.map(d => d.id === editingId ? { 
        ...d, 
        name, 
        speciality, 
        fee: Number(fee), 
        qualifications: qualifications || d.qualifications,
        photoUrl: photoUrl || d.photoUrl,
        bio: bio || d.bio,
        experienceYears: Number(experienceYears || d.experienceYears)
      } : d);
      addNotification('Doctor Updated', `Successfully updated details and photo for ${name}`);
      setEditingId(null);
    } else {
      const newDoc = {
        id: 'doc_' + Date.now(),
        name,
        speciality,
        fee: Number(fee),
        qualifications: qualifications || 'MBBS, MD',
        photoUrl: photoUrl || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600',
        bio: bio || 'Specialist consultant at City Clinic, Melur, Madurai.',
        experienceYears: Number(experienceYears || 10),
        isAvailableToday: true
      };
      updated = [newDoc, ...doctors];
      addNotification('Doctor Added', `Successfully added ${name} to City Clinic with photo.`);
    }

    setDoctors(updated);
    localStorage.setItem('city_clinic_doctors', JSON.stringify(updated));
    window.dispatchEvent(new Event('city_doctors_updated'));

    setName('');
    setFee('');
    setQualifications('');
    setPhotoUrl('');
    setBio('');
    setExperienceYears('10');
    setShowAddModal(false);
  };

  const handleEdit = (doc: any) => {
    setEditingId(doc.id);
    setName(doc.name);
    setSpeciality(doc.speciality);
    setFee(doc.fee);
    setQualifications(doc.qualifications);
    setPhotoUrl(doc.photoUrl || '');
    setBio(doc.bio || '');
    setExperienceYears(doc.experienceYears || '10');
    setShowAddModal(true);
  };

  const handleDelete = (id: string) => {
    const updated = doctors.filter(d => d.id !== id);
    setDoctors(updated);
    localStorage.setItem('city_clinic_doctors', JSON.stringify(updated));
    window.dispatchEvent(new Event('city_doctors_updated'));
    addNotification('Doctor Removed', 'Doctor profile removed successfully.');
  };

  return (
    <div className="min-h-screen bg-[#F4F5FC] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="bg-gradient-to-r from-[#6558F5] to-indigo-800 rounded-3xl p-8 text-white shadow-xl flex justify-between items-center">
          <div>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold">City Clinic Admin</span>
            <h1 className="text-3xl font-black mt-1">Clinic Management Dashboard</h1>
            <p className="text-sm text-indigo-100">Dindigul Main Road, Chokkalingapuram, Melur Taluk, Madurai - 625103</p>
          </div>
          <button 
            onClick={() => { setEditingId(null); setName(''); setFee(''); setQualifications(''); setPhotoUrl(''); setBio(''); setExperienceYears('10'); setShowAddModal(true); }}
            className="bg-[#FFB547] hover:bg-amber-500 text-slate-950 font-bold text-xs px-5 py-3 rounded-xl transition shadow flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Doctor</span>
          </button>
        </div>

        {/* Doctors List & Management */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-6">
          <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-[#6558F5]" />
            Manage Doctors, Photos & Consultation Fees
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {doctors.map(doc => (
              <div key={doc.id || doc._id} className="p-6 rounded-3xl bg-slate-50 border border-slate-100 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="relative h-48 rounded-2xl overflow-hidden bg-slate-200">
                    <img 
                      src={doc.photoUrl || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600'} 
                      alt={doc.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-3 right-3 bg-[#6558F5] text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow">
                      {doc.speciality}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-bold text-base text-slate-900">{doc.name}</h4>
                    <p className="text-xs text-[#6558F5] font-semibold mt-0.5">{doc.qualifications}</p>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{doc.bio}</p>
                    <p className="text-sm font-black text-slate-900 pt-2">Fee: ₹{doc.fee || doc.consultationFee}</p>
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t border-slate-200/60">
                  <button 
                    onClick={() => handleEdit(doc)}
                    className="flex-1 bg-indigo-50 hover:bg-[#6558F5] hover:text-white text-[#6558F5] font-bold text-xs py-2.5 rounded-xl transition flex items-center justify-center gap-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Photo & Details</span>
                  </button>
                  <button 
                    onClick={() => handleDelete(doc.id || doc._id)}
                    className="p-2.5 bg-red-50 hover:bg-red-100 text-[#F05D6C] rounded-xl transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add/Edit Doctor Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl space-y-6 relative border border-slate-100 my-8">
              <h3 className="text-xl font-black text-slate-900">
                {editingId ? 'Edit Doctor Photo & Details' : 'Add New Doctor'}
              </h3>

              <form onSubmit={handleSaveDoctor} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Doctor Name *</label>
                  <input 
                    type="text" 
                    value={name} 
                    onChange={e => setName(e.target.value)}
                    placeholder="Dr. Rajesh Kumar"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Speciality</label>
                  <select 
                    value={speciality} 
                    onChange={e => setSpeciality(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                  >
                    <option>Cardiologist</option>
                    <option>Pediatrician</option>
                    <option>Orthopedic Surgeon</option>
                    <option>Dermatologist</option>
                    <option>General Physician</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Qualifications</label>
                  <input 
                    type="text" 
                    value={qualifications} 
                    onChange={e => setQualifications(e.target.value)}
                    placeholder="MBBS, MD (General Medicine)"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Doctor Photo (Upload Image or URL) *</label>
                  <div className="flex gap-2 items-center">
                    <input 
                      type="text" 
                      value={photoUrl} 
                      onChange={e => setPhotoUrl(e.target.value)}
                      placeholder="Image URL or upload file..."
                      className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                      required
                    />
                    <label className="bg-[#6558F5] hover:bg-indigo-700 text-white font-bold text-xs px-4 py-3 rounded-xl cursor-pointer transition shadow whitespace-nowrap flex items-center gap-1">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload</span>
                      <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                    </label>
                  </div>
                  {photoUrl && (
                    <div className="mt-2 w-16 h-16 rounded-xl overflow-hidden border border-slate-200">
                      <img src={photoUrl} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Bio / Profile Description</label>
                  <textarea 
                    value={bio} 
                    onChange={e => setBio(e.target.value)}
                    placeholder="Specialized consultant..."
                    rows={2}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Consultation Fee (₹) *</label>
                    <input 
                      type="number" 
                      value={fee} 
                      onChange={e => setFee(e.target.value)}
                      placeholder="750"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Experience (Years)</label>
                    <input 
                      type="number" 
                      value={experienceYears} 
                      onChange={e => setExperienceYears(e.target.value)}
                      placeholder="12"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button 
                    type="button" 
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl text-xs"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-[#6558F5] hover:bg-indigo-700 text-white font-bold py-3 rounded-xl text-xs shadow"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
