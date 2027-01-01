'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { ShieldCheck, Users, Building2, DollarSign, Settings, Bell, FileText, CheckCircle2, Briefcase, Plus, Trash2, Edit3, Download, Upload } from 'lucide-react';

export default function SuperAdminDashboard() {
  const { addNotification } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'staff' | 'careers' | 'applications' | 'settings' | 'audit'>('overview');
  
  // Staff management state with localStorage persistence
  const [staffList, setStaffList] = useState<any[]>(() => {
    const initialStaff = [
      { id: 'st1', name: 'Senthil Nathan', role: 'Pharmacist', phone: '8438678498', salary: '₹22,000 / month', photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400' },
      { id: 'st2', name: 'Priya Sundaram', role: 'Clinic Manager', phone: '8438678498', salary: '₹25,000 / month', photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400' },
      { id: 'st3', name: 'Karthik Raja', role: 'Delivery Staff / Field Staff', phone: '8438678498', salary: '₹16,000 / month', photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400' }
    ];
    if (typeof window === 'undefined') return initialStaff;
    try {
      const saved = localStorage.getItem('city_staff_roster');
      return saved ? JSON.parse(saved) : initialStaff;
    } catch (e) {
      return initialStaff;
    }
  });
  const [showStaffModal, setShowStaffModal] = useState(false);
  const [staffName, setStaffName] = useState('');
  const [staffRole, setStaffRole] = useState('Pharmacist');
  const [staffPhone, setStaffPhone] = useState('8438678498');
  const [staffSalary, setStaffSalary] = useState('');
  const [staffPhotoUrl, setStaffPhotoUrl] = useState('');
  const [editingStaffId, setEditingStaffId] = useState<string | null>(null);

  // Careers state
  const [jobs, setJobs] = useState<any[]>(() => {
    const initialJobs = [
      { id: 'job1', title: 'Resident Medical Officer / Doctor (MBBS)', department: 'City Clinic', salary: '₹60,000 - ₹90,000 / month', applicationsCount: 4 },
      { id: 'job2', title: 'Staff Nurse / Nursing Assistant (GNM / B.Sc)', department: 'City Clinic', salary: '₹15,000 - ₹22,000 / month', applicationsCount: 7 },
      { id: 'job3', title: 'Licensed Pharmacist (D.Pharm / B.Pharm)', department: 'City Pharmacy', salary: '₹18,000 - ₹25,000 / month', applicationsCount: 5 },
      { id: 'job4', title: 'Clinic Receptionist / Patient Coordinator', department: 'City Clinic', salary: '₹12,000 - ₹16,000 / month', applicationsCount: 9 },
      { id: 'job5', title: 'Delivery Executive / Field Staff', department: 'City Pharmacy Delivery', salary: '₹14,000 - ₹18,000 / month', applicationsCount: 3 }
    ];
    if (typeof window === 'undefined') return initialJobs;
    try {
      const saved = localStorage.getItem('city_jobs');
      return saved ? JSON.parse(saved) : initialJobs;
    } catch (e) {
      return initialJobs;
    }
  });

  const [applications] = useState<any[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = localStorage.getItem('city_job_applications');
      return saved ? JSON.parse(saved) : [
        {
          id: 'app_demo_1',
          jobTitle: 'Staff Nurse / Nursing Assistant (GNM / B.Sc)',
          department: 'City Clinic',
          applicantName: 'Priya Sundaram',
          applicantPhone: '+91 8438678498',
          applicantEmail: 'priya@example.com',
          coverNote: '3 years experience in emergency triage and nursing care.',
          cvFileName: 'Priya_Sundaram_Resume.pdf',
          date: new Date().toLocaleDateString()
        }
      ];
    } catch (e) {
      return [];
    }
  });

  const [showJobModal, setShowJobModal] = useState(false);
  const [jobTitle, setJobTitle] = useState('');
  const [jobDepartment, setJobDepartment] = useState('City Pharmacy');
  const [jobSalary, setJobSalary] = useState('');
  const [editingJobId, setEditingJobId] = useState<string | null>(null);

  const handleStaffPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          setStaffPhotoUrl(uploadEvent.target.result as string);
          addNotification('Staff Photo Uploaded', `${file.name} attached successfully.`);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!staffName || !staffSalary) return;

    let updatedStaff;
    if (editingStaffId) {
      updatedStaff = staffList.map(s => s.id === editingStaffId ? { 
        ...s, 
        name: staffName, 
        role: staffRole, 
        phone: staffPhone, 
        salary: staffSalary,
        photoUrl: staffPhotoUrl || s.photoUrl 
      } : s);
      addNotification('Staff Updated', `Successfully updated staff details and photo for ${staffName}`);
      setEditingStaffId(null);
    } else {
      const newStaff = {
        id: 'st_' + Date.now(),
        name: staffName,
        role: staffRole,
        phone: staffPhone || '8438678498',
        salary: staffSalary,
        photoUrl: staffPhotoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400'
      };
      updatedStaff = [newStaff, ...staffList];
      addNotification('Staff Added', `Successfully added ${staffName} to staff roster with photo.`);
    }

    setStaffList(updatedStaff);
    localStorage.setItem('city_staff_roster', JSON.stringify(updatedStaff));
    setStaffName('');
    setStaffSalary('');
    setStaffPhotoUrl('');
    setShowStaffModal(false);
  };

  const handleEditStaff = (st: any) => {
    setEditingStaffId(st.id);
    setStaffName(st.name);
    setStaffRole(st.role);
    setStaffPhone(st.phone);
    setStaffSalary(st.salary);
    setStaffPhotoUrl(st.photoUrl || '');
    setShowStaffModal(true);
  };

  const handleDeleteStaff = (id: string) => {
    const updated = staffList.filter(s => s.id !== id);
    setStaffList(updated);
    localStorage.setItem('city_staff_roster', JSON.stringify(updated));
    addNotification('Staff Removed', 'Staff member removed from roster.');
  };

  const handleSaveJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobTitle || !jobSalary) return;

    let updatedJobs;
    if (editingJobId) {
      updatedJobs = jobs.map(j => j.id === editingJobId ? { ...j, title: jobTitle, department: jobDepartment, salary: jobSalary } : j);
      addNotification('Job Salary Updated', `Successfully updated salary package for ${jobTitle}`);
      setEditingJobId(null);
    } else {
      const newJob = {
        id: 'job_' + Date.now(),
        title: jobTitle,
        department: jobDepartment,
        salary: jobSalary,
        applicationsCount: 0
      };
      updatedJobs = [newJob, ...jobs];
      addNotification('Job Vacancy Posted', `Successfully published ${jobTitle}`);
    }

    setJobs(updatedJobs);
    localStorage.setItem('city_jobs', JSON.stringify(updatedJobs));
    window.dispatchEvent(new Event('city_jobs_updated'));
    setJobTitle('');
    setJobSalary('');
    setShowJobModal(false);
  };

  const handleEditJob = (job: any) => {
    setEditingJobId(job.id);
    setJobTitle(job.title);
    setJobDepartment(job.department);
    setJobSalary(job.salary);
    setShowJobModal(true);
  };

  const handleDeleteJob = (id: string) => {
    const updated = jobs.filter(j => j.id !== id);
    setJobs(updated);
    localStorage.setItem('city_jobs', JSON.stringify(updated));
    window.dispatchEvent(new Event('city_jobs_updated'));
    addNotification('Job Removed', 'Job vacancy listing removed successfully.');
  };

  return (
    <div className="min-h-screen bg-[#F4F5FC] py-12 px-4 sm:px-6 lg:px-8 pb-24">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="bg-gradient-to-r from-[#6558F5] via-purple-700 to-[#18B7A0] rounded-3xl p-8 text-white shadow-xl flex justify-between items-center">
          <div>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold">Super Admin Control</span>
            <h1 className="text-3xl font-black mt-1">CITY CLINIC + CITY PHARMACY Master Dashboard</h1>
            <p className="text-sm text-indigo-100">Contact: 8438678498 | Dindigul Main Road, Chokkalingapuram, Melur, Madurai - 625103</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 bg-white p-2 rounded-2xl shadow-sm border border-slate-100 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`px-5 py-3 rounded-xl text-xs font-bold transition flex items-center gap-2 ${activeTab === 'overview' ? 'bg-[#6558F5] text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Building2 className="w-4 h-4" />
            <span>Overview</span>
          </button>
          <button 
            onClick={() => setActiveTab('users')}
            className={`px-5 py-3 rounded-xl text-xs font-bold transition flex items-center gap-2 ${activeTab === 'users' ? 'bg-[#6558F5] text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Users className="w-4 h-4" />
            <span>Users</span>
          </button>
          <button 
            onClick={() => setActiveTab('staff')}
            className={`px-5 py-3 rounded-xl text-xs font-bold transition flex items-center gap-2 ${activeTab === 'staff' ? 'bg-[#6558F5] text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Users className="w-4 h-4 text-[#FFB547]" />
            <span>Staff Roster & Photos</span>
          </button>
          <button 
            onClick={() => setActiveTab('careers')}
            className={`px-5 py-3 rounded-xl text-xs font-bold transition flex items-center gap-2 ${activeTab === 'careers' ? 'bg-[#6558F5] text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Careers & Salaries</span>
          </button>
          <button 
            onClick={() => setActiveTab('applications')}
            className={`px-5 py-3 rounded-xl text-xs font-bold transition flex items-center gap-2 ${activeTab === 'applications' ? 'bg-[#6558F5] text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <FileText className="w-4 h-4 text-amber-500" />
            <span>Job Applications & CVs</span>
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`px-5 py-3 rounded-xl text-xs font-bold transition flex items-center gap-2 ${activeTab === 'settings' ? 'bg-[#6558F5] text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </button>
          <button 
            onClick={() => setActiveTab('audit')}
            className={`px-5 py-3 rounded-xl text-xs font-bold transition flex items-center gap-2 ${activeTab === 'audit' ? 'bg-[#6558F5] text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Audit Logs</span>
          </button>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 min-h-[350px]">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <h3 className="text-xl font-black text-slate-900">Platform Performance & Statistics</h3>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
                <div className="p-6 rounded-2xl bg-indigo-50 border border-indigo-100 space-y-2">
                  <p className="text-xs font-bold text-[#6558F5]">Total Revenue (Month)</p>
                  <p className="text-2xl font-black text-slate-900">₹4,82,900</p>
                </div>
                <div className="p-6 rounded-2xl bg-teal-50 border border-teal-100 space-y-2">
                  <p className="text-xs font-bold text-[#18B7A0]">Pharmacy Orders</p>
                  <p className="text-2xl font-black text-slate-900">1,420</p>
                </div>
                <div className="p-6 rounded-2xl bg-amber-50 border border-amber-100 space-y-2">
                  <p className="text-xs font-bold text-amber-700">Doctor Appointments</p>
                  <p className="text-2xl font-black text-slate-900">890</p>
                </div>
                <div className="p-6 rounded-2xl bg-purple-50 border border-purple-100 space-y-2">
                  <p className="text-xs font-bold text-purple-700">Active Users</p>
                  <p className="text-2xl font-black text-slate-900">5,310</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-6">
              <h3 className="text-xl font-black text-slate-900">User Roles & Access Control</h3>
              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-sm text-slate-900">Bakrudeen Alavudeen (Super Admin)</h4>
                    <p className="text-xs text-slate-500">admin@cityclinic.com | +91 8438678498</p>
                  </div>
                  <span className="bg-purple-100 text-purple-800 text-xs font-bold px-3 py-1 rounded-full uppercase">
                    Super Admin
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'staff' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-black text-slate-900">Staff Details, Photos & Salaries Management</h3>
                <button 
                  onClick={() => { setEditingStaffId(null); setStaffName(''); setStaffSalary(''); setStaffPhotoUrl(''); setShowStaffModal(true); }}
                  className="bg-[#18B7A0] hover:bg-teal-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition shadow flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Staff Member</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {staffList.map(st => (
                  <div key={st.id} className="p-6 rounded-3xl bg-slate-50 border border-slate-100 space-y-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="relative h-40 rounded-2xl overflow-hidden bg-slate-200">
                        <img 
                          src={st.photoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400'} 
                          alt={st.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute top-3 right-3 bg-[#18B7A0] text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow">
                          {st.role}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-bold text-base text-slate-900">{st.name}</h4>
                        <p className="text-xs text-slate-500 mt-0.5">Phone: {st.phone}</p>
                        <p className="text-xs font-black text-slate-900 mt-1">Salary: {st.salary}</p>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-3 border-t border-slate-200/60">
                      <button 
                        onClick={() => handleEditStaff(st)}
                        className="flex-1 bg-teal-50 hover:bg-[#18B7A0] hover:text-white text-[#18B7A0] font-bold text-xs py-2 rounded-xl transition flex items-center justify-center gap-1"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit Photo & Details</span>
                      </button>
                      <button 
                        onClick={() => handleDeleteStaff(st.id)}
                        className="p-2 bg-red-50 hover:bg-red-100 text-[#F05D6C] rounded-xl transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'careers' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-black text-slate-900">Manage Job Vacancies & Editable Salaries</h3>
                <button 
                  onClick={() => { setEditingJobId(null); setJobTitle(''); setJobSalary(''); setShowJobModal(true); }}
                  className="bg-[#6558F5] hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition shadow flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" />
                  <span>Post New Job Vacancy</span>
                </button>
              </div>

              <div className="space-y-4">
                {jobs.map(job => (
                  <div key={job.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <span className="text-xs font-bold text-[#6558F5]">{job.department}</span>
                      <h4 className="font-bold text-base text-slate-900 mt-0.5">{job.title}</h4>
                      <p className="text-xs text-slate-500 mt-1 font-semibold text-emerald-700">Salary Package: {job.salary}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1.5 rounded-full">
                        Applications: {job.applicationsCount || 0}
                      </span>
                      <button 
                        onClick={() => handleEditJob(job)}
                        className="px-3 py-2 bg-indigo-50 hover:bg-[#6558F5] hover:text-white text-[#6558F5] text-xs font-bold rounded-xl transition"
                      >
                        Edit Salary / Details
                      </button>
                      <button 
                        onClick={() => handleDeleteJob(job.id)}
                        className="p-2.5 bg-red-50 hover:bg-red-100 text-[#F05D6C] rounded-xl transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'applications' && (
            <div className="space-y-6">
              <h3 className="text-xl font-black text-slate-900">Job Applications & Candidate CVs ({applications.length})</h3>
              <div className="space-y-4">
                {applications.length === 0 ? (
                  <p className="text-xs text-slate-500 py-8 text-center">No job applications submitted yet.</p>
                ) : (
                  applications.map((app: any) => (
                    <div key={app.id} className="p-6 rounded-3xl bg-slate-50 border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-[#6558F5]">{app.department} • {app.jobTitle}</span>
                        <h4 className="font-bold text-base text-slate-900">{app.applicantName}</h4>
                        <p className="text-xs text-slate-600">Phone: <span className="font-semibold">{app.applicantPhone}</span> | Email: {app.applicantEmail || 'N/A'}</p>
                        {app.coverNote && <p className="text-xs text-slate-500 italic mt-1">&ldquo;{app.coverNote}&rdquo;</p>}
                        <p className="text-xs text-[#18B7A0] font-bold mt-1">CV File: {app.cvFileName || 'candidate_resume.pdf'}</p>
                        <span className="text-[10px] text-slate-400 block">Applied on: {app.date}</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => {
                            const printWin = window.open('', '_blank');
                            if (printWin) {
                              printWin.document.write(`
                               <html>
                                 <head><title>Candidate CV - ${app.applicantName}</title></head>
                                 <body style="font-family: Arial, sans-serif; padding: 40px;">
                                   <h2 style="color: #6558F5;">CITY CLINIC & CITY PHARMACY - CANDIDATE CV</h2>
                                   <p>Dindigul Main Road, Chokkalingapuram, Melur Taluk, Madurai District - 625103</p>
                                   <hr/>
                                   <h3>Job Application for: ${app.jobTitle}</h3>
                                   <p><strong>Applicant Name:</strong> ${app.applicantName}</p>
                                   <p><strong>Mobile Number:</strong> ${app.applicantPhone}</p>
                                   <p><strong>Email Address:</strong> ${app.applicantEmail || 'N/A'}</p>
                                   <p><strong>Cover Note / Experience:</strong> ${app.coverNote || 'N/A'}</p>
                                   <p><strong>CV File Name:</strong> ${app.cvFileName || 'candidate_resume.pdf'}</p>
                                   <p><strong>Submission Date:</strong> ${app.date}</p>
                                   <br/><br/>
                                   <p style="background: #e6f4ea; padding: 15px; border-radius: 8px; font-weight: bold; color: #137333; text-align: center;">
                                     [VERIFIED CANDIDATE CV - PDF FORMAT DOWNLOADED FROM SUPER ADMIN PORTAL]
                                   </p>
                                 </body>
                               </html>
                              `);
                              printWin.document.close();
                              printWin.print();
                            }
                          }}
                          className="bg-[#18B7A0] hover:bg-teal-600 text-white font-bold text-xs px-5 py-3 rounded-xl transition shadow flex items-center gap-1.5"
                        >
                          <FileText className="w-4 h-4" />
                          <span>Download CV (PDF Format)</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h3 className="text-xl font-black text-slate-900">Payment Gateway & Notification Settings</h3>
              <div className="space-y-4 max-w-xl">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">UPI ID (Fixed Payment QR - Bakrudeen Alavudeen)</label>
                  <input type="text" defaultValue="citymedical.0710@okhdfcbank" disabled className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-mono" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Helpline Phone Number</label>
                  <input type="text" defaultValue="+91 8438678498" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-mono" />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'audit' && (
            <div className="space-y-6">
              <h3 className="text-xl font-black text-slate-900">System Audit Logs</h3>
              <div className="space-y-2 text-xs text-slate-600 font-mono">
                <p>[2026-12-05 03:00:22] SUPER_ADMIN logged in from IP 157.48.21.9</p>
                <p>[2026-12-05 02:15:45] PHARMACIST updated purchase inventory batch</p>
                <p>[2026-12-05 01:12:04] CLINIC_ADMIN updated doctor consultation fees</p>
              </div>
            </div>
          )}
        </div>

        {/* Staff Modal */}
        {showStaffModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl space-y-6 relative border border-slate-100 my-8">
              <h3 className="text-xl font-black text-slate-900">
                {editingStaffId ? 'Edit Staff Photo & Details' : 'Add Staff Member'}
              </h3>

              <form onSubmit={handleSaveStaff} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Staff Name *</label>
                  <input 
                    type="text" 
                    value={staffName} 
                    onChange={e => setStaffName(e.target.value)}
                    placeholder="Senthil Nathan"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Role / Designation</label>
                  <select 
                    value={staffRole} 
                    onChange={e => setStaffRole(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                  >
                    <option>Pharmacist</option>
                    <option>Nurse</option>
                    <option>Clinic Manager</option>
                    <option>Receptionist</option>
                    <option>Delivery Staff / Field Staff</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Staff Photo (Upload Image or URL) *</label>
                  <div className="flex gap-2 items-center">
                    <input 
                      type="text" 
                      value={staffPhotoUrl} 
                      onChange={e => setStaffPhotoUrl(e.target.value)}
                      placeholder="Image URL or upload file..."
                      className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                      required
                    />
                    <label className="bg-[#18B7A0] hover:bg-teal-600 text-white font-bold text-xs px-4 py-3 rounded-xl cursor-pointer transition shadow whitespace-nowrap flex items-center gap-1">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload</span>
                      <input type="file" accept="image/*" onChange={handleStaffPhotoUpload} className="hidden" />
                    </label>
                  </div>
                  {staffPhotoUrl && (
                    <div className="mt-2 w-16 h-16 rounded-xl overflow-hidden border border-slate-200">
                      <img src={staffPhotoUrl} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Salary Package *</label>
                  <input 
                    type="text" 
                    value={staffSalary} 
                    onChange={e => setStaffSalary(e.target.value)}
                    placeholder="₹20,000 / month"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Contact Number</label>
                  <input 
                    type="text" 
                    value={staffPhone} 
                    onChange={e => setStaffPhone(e.target.value)}
                    placeholder="8438678498"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button 
                    type="button" 
                    onClick={() => setShowStaffModal(false)}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl text-xs"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-[#18B7A0] hover:bg-teal-600 text-white font-bold py-3 rounded-xl text-xs shadow"
                  >
                    Save Staff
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
