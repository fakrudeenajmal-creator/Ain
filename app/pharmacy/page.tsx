'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Search, Pill, ShoppingCart, ShieldCheck, Filter, QrCode, AlertCircle, ArrowUpDown } from 'lucide-react';

export default function PharmacyPage() {
  const { addToCart } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLetter, setSelectedLetter] = useState('All');
  const [sortBy, setSortBy] = useState<'az' | 'za' | 'priceLow' | 'priceHigh'>('az');
  const [searchQuery, setSearchQuery] = useState('');
  const [scannerOpen, setScannerOpen] = useState(false);
  const [scanResult, setScanResult] = useState('');

  const [medicines] = useState([
    {
      _id: '1',
      name: 'Paracetamol 650mg (Dolo-650)',
      category: 'Pain Relief & Fever',
      price: 32.50,
      discountPrice: 28.00,
      stock: 450,
      isPrescriptionRequired: false,
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400',
      description: 'Effective antipyretic and analgesic for fever, body ache, headache, and mild neuralgia.',
      dosage: '1 tablet every 6 hours as needed',
      manufacturer: 'Micro Labs Ltd',
    },
    {
      _id: '2',
      name: 'Azithromycin 500mg Tablet',
      category: 'Antibiotics',
      price: 125.00,
      discountPrice: 110.00,
      stock: 120,
      isPrescriptionRequired: true,
      image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&q=80&w=400',
      description: 'Broad-spectrum antibiotic prescribed for bacterial respiratory infections.',
      dosage: '1 tablet daily for 3 to 5 days',
      manufacturer: 'Cipla Ltd',
    },
    {
      _id: '3',
      name: 'Pantoprazole 40mg Gastro-Resistant',
      category: 'Gastric & Digestion',
      price: 145.00,
      discountPrice: 130.00,
      stock: 300,
      isPrescriptionRequired: false,
      image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=400',
      description: 'Proton pump inhibitor used to treat acid reflux, GERD, and gastric ulcers.',
      dosage: '1 tablet empty stomach in the morning',
      manufacturer: 'Sun Pharmaceuticals',
    },
    {
      _id: '4',
      name: 'Multivitamin & Ginseng Capsules',
      category: 'Wellness & Immunity',
      price: 45.00,
      discountPrice: 40.00,
      stock: 500,
      isPrescriptionRequired: false,
      image: 'https://images.unsplash.com/photo-1577401239170-897942555fb3?auto=format&fit=crop&q=80&w=400',
      description: 'Comprehensive multivitamin and antioxidant formula for vitality.',
      dosage: '1 capsule daily after breakfast',
      manufacturer: 'Pfizer Ltd',
    },
    {
      _id: '5',
      name: 'Amoxicillin & Potassium Clavulanate',
      category: 'Antibiotics',
      price: 210.00,
      discountPrice: 185.00,
      stock: 150,
      isPrescriptionRequired: true,
      image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=400',
      description: 'Combination antibiotic used for various bacterial infections including ear and sinus infections.',
      dosage: '1 tablet twice daily',
      manufacturer: 'GlaxoSmithKline',
    },
    {
      _id: '6',
      name: 'Cetirizine 10mg Allergy Relief',
      category: 'Allergy & Cold',
      price: 22.00,
      discountPrice: 18.50,
      stock: 600,
      isPrescriptionRequired: false,
      image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&q=80&w=400',
      description: 'Antihistamine for relief of allergic symptoms such as watery eyes, runny nose, and itching.',
      dosage: '1 tablet daily at bedtime',
      manufacturer: 'Dr. Reddy Laboratories',
    },
    {
      _id: '7',
      name: 'B Complex with Vitamin C & Zinc',
      category: 'Wellness & Immunity',
      price: 85.00,
      discountPrice: 75.00,
      stock: 350,
      isPrescriptionRequired: false,
      image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?auto=format&fit=crop&q=80&w=400',
      description: 'Immunity booster tablet with essential B vitamins and zinc supplementation.',
      dosage: '1 tablet daily after lunch',
      manufacturer: 'Abbott Healthcare',
    },
    {
      _id: '8',
      name: 'Glimepiride & Metformin Tablets',
      category: 'Diabetes Care',
      price: 95.00,
      discountPrice: 85.00,
      stock: 220,
      isPrescriptionRequired: true,
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400',
      description: 'Oral antidiabetic medication for managing type 2 diabetes mellitus.',
      dosage: 'As prescribed by endocrinologist',
      manufacturer: 'Sanofi India',
    }
  ]);

  const categories = [
    'All', 'Pain Relief & Fever', 'Antibiotics', 'Gastric & Digestion', 
    'Diabetes Care', 'Wellness & Immunity', 'Allergy & Cold', 'Medical Devices'
  ];

  const alphabetList = ['All', ...Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ')];

  const filteredMedicines = medicines.filter(m => {
    const matchesCategory = selectedCategory === 'All' || m.category === selectedCategory;
    const matchesLetter = selectedLetter === 'All' || m.name.toUpperCase().startsWith(selectedLetter);
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = !query || 
      m.name.toLowerCase().includes(query) || 
      m.category.toLowerCase().includes(query) ||
      m.description.toLowerCase().includes(query) ||
      m.manufacturer.toLowerCase().includes(query);
    return matchesCategory && matchesLetter && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'az') return a.name.localeCompare(b.name);
    if (sortBy === 'za') return b.name.localeCompare(a.name);
    if (sortBy === 'priceLow') return (a.discountPrice || a.price) - (b.discountPrice || b.price);
    if (sortBy === 'priceHigh') return (b.discountPrice || b.price) - (a.discountPrice || a.price);
    return 0;
  });

  const handleScanBarcode = () => {
    setScannerOpen(true);
    setTimeout(() => {
      setScanResult('Paracetamol 650mg (Dolo-650) - Barcode #890123456789');
      setSearchQuery('Paracetamol');
      setScannerOpen(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#F4F5FC] py-12 px-4 sm:px-6 lg:px-8 pb-24">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header & Search */}
        <div className="bg-gradient-to-r from-[#18B7A0] to-teal-700 rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-2">
            <span className="bg-white/10 px-3 py-1 rounded-full text-xs font-bold text-[#FFB547]">
              CityRX Pharmacy Store
            </span>
            <h1 className="text-3xl sm:text-4xl font-black">Genuine Medicines & 24/7 Delivery</h1>
            <p className="text-sm text-teal-100 max-w-lg">
              Order prescription and OTC medicines verified by licensed pharmacists with express delivery across Melur & Madurai.
            </p>
          </div>

          <button 
            onClick={handleScanBarcode}
            className="bg-white hover:bg-slate-100 text-teal-900 font-bold px-6 py-3.5 rounded-2xl shadow-lg transition flex items-center gap-2"
          >
            <QrCode className="w-5 h-5 text-[#18B7A0]" />
            <span>Scan Medicine Barcode / QR</span>
          </button>
        </div>

        {/* Scanner Simulation Modal */}
        {scannerOpen && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center space-y-4 shadow-2xl">
              <div className="w-20 h-20 bg-teal-50 text-[#18B7A0] rounded-full flex items-center justify-center mx-auto animate-pulse">
                <QrCode className="w-10 h-10" />
              </div>
              <h3 className="font-bold text-lg text-slate-900">Scanning Barcode...</h3>
              <p className="text-xs text-slate-500">Please point your camera at the medicine strip barcode or QR code.</p>
            </div>
          </div>
        )}

        {/* Search, Sort & Categories */}
        <div className="space-y-4 bg-white p-6 rounded-3xl shadow-md border border-slate-100">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <input 
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search by medicine name, salt or brand..."
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-12 pr-4 text-sm text-slate-900 shadow-sm focus:outline-none focus:border-[#18B7A0]"
              />
              {searchQuery.trim().length > 0 && filteredMedicines.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-slate-100 z-50 overflow-hidden max-h-60 overflow-y-auto divide-y divide-slate-50">
                  {filteredMedicines.map(med => (
                    <div 
                      key={'auto_' + med._id}
                      onClick={() => {
                        addToCart({
                          id: med._id || med.name,
                          name: med.name,
                          price: med.discountPrice || med.price,
                          image: med.image,
                          isPrescriptionRequired: med.isPrescriptionRequired
                        });
                        setSearchQuery('');
                      }}
                      className="p-3 hover:bg-teal-50/80 cursor-pointer flex justify-between items-center transition"
                    >
                      <div>
                        <p className="font-bold text-xs text-slate-900">{med.name}</p>
                        <p className="text-[10px] text-teal-700">{med.category} • ₹{med.discountPrice || med.price}</p>
                      </div>
                      <span className="text-[10px] bg-[#18B7A0] text-white font-bold px-2.5 py-1 rounded-lg">
                        Select & Order
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto justify-between">
              <div className="flex items-center gap-2">
                <ArrowUpDown className="w-4 h-4 text-slate-500" />
                <span className="text-xs font-bold text-slate-700">Sort By:</span>
              </div>
              <select 
                value={sortBy} 
                onChange={e => setSortBy(e.target.value as any)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:border-[#18B7A0]"
              >
                <option value="az">Alphabetical (A - Z)</option>
                <option value="za">Alphabetical (Z - A)</option>
                <option value="priceLow">Price: Low to High</option>
                <option value="priceHigh">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Categories Horizontal Scroll */}
          <div className="w-full overflow-x-auto flex gap-2 pt-2">
            {categories.map((cat) => (
              <button 
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                  selectedCategory === cat 
                    ? 'bg-[#18B7A0] text-white shadow-lg shadow-teal-500/20' 
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Alphabet A-Z Filter Bar */}
          <div className="pt-2 border-t border-slate-100">
            <p className="text-[11px] font-bold text-slate-400 uppercase mb-2">Filter by Alphabet (A - Z)</p>
            <div className="flex flex-wrap gap-1.5">
              {alphabetList.map(letter => (
                <button
                  key={letter}
                  onClick={() => setSelectedLetter(letter)}
                  className={`w-8 h-8 rounded-xl text-xs font-bold transition flex items-center justify-center ${
                    selectedLetter === letter 
                      ? 'bg-[#6558F5] text-white shadow' 
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {letter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {scanResult && (
          <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 flex justify-between items-center text-xs text-teal-800 font-semibold">
            <span>Scanned: {scanResult}</span>
            <button onClick={() => setScanResult('')} className="text-teal-900 font-bold hover:underline">Dismiss</button>
          </div>
        )}

        {/* Medicines Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredMedicines.map((med) => (
            <div key={med._id || med.name} className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm hover:shadow-xl transition flex flex-col justify-between">
              <div>
                <div className="relative h-48 rounded-2xl overflow-hidden bg-slate-50 mb-4">
                  <img src={med.image} alt={med.name} className="w-full h-full object-cover" />
                  {med.isPrescriptionRequired && (
                    <span className="absolute top-3 right-3 bg-amber-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow">
                      Prescription Required
                    </span>
                  )}
                </div>

                <span className="text-xs font-semibold text-[#18B7A0]">{med.category}</span>
                <h3 className="font-bold text-base text-slate-900 mt-1">{med.name}</h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{med.description}</p>

                <div className="mt-3 text-[11px] text-slate-400 space-y-0.5">
                  <p>Manufacturer: {med.manufacturer}</p>
                  <p>Dosage: {med.dosage}</p>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 line-through">₹{med.price}</span>
                  <p className="text-lg font-black text-slate-900">₹{med.discountPrice || med.price}</p>
                </div>

                <button 
                  onClick={() => addToCart({
                    id: med._id || med.name,
                    name: med.name,
                    price: med.discountPrice || med.price,
                    image: med.image,
                    isPrescriptionRequired: med.isPrescriptionRequired
                  })}
                  className="bg-[#18B7A0] hover:bg-teal-600 text-white text-xs font-bold px-4 py-3 rounded-xl transition shadow flex items-center gap-1.5"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
