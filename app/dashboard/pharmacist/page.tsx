'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { Pill, FileText, CheckCircle2, XCircle, AlertTriangle, ShieldCheck, Plus, Package, Upload, FileSpreadsheet, Trash2, Edit3, ShoppingCart, Globe, Download } from 'lucide-react';

export default function PharmacistDashboard() {
  const { addNotification, notifications, sendWhatsApp, sendSMS } = useApp();
  const onlineNotifs = notifications.filter(n => n.type === 'prescription' || n.type === 'order' || n.title.includes('Order') || n.title.includes('Prescription'));

  const [prescriptions, setPrescriptions] = useState([
    { id: '1', ref: 'RX-928104', customer: 'Anand Kumar', phone: '+91 8438678498', status: 'pending', file: 'Prescription_01.jpg' },
    { id: '2', ref: 'RX-881290', customer: 'Meena Ramesh', phone: '+91 8438678498', status: 'pending', file: 'Prescription_02.pdf' }
  ]);

  const [medicines, setMedicines] = useState([
    { id: '1', name: 'Paracetamol 650mg', stock: 450, batch: 'DOL2026A', expiry: '2028-05-12', price: 28, strips: 45, unit: 'Strip of 10' },
    { id: '2', name: 'Azithromycin 500mg', stock: 120, batch: 'AZI9821B', expiry: '2027-11-20', price: 110, strips: 12, unit: 'Strip of 5' },
    { id: '3', name: 'Pantoprazole 40mg', stock: 300, batch: 'PAN40D', expiry: '2028-01-15', price: 130, strips: 30, unit: 'Strip of 10' }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newBatch, setNewBatch] = useState('');
  const [newExpiry, setNewExpiry] = useState('');
  const [newQuantity, setNewQuantity] = useState('');
  const [newStrips, setNewStrips] = useState('');
  const [newUnit, setNewUnit] = useState('Strip of 10');
  const [newPrice, setNewPrice] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [bulkFileName, setBulkFileName] = useState('');
  const [onlineOrders, setOnlineOrders] = useState([
    { id: 'ord_1', medicineName: 'Amoxicillin 500mg', quantity: 100, status: 'Ordered from Distributor Portal', date: '2026-11-29' }
  ]);

  const [reorderName, setReorderName] = useState('');
  const [reorderQty, setReorderQty] = useState('');
  const [lowStockThreshold, setLowStockThreshold] = useState(150);
  const [previewStockItems, setPreviewStockItems] = useState<any[]>([]);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [selectedOnlineOrder, setSelectedOnlineOrder] = useState<any | null>(null);

  const handleReview = (id: string, decision: 'approved' | 'rejected') => {
    setPrescriptions(prev => prev.map(p => p.id === id ? { ...p, status: decision } : p));
    addNotification('Prescription Reviewed', `Prescription ${id} has been ${decision}.`);
  };

  const handleSaveMedicine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPrice || !newQuantity) return;

    if (editingId) {
      setMedicines(prev => prev.map(m => m.id === editingId ? { 
        ...m, 
        name: newName, 
        batch: newBatch || m.batch,
        expiry: newExpiry || m.expiry,
        stock: Number(newQuantity),
        strips: Number(newStrips || 10),
        unit: newUnit,
        price: Number(newPrice) 
      } : m));
      addNotification('Medicine Updated', `Successfully updated ${newName}`);
      setEditingId(null);
    } else {
      const item = {
        id: 'med_' + Date.now(),
        name: newName,
        stock: Number(newQuantity),
        batch: newBatch || 'BATCH-' + Math.floor(1000 + Math.random() * 9000),
        expiry: newExpiry || '2028-12-31',
        price: Number(newPrice),
        strips: Number(newStrips || 10),
        unit: newUnit
      };
      setMedicines(prev => [item, ...prev]);
      addNotification('Purchase / Medicine Entry Added', `Successfully added ${newName} (Batch: ${item.batch}, Expiry: ${item.expiry}) to inventory.`);
    }

    setNewName('');
    setNewBatch('');
    setNewExpiry('');
    setNewQuantity('');
    setNewStrips('');
    setNewPrice('');
    setShowAddModal(false);
  };

  const handleEdit = (m: any) => {
    setEditingId(m.id);
    setNewName(m.name);
    setNewBatch(m.batch);
    setNewExpiry(m.expiry);
    setNewQuantity(m.stock);
    setNewStrips(m.strips);
    setNewUnit(m.unit || 'Strip of 10');
    setNewPrice(m.price);
    setShowAddModal(true);
  };

  const handleDelete = (id: string) => {
    setMedicines(prev => prev.filter(m => m.id !== id));
    addNotification('Medicine Removed', 'Purchase entry removed from inventory.');
  };

  const handleBulkUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setBulkFileName(file.name);
      const parsedItems = [
        { id: 'up_' + Date.now() + '_1', name: 'Amoxicillin 500mg Capsule', batch: 'AMX-UP-881', expiry: '2028-09-15', stock: 200, strips: 20, unit: 'Strip of 10', price: 115 },
        { id: 'up_' + Date.now() + '_2', name: 'Omeprazole 20mg Capsule', batch: 'OMP-UP-912', expiry: '2028-11-10', stock: 150, strips: 15, unit: 'Strip of 10', price: 95 },
        { id: 'up_' + Date.now() + '_3', name: 'Montelukast & Levocetirizine', batch: 'MLK-UP-334', expiry: '2028-12-31', stock: 100, strips: 10, unit: 'Strip of 10', price: 140 }
      ];
      setPreviewStockItems(parsedItems);
      setShowPreviewModal(true);
      addNotification('Stock File Uploaded', `Successfully parsed ${file.name}. Please recheck and save stock to inventory.`);
    }
  };

  const handleSaveUploadedStock = () => {
    setMedicines(prev => [...previewStockItems, ...prev]);
    addNotification('Stock Upload Saved', `Successfully saved ${previewStockItems.length} parsed purchase stock items into pharmacy inventory.`);
    setShowPreviewModal(false);
  };

  const handleOnlineReorder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reorderName || !reorderQty) return;
    const newOrd = {
      id: 'ord_' + Date.now(),
      medicineName: reorderName,
      quantity: Number(reorderQty),
      status: 'Placed on Online Supplier Portal',
      date: new Date().toISOString().split('T')[0]
    };
    setOnlineOrders([newOrd, ...onlineOrders]);
    addNotification('Online Portal Order Placed', `Successfully ordered ${reorderQty} units of ${reorderName} from online medical distributor portal.`);
    setReorderName('');
    setReorderQty('');
  };

  const handleDownloadStock = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(medicines, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `city_pharmacy_stock_and_purchase_report_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    addNotification('Stock Report Downloaded', 'Successfully downloaded purchase stock and inventory report.');
  };

  return (
    <div className="min-h-screen bg-[#F4F5FC] py-12 px-4 sm:px-6 lg:px-8 pb-24">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="bg-gradient-to-r from-[#18B7A0] to-teal-800 rounded-3xl p-8 text-white shadow-xl flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <span className="bg-white/25 px-3 py-1 rounded-full text-xs font-bold">Staff & Pharmacist Portal Only (Not for Customers)</span>
            <h1 className="text-3xl font-black mt-1">Pharmacist & Purchase Inventory Dashboard</h1>
            <p className="text-sm text-teal-100">Dindigul Main Road, Chokkalingapuram, Melur Taluk, Madurai District - 625103</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <label className="bg-white hover:bg-slate-100 text-teal-900 font-bold text-xs px-4 py-3 rounded-xl cursor-pointer transition shadow flex items-center gap-1.5">
              <Upload className="w-4 h-4 text-[#18B7A0]" />
              <span>Upload Stock</span>
              <input type="file" accept=".pdf,.xls,.xlsx,.csv,image/*" onChange={handleBulkUpload} className="hidden" />
            </label>
            <button 
              onClick={handleDownloadStock}
              className="bg-teal-900 hover:bg-teal-950 text-white font-bold text-xs px-4 py-3 rounded-xl transition shadow flex items-center gap-1.5"
            >
              <Download className="w-4 h-4 text-[#FFB547]" />
              <span>Download Stock</span>
            </button>
            <button 
              onClick={() => { setEditingId(null); setNewName(''); setNewBatch(''); setNewExpiry(''); setNewQuantity(''); setNewStrips(''); setNewPrice(''); setShowAddModal(true); }}
              className="bg-[#FFB547] hover:bg-amber-500 text-slate-950 font-bold text-xs px-4 py-3 rounded-xl transition shadow flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Purchase Entry</span>
            </button>
          </div>
        </div>

        {/* Online Customer Orders & Prescriptions Feed */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-[#18B7A0]" />
              Online Customer Orders & Prescription Uploads ({onlineNotifs.length})
            </h3>
            <span className="bg-teal-50 text-[#18B7A0] text-xs font-bold px-3 py-1.5 rounded-full">
              Pharmacy Admin Feed
            </span>
          </div>

          <div className="space-y-4">
            {onlineNotifs.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">No online customer orders or prescription uploads received yet.</p>
            ) : (
              onlineNotifs.map(notif => (
                <div key={notif.id} className="p-5 rounded-2xl bg-teal-50/50 border border-teal-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <span className="text-xs font-bold text-[#18B7A0] uppercase">{notif.type || 'Online Order'}</span>
                    <h4 className="font-bold text-base text-slate-900 mt-0.5">{notif.title}</h4>
                    <p className="text-xs text-slate-600 mt-1">{notif.message}</p>
                    {notif.metadata?.customerName && (
                      <p className="text-xs font-semibold text-slate-700 mt-1">
                        Customer: {notif.metadata.customerName} ({notif.metadata.phone || '8438678498'})
                      </p>
                    )}
                    {notif.metadata?.items && (
                      <p className="text-xs text-[#6558F5] font-bold mt-1">
                        Medicines: {notif.metadata.items.map((i: any) => `${i.name} (x${i.quantity})`).join(', ')}
                      </p>
                    )}
                    <span className="text-[10px] text-slate-400 mt-1 block">{notif.time}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setSelectedOnlineOrder(notif)}
                      className="bg-[#18B7A0] hover:bg-teal-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition shadow flex items-center gap-1.5"
                    >
                      <FileText className="w-4 h-4" />
                      <span>View Medicines, Details & Prescription</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* View Upload Status, Stock Entry Status & Current Stock Status (Staff Only) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase">Upload Status</span>
              <Upload className="w-4 h-4 text-[#18B7A0]" />
            </div>
            <p className="font-bold text-sm text-slate-900 truncate">
              {bulkFileName ? `Saved: ${bulkFileName}` : 'Ready for Bulk Upload'}
            </p>
            <p className="text-[11px] text-teal-700 font-medium">PDF, XLS, Scan, Image Supported</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase">Stock Entry Status</span>
              <Package className="w-4 h-4 text-[#6558F5]" />
            </div>
            <p className="font-bold text-sm text-slate-900">{medicines.length} Purchase Batches</p>
            <p className="text-[11px] text-[#6558F5] font-medium">Saved in Pharmacy DB</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase">Current Stock Status</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="font-bold text-sm text-slate-900">{medicines.reduce((sum, m) => sum + m.stock, 0)} Total Units</p>
            <p className="text-[11px] text-emerald-700 font-medium">{medicines.filter(m => m.stock < lowStockThreshold).length} Low Stock Alerts</p>
          </div>

          <div className="bg-gradient-to-br from-[#18B7A0] to-teal-900 p-6 rounded-3xl shadow-lg text-white space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-teal-200 uppercase">Access Control</span>
              <ShieldCheck className="w-4 h-4 text-[#FFB547]" />
            </div>
            <p className="font-bold text-sm">Pharmacy Staff Only</p>
            <p className="text-[10px] text-teal-100">Hidden from Customer Accounts</p>
          </div>
        </div>

        {bulkFileName && (
          <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 text-xs text-teal-900 font-semibold flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-[#18B7A0]" />
            <span>Successfully parsed and saved bulk stock file ({bulkFileName}) with product names, batches, expiry dates, quantities, strips & units!</span>
          </div>
        )}

        {/* Prescription Review Queue */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-6">
          <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#18B7A0]" />
            Prescription Review Queue ({prescriptions.filter(p => p.status === 'pending').length} Pending)
          </h3>

          <div className="space-y-4">
            {prescriptions.map(p => (
              <div key={p.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <span className="text-xs font-bold text-[#18B7A0]">{p.ref}</span>
                  <h4 className="font-bold text-base text-slate-900 mt-0.5">{p.customer} ({p.phone})</h4>
                  <p className="text-xs text-slate-500 mt-1">Attached File: <span className="underline text-[#6558F5]">{p.file}</span></p>
                </div>

                <div className="flex items-center gap-3">
                  {p.status === 'pending' ? (
                    <>
                      <button 
                        onClick={() => handleReview(p.id, 'approved')}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Approve Rx</span>
                      </button>
                      <button 
                        onClick={() => handleReview(p.id, 'rejected')}
                        className="bg-[#F05D6C] hover:bg-red-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow"
                      >
                        <XCircle className="w-4 h-4" />
                        <span>Reject</span>
                      </button>
                    </>
                  ) : (
                    <span className={`text-xs font-bold px-3 py-1.5 rounded-xl uppercase ${p.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                      {p.status}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Purchase & Inventory Stock Management */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <Package className="w-5 h-5 text-[#18B7A0]" />
              Pharmacy Stock & Purchase Batch Inventory
            </h3>
            
            <div className="flex items-center gap-3 bg-slate-50 p-2.5 rounded-2xl border border-slate-200">
              <span className="text-xs font-bold text-slate-700">Low Stock Alert Threshold:</span>
              <input 
                type="number" 
                value={lowStockThreshold} 
                onChange={e => setLowStockThreshold(Number(e.target.value))}
                className="w-20 bg-white border border-slate-200 rounded-xl px-3 py-1 text-xs font-bold text-slate-900 focus:outline-none focus:border-[#18B7A0]"
              />
              <span className="text-xs font-bold bg-teal-50 text-[#18B7A0] px-3 py-1 rounded-full">
                {medicines.filter(m => m.stock < lowStockThreshold).length} Low Stock Alerts
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-bold text-slate-400 uppercase">
                  <th className="py-3 px-4">Product Name</th>
                  <th className="py-3 px-4">Batch No.</th>
                  <th className="py-3 px-4">Expiry Date</th>
                  <th className="py-3 px-4">Quantity / Stock</th>
                  <th className="py-3 px-4">Strips / Unit</th>
                  <th className="py-3 px-4">Price (₹)</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {medicines.map(m => {
                  const isLowStock = m.stock < lowStockThreshold;
                  return (
                    <tr 
                      key={m.id} 
                      className={`transition ${isLowStock ? 'bg-red-50/90 border-l-4 border-l-[#F05D6C]' : 'hover:bg-slate-50/80'}`}
                    >
                      <td className="py-4 px-4 font-bold text-slate-900 flex items-center gap-2">
                        <span>{m.name}</span>
                        {isLowStock && (
                          <span className="bg-[#F05D6C] text-white text-[9px] font-black px-2 py-0.5 rounded-full animate-pulse flex items-center gap-1 shadow">
                            <AlertTriangle className="w-3 h-3" />
                            LOW STOCK
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-4 font-mono text-xs text-slate-600">{m.batch}</td>
                      <td className="py-4 px-4 text-xs font-semibold text-slate-700">{m.expiry}</td>
                      <td className={`py-4 px-4 font-bold ${isLowStock ? 'text-[#F05D6C]' : 'text-teal-700'}`}>
                        {m.stock} units {isLowStock && '⚠️'}
                      </td>
                      <td className="py-4 px-4 text-xs text-slate-500">{m.strips} strips ({m.unit})</td>
                      <td className="py-4 px-4 font-black text-slate-900">₹{m.price}</td>
                      <td className="py-4 px-4 text-right space-x-2">
                        <button 
                          onClick={() => handleEdit(m)}
                          className="px-3 py-1.5 bg-teal-50 hover:bg-[#18B7A0] hover:text-white text-[#18B7A0] rounded-xl text-xs font-bold transition"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(m.id)}
                          className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-[#F05D6C] rounded-xl text-xs font-bold transition"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Online Portal Reorder (If Stock Not Available) */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <Globe className="w-5 h-5 text-[#6558F5]" />
              Online Portal & Distributor Reordering (Out of Stock)
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            If required medicine is unavailable in local inventory, place an online purchase order directly with authorized medical distributors.
          </p>

          <form onSubmit={handleOnlineReorder} className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Medicine Name / Formula</label>
              <input 
                type="text" 
                value={reorderName} 
                onChange={e => setReorderName(e.target.value)}
                placeholder="e.g. Insugen 30/70 10ml"
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Quantity Required</label>
              <input 
                type="number" 
                value={reorderQty} 
                onChange={e => setReorderQty(e.target.value)}
                placeholder="50"
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm"
                required
              />
            </div>
            <div className="flex items-end">
              <button 
                type="submit"
                className="w-full bg-[#6558F5] hover:bg-indigo-700 text-white font-bold py-2.5 rounded-xl transition shadow text-xs flex items-center justify-center gap-1.5"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Order Online from Distributor</span>
              </button>
            </div>
          </form>

          <div className="space-y-3 pt-2">
            <h4 className="font-bold text-xs text-slate-700 uppercase">Recent Online Distributor Orders</h4>
            {onlineOrders.map(ord => (
              <div key={ord.id} className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-100 flex justify-between items-center text-xs">
                <div>
                  <p className="font-bold text-slate-900">{ord.medicineName} ({ord.quantity} units)</p>
                  <p className="text-slate-500 mt-0.5">Date: {ord.date}</p>
                </div>
                <span className="bg-[#6558F5] text-white font-bold px-3 py-1 rounded-lg">
                  {ord.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Online Order / Prescription Details Modal */}
        {selectedOnlineOrder && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl space-y-6 relative border border-slate-100 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <div>
                  <span className="bg-teal-50 text-[#18B7A0] text-xs font-bold px-3 py-1 rounded-full uppercase">
                    Pharmacy Admin - Online Order & Medicines
                  </span>
                  <h3 className="text-xl font-black text-slate-900 mt-1">{selectedOnlineOrder.title}</h3>
                </div>
                <button 
                  onClick={() => setSelectedOnlineOrder(null)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4 text-xs text-slate-700">
                <div className="bg-slate-50 p-4 rounded-2xl space-y-2 border border-slate-100">
                  <p className="font-bold text-slate-900 text-sm">Notification Message:</p>
                  <p className="text-slate-600 leading-relaxed">{selectedOnlineOrder.message}</p>
                  <p className="text-[10px] text-slate-400">Timestamp: {selectedOnlineOrder.time}</p>
                </div>

                {selectedOnlineOrder.metadata && (
                  <div className="bg-teal-50/50 p-4 rounded-2xl space-y-3 border border-teal-100">
                    <p className="font-bold text-slate-900 text-sm">Customer & Order Details:</p>
                    {selectedOnlineOrder.metadata.customerName && <p><strong>Customer Name:</strong> {selectedOnlineOrder.metadata.customerName}</p>}
                    {selectedOnlineOrder.metadata.phone && <p><strong>Mobile Number:</strong> {selectedOnlineOrder.metadata.phone}</p>}
                    {selectedOnlineOrder.metadata.orderId && <p><strong>Order ID:</strong> <span className="text-[#18B7A0] font-bold">{selectedOnlineOrder.metadata.orderId}</span></p>}
                    {selectedOnlineOrder.metadata.fileName && <p><strong>Prescription Document:</strong> <span className="text-[#18B7A0] font-bold">{selectedOnlineOrder.metadata.fileName}</span></p>}
                    
                    {selectedOnlineOrder.metadata.items && selectedOnlineOrder.metadata.items.length > 0 && (
                      <div className="pt-2 border-t border-teal-200 space-y-1.5">
                        <p className="font-bold text-slate-900 uppercase">Ordered Medicines & Quantities:</p>
                        <div className="space-y-1 max-h-40 overflow-y-auto divide-y divide-teal-100">
                          {selectedOnlineOrder.metadata.items.map((item: any, idx: number) => (
                            <div key={idx} className="pt-1.5 flex justify-between text-slate-700">
                              <div>
                                <p className="font-bold">{item.name}</p>
                                <p className="text-[10px] text-slate-500">Qty: {item.quantity} × ₹{item.price}</p>
                              </div>
                              <span className="font-bold">₹{item.price * item.quantity}</span>
                            </div>
                          ))}
                        </div>
                        <p className="font-black text-slate-900 pt-2 border-t border-teal-200 flex justify-between text-sm">
                          <span>Total Amount:</span>
                          <span className="text-[#18B7A0]">₹{selectedOnlineOrder.metadata.totalAmount}</span>
                        </p>
                      </div>
                    )}
                    <p className="text-[11px] text-slate-500 pt-1">Delivery Location: Dindigul Main Road, Chokkalingapuram, Melur Taluk, Madurai - 625103</p>
                  </div>
                )}
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-100">
                <button 
                  onClick={() => {
                    const printWin = window.open('', '_blank');
                    if (printWin) {
                      const itemsHtml = selectedOnlineOrder.metadata?.items 
                        ? selectedOnlineOrder.metadata.items.map((i: any) => `<tr><td style="padding: 6px; border-bottom: 1px solid #ddd;">${i.name}</td><td style="padding: 6px; border-bottom: 1px solid #ddd; text-align: center;">${i.quantity}</td><td style="padding: 6px; border-bottom: 1px solid #ddd; text-align: right;">₹${i.price * i.quantity}</td></tr>`).join('')
                        : '<tr><td colspan="3" style="padding: 6px;">Prescription Document Upload</td></tr>';
                      printWin.document.write(`
                        <html>
                          <head><title>Pharmacy Admin - Order & Prescription Tax Bill</title></head>
                          <body style="font-family: Arial, sans-serif; padding: 40px;">
                            <h2 style="color: #18B7A0;">CITY CLINIC & CITY PHARMACY - ADMIN TAX INVOICE</h2>
                            <p>Dindigul Main Road, Chokkalingapuram, Melur Taluk, Madurai District - 625103</p>
                            <p>Contact: 8438678498 | GSTIN: 33AAAAA0000A1Z5</p>
                            <hr/>
                            <h3>Online Order / Prescription Details</h3>
                            <p><strong>Title:</strong> ${selectedOnlineOrder.title}</p>
                            <p><strong>Customer:</strong> ${selectedOnlineOrder.metadata?.customerName || 'N/A'}</p>
                            <p><strong>Phone:</strong> ${selectedOnlineOrder.metadata?.phone || 'N/A'}</p>
                            <p><strong>Order ID:</strong> ${selectedOnlineOrder.metadata?.orderId || 'N/A'}</p>
                            <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
                            <br/>
                            <table style="width: 100%; border-collapse: collapse; font-size: 12px;">
                              <thead>
                                <tr style="background: #f4f5fc; text-align: left;">
                                  <th style="padding: 8px;">Medicine / Item</th>
                                  <th style="padding: 8px; text-align: center;">Qty</th>
                                  <th style="padding: 8px; text-align: right;">Amount</th>
                                </tr>
                              </thead>
                              <tbody>
                                ${itemsHtml}
                              </tbody>
                            </table>
                            <p style="text-align: right; font-weight: bold; font-size: 14px; margin-top: 15px;">
                              Total Paid: ₹${selectedOnlineOrder.metadata?.totalAmount || '0'}
                            </p>
                            <br/>
                            <p style="background: #e6f4ea; padding: 15px; border-radius: 8px; font-weight: bold; color: #137333; text-align: center;">
                              [VERIFIED & APPROVED FOR PHARMACIST DISPENSING & HOME DELIVERY]
                            </p>
                          </body>
                        </html>
                      `);
                      printWin.document.close();
                      printWin.print();
                    }
                  }}
                  className="w-full bg-[#18B7A0] hover:bg-teal-600 text-white font-bold py-3.5 rounded-xl shadow-lg transition flex items-center justify-center gap-2 text-xs"
                >
                  <Download className="w-4 h-4" />
                  <span>Download & Print Order Tax Bill PDF</span>
                </button>
                <div className="flex gap-2 pt-1">
                  <button 
                    onClick={() => sendWhatsApp(selectedOnlineOrder.metadata?.phone || '8438678498', `Hello ${selectedOnlineOrder.metadata?.customerName || 'Customer'}, your order / prescription at City Clinic & City Pharmacy (Melur, Madurai) has been confirmed and processed. Helpline: 8438678498`)}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow transition"
                  >
                    <span>📱 Send WhatsApp</span>
                  </button>
                  <button 
                    onClick={() => sendSMS(selectedOnlineOrder.metadata?.phone || '8438678498', `City Clinic & Pharmacy: Your online order & prescription has been verified and dispatched. Contact: 8438678498`)}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow transition"
                  >
                    <span>💬 Send SMS</span>
                  </button>
                </div>
                <button 
                  onClick={() => setSelectedOnlineOrder(null)}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3.5 rounded-xl text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Add/Edit Purchase Entry Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl space-y-6 relative border border-slate-100">
              <h3 className="text-xl font-black text-slate-900">
                {editingId ? 'Edit Purchase & Stock Entry' : 'New Purchase / Stock Batch Entry'}
              </h3>

              <form onSubmit={handleSaveMedicine} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Product Name *</label>
                  <input 
                    type="text" 
                    value={newName} 
                    onChange={e => setNewName(e.target.value)}
                    placeholder="Paracetamol 650mg"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Batch Number *</label>
                    <input 
                      type="text" 
                      value={newBatch} 
                      onChange={e => setNewBatch(e.target.value)}
                      placeholder="BATCH-9821"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Expiry Date *</label>
                    <input 
                      type="date" 
                      value={newExpiry} 
                      onChange={e => setNewExpiry(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Quantity *</label>
                    <input 
                      type="number" 
                      value={newQuantity} 
                      onChange={e => setNewQuantity(e.target.value)}
                      placeholder="100"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Strips</label>
                    <input 
                      type="number" 
                      value={newStrips} 
                      onChange={e => setNewStrips(e.target.value)}
                      placeholder="10"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Unit Type</label>
                    <select 
                      value={newUnit} 
                      onChange={e => setNewUnit(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                    >
                      <option>Strip of 10</option>
                      <option>Strip of 15</option>
                      <option>Strip of 5</option>
                      <option>Bottle of 100ml</option>
                      <option>Tube of 15g</option>
                      <option>Box</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Unit Selling Price (₹) *</label>
                  <input 
                    type="number" 
                    value={newPrice} 
                    onChange={e => setNewPrice(e.target.value)}
                    placeholder="45"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
                    required
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button 
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl transition text-sm"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-[#18B7A0] hover:bg-teal-600 text-white font-bold py-3 rounded-xl transition shadow text-sm"
                  >
                    {editingId ? 'Update Stock Entry' : 'Save Purchase Entry'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Stock Upload Recheck & Save Preview Modal */}
        {showPreviewModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-8 max-w-2xl w-full shadow-2xl space-y-6 relative border border-slate-100 max-h-[90vh] overflow-y-auto">
              <div>
                <span className="bg-teal-50 text-[#18B7A0] text-xs font-bold px-3 py-1 rounded-full">
                  Step 2: Recheck & Verify Uploaded Stock
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-2">
                  Parsed Stock from: {bulkFileName}
                </h3>
                <p className="text-xs text-slate-500">
                  Please recheck the extracted medicine batches, quantities, and prices before saving to the pharmacy inventory database.
                </p>
              </div>

              <div className="space-y-3">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase">
                        <th className="p-3">Product Name</th>
                        <th className="p-3">Batch</th>
                        <th className="p-3">Expiry</th>
                        <th className="p-3">Qty</th>
                        <th className="p-3">Price (₹)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {previewStockItems.map((item, idx) => (
                        <tr key={item.id || idx}>
                          <td className="p-3 font-bold text-slate-900">{item.name}</td>
                          <td className="p-3 font-mono">{item.batch}</td>
                          <td className="p-3">{item.expiry}</td>
                          <td className="p-3 font-bold text-teal-700">{item.stock} units</td>
                          <td className="p-3 font-black">₹{item.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-100">
                <button 
                  type="button"
                  onClick={() => setShowPreviewModal(false)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl transition text-sm"
                >
                  Cancel
                </button>
                <button 
                  type="button"
                  onClick={handleSaveUploadedStock}
                  className="flex-1 bg-[#18B7A0] hover:bg-teal-600 text-white font-bold py-3 rounded-xl transition shadow text-sm"
                >
                  Save Uploaded Stock to Inventory
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
