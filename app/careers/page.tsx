'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Briefcase, MapPin, Clock, CheckCircle2, Send, X, User, Phone, Mail, FileText } from 'lucide-react';

const initialJobs = [
  {
    id: 'job1',
    title: 'Resident Medical Officer / Doctor (MBBS)',
    department: 'City Clinic',
    type: 'Full-Time',
    location: 'Chokkalingapuram, Melur, Madurai',
    salary: '₹60,000 - ₹90,000 / month',
    description: 'Provide primary clinical consultations, emergency care, and patient management at City Clinic.',
    requirements: ['MBBS degree with valid TN Medical Council registration', '2+ years clinical experience']
  },
  {
    id: 'job2',
    title: 'Staff Nurse / Nursing Assistant (GNM / B.Sc)',
    department: 'City Clinic',
    type: 'Full-Time',
    location: 'Chokkalingapuram, Melur, Madurai',
    salary: '₹15,000 - ₹22,000 / month',
    description: 'Assist doctors during clinical procedures, patient triage, vital signs monitoring, and injection administration.',
    requirements: ['GNM or B.Sc Nursing qualification', 'Patient care dedication and empathy']
  },
  {
    id: 'job3',
    title: 'Licensed Pharmacist (D.Pharm / B.Pharm)',
    department: 'City Pharmacy',
    type: 'Full-Time',
    location: 'Chokkalingapuram, Melur, Madurai',
    salary: '₹18,000 - ₹25,000 / month',
    description: 'Responsible for dispensing prescription medicines, verifying doctor prescriptions, and managing inventory batches.',
    requirements: ['D.Pharm or B.Pharm degree', 'Valid pharmacist registration certificate']
  },
  {
    id: 'job4',
    title: 'Clinic Receptionist / Patient Coordinator',
    department: 'City Clinic',
    type: 'Full-Time',
    location: 'Chokkalingapuram, Melur, Madurai',
    salary: '₹12,000 - ₹16,000 / month',
    description: 'Manage front desk, patient token queue, appointment bookings, and inquiries.',
    requirements: ['Graduation / HSC with good communication', 'Tamil & English fluency']
  },
  {
    id: 'job5',
    title: 'Delivery Executive / Field Staff',
    department: 'City Pharmacy Delivery',
    type: 'Full-Time',
    location: 'Chokkalingapuram, Melur, Madurai',
    salary: '₹14,000 - ₹18,000 / month',
    description: 'Deliver prescription medicines safely to patients across Melur and Madurai district with tracking.',
    requirements: ['Valid two-wheeler driving license', 'Good local route knowledge of Melur & Madurai']
  }
];

export default function CareersPage() {
  const { addNotification } = useApp();
  const [jobs, setJobs] = useState<any[]>(() => {
    if (typeof window === 'undefined') return initialJobs;
    try {
      const saved = localStorage.getItem('city_jobs');
      return saved ? JSON.parse(saved) : initialJobs;
    } catch (e) {
      return initialJobs;
    }
  });

  React.useEffect(() => {
    const handleUpdate = () => {
      try {
        const saved = localStorage.getItem('city_jobs');
        if (saved) {
          setJobs(JSON.parse(saved));
        }
      } catch (e) {}
    };

    window.addEventListener('storage', handleUpdate);
    window.addEventListener('city_jobs_updated', handleUpdate);
    return () => {
      window.removeEventListener('storage', handleUpdate);
      window.removeEventListener('city_jobs_updated', handleUpdate);
    };
  }, []);

  const [selectedJob, setSelectedJob] = useState<any | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [cvFileName, setCvFileName] = useState('');
  const [cvFileUrl, setCvFileUrl] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCvFileName(file.name);
      setCvFileUrl('https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf');
      addNotification('CV Attached', `${file.name} uploaded successfully.`);
    }
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantPhone || !selectedJob) return;

    const newApplication = {
      id: 'app_' + Date.now(),
      jobId: selectedJob.id,
      jobTitle: selectedJob.title,
      department: selectedJob.department,
      applicantName,
      applicantPhone,
      applicantEmail,
      coverNote,
      cvFileName: cvFileName || 'candidate_resume.pdf',
      cvFileUrl: cvFileUrl || 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      date: new Date().toLocaleDateString()
    };

    try {
      const existingApps = JSON.parse(localStorage.getItem('city_job_applications') || '[]');
      localStorage.setItem('city_job_applications', JSON.stringify([newApplication, ...existingApps]));

      const savedJobs = JSON.parse(localStorage.getItem('city_jobs') || JSON.stringify(jobs));
      const updatedJobs = savedJobs.map((j: any) => j.id === selectedJob.id ? { ...j, applicationsCount: (j.applicationsCount || 0) + 1 } : j);
      localStorage.setItem('city_jobs', JSON.stringify(updatedJobs));
      window.dispatchEvent(new Event('city_jobs_updated'));
    } catch (e) {}

    setSubmitted(true);
    addNotification('Job Application Submitted', `Application received for ${selectedJob.title} with CV PDF.`);
  };

  return (
    <div className="min-h-screen bg-[#F4F5FC] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="bg-gradient-to-r from-[#6558F5] via-indigo-700 to-[#18B7A0] rounded-3xl p-8 sm:p-12 text-white shadow-xl space-y-3">
          <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold text-[#FFB547]">
            Join Our Healthcare Team
          </span>
          <h1 className="text-3xl sm:text-4xl font-black">Careers at City Clinic & City Pharmacy</h1>
          <p className="text-sm text-indigo-100 max-w-xl">
            We are hiring Doctors, Nursing Staff, Pharmacists, and Coordinators at Dindigul Main Road, Chokkalingapuram, Melur Taluk, Madurai.
          </p>
        </div>

        {/* Jobs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {jobs.map((job: any) => (
            <div key={job.id} className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col justify-between space-y-6 hover:shadow-2xl transition">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="bg-indigo-50 text-[#6558F5] text-xs font-bold px-3 py-1 rounded-full">
                    {job.department}
                  </span>
                  <span className="bg-emerald-50 text-[#25B87A] text-xs font-bold px-3 py-1 rounded-full">
                    {job.type || 'Full-Time'}
                  </span>
                </div>

                <div>
                  <h3 className="font-black text-xl text-slate-900">{job.title}</h3>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#18B7A0]" />
                    <span>{job.location || 'Melur, Madurai'}</span>
                  </p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{job.description}</p>

                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  <p className="text-xs font-bold text-slate-800">Requirements:</p>
                  <ul className="text-xs text-slate-500 list-disc list-inside space-y-1">
                    {(job.requirements || ['Relevant qualifications']).map((req: string, idx: number) => (
                      <li key={idx}>{req}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <button 
                  onClick={() => { setSelectedJob(job); setSubmitted(false); setCvFileName(''); }}
                  className="w-full bg-[#6558F5] hover:bg-indigo-700 text-white font-bold text-xs py-3.5 rounded-xl transition shadow text-center"
                >
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Application Modal */}
        {selectedJob && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl space-y-6 relative border border-slate-100 my-8">
              <button 
                onClick={() => setSelectedJob(null)}
                className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
              >
                <X className="w-5 h-5" />
              </button>

              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 bg-emerald-50 text-[#25B87A] rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-bold text-xl text-slate-900">Application Submitted!</h4>
                  <p className="text-xs text-slate-500">Thank you for applying for <span className="font-bold text-slate-800">{selectedJob.title}</span>. Our HR team will contact you soon.</p>
                  <button 
                    onClick={() => setSelectedJob(null)}
                    className="bg-[#6558F5] text-white font-bold px-6 py-2.5 rounded-xl text-xs"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApply} className="space-y-4">
                  <div>
                    <span className="text-xs font-bold text-[#6558F5]">{selectedJob.department}</span>
                    <h3 className="text-xl font-black text-slate-900 mt-0.5">Apply for {selectedJob.title}</h3>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                    <input 
                      type="text" 
                      value={applicantName} 
                      onChange={e => setApplicantName(e.target.value)}
                      placeholder="Anand Kumar"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Number *</label>
                    <input 
                      type="text" 
                      value={applicantPhone} 
                      onChange={e => setApplicantPhone(e.target.value)}
                      placeholder="+91 8438678498"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                    <input 
                      type="email" 
                      value={applicantEmail} 
                      onChange={e => setApplicantEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Upload CV / Resume (PDF Format) *</label>
                    <label className="w-full bg-slate-50 border-2 border-dashed border-slate-200 hover:border-[#6558F5] rounded-xl p-4 text-center cursor-pointer transition flex flex-col items-center justify-center gap-1">
                      <FileText className="w-5 h-5 text-[#6558F5]" />
                      <span className="text-xs font-bold text-slate-700">{cvFileName || 'Click to upload CV (PDF format)'}</span>
                      <input type="file" accept=".pdf,application/pdf" onChange={handleCvChange} className="hidden" required />
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Cover Note / Experience Summary</label>
                    <textarea 
                      value={coverNote} 
                      onChange={e => setCoverNote(e.target.value)}
                      placeholder="Briefly describe your experience and qualifications..."
                      rows={3}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-[#6558F5] hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl shadow-lg transition flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Application & CV</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
