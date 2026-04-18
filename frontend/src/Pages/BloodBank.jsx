import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB, saveDB, getDB } from '../utils/db';
import { Droplets, UserPlus, Heart, Search, AlertTriangle, History, ClipboardCheck, FlaskConical, Thermometer } from 'lucide-react';
import Swal from 'sweetalert2';

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const BloodBank = () => {
  const [inventory, setInventory] = useState([]);
  const [donors, setDonors] = useState([]);
  const [showDonorModal, setShowDonorModal] = useState(false);
  
  const [donorForm, setDonorForm] = useState({
    name: '',
    bloodGroup: 'O+',
    lastDonation: '',
    contact: '',
  });

  useEffect(() => {
    const db = getDB();
    if (!db.blood_bank) {
      db.blood_bank = bloodGroups.map(group => ({
        group,
        bags: Math.floor(Math.random() * 20) + 5,
        status: group === 'AB-' ? 'Critical' : 'Stable'
      }));
      db.donors = [
        { id: 1, name: 'Robert C. Martin', bloodGroup: 'O+', lastDonation: '2023-05-12' },
        { id: 2, name: 'Ada Lovelace', bloodGroup: 'A-', lastDonation: '2023-08-22' },
      ];
      saveDB(db);
    }
    setInventory(db.blood_bank);
    setDonors(db.donors);
  }, []);

  const handleDonorRegistration = (e) => {
    e.preventDefault();
    const newDonor = { ...donorForm, id: Date.now() };
    addToDB('donors', newDonor);
    setDonors(getTable('donors'));
    setShowDonorModal(false);
    
    Swal.fire({
      title: 'Donor Registered',
      text: `${donorForm.name} added to the potential donor database.`,
      icon: 'success',
      background: '#141414',
      color: '#fff',
      confirmButtonColor: '#dc2626'
    });
  };

  return (
    <Layout activeId="blood-bank">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center space-x-4">
           <div className="p-3 bg-red-500/10 rounded-2xl border border-red-500/20">
             <Droplets className="w-8 h-8 text-red-500" />
           </div>
           <div>
             <h1 className="text-3xl font-black text-white tracking-tight">Blood Bank Management</h1>
             <p className="text-gray-500 text-sm mt-1">Inventory control, component tracking, and donor registry.</p>
           </div>
        </div>
        <button 
          onClick={() => setShowDonorModal(true)}
          className="flex items-center space-x-2 bg-red-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-red-700 transition-all shadow-lg shadow-red-600/20"
        >
          <UserPlus className="w-4 h-4" />
          <span>Register Donor</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Inventory Grid */}
        <div className="lg:col-span-3 space-y-8">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {inventory.map((item) => (
                <div key={item.group} className="glass-panel p-6 flex flex-col items-center justify-center relative group hover:border-red-500/30 transition-all">
                   <div className={`absolute top-4 right-4 w-2 h-2 rounded-full ${item.status === 'Critical' ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></div>
                   <p className="text-3xl font-black text-white mb-2">{item.group}</p>
                   <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{item.bags} Bags Available</p>
                   {item.status === 'Critical' && (
                     <span className="mt-3 px-2 py-0.5 bg-red-500/10 text-red-500 text-[8px] font-black uppercase tracking-widest border border-red-500/20 rounded">Urgent Need</span>
                   )}
                </div>
              ))}
           </div>

           <div className="glass-panel overflow-hidden">
             <div className="p-6 border-b border-white/5 bg-white/[0.01] flex items-center justify-between">
                <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center space-x-2">
                   <Heart className="w-4 h-4 text-red-500" />
                   <span>Recent Donors</span>
                </h3>
             </div>
             <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10">
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Donor Name</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Blood Group</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Last Donated</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {donors.map((d) => (
                    <tr key={d.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-8 py-6">
                        <p className="text-sm font-black text-white uppercase">{d.name}</p>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-[#D4AF37] font-black">{d.bloodGroup}</span>
                      </td>
                      <td className="px-8 py-6 text-xs text-gray-500 font-bold uppercase tracking-widest">{d.lastDonation || 'First Time'}</td>
                      <td className="px-8 py-6">
                        <button className="p-2 bg-white/5 rounded-lg text-gray-500 hover:text-white transition-all"><History className="w-4 h-4"/></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
             </table>
           </div>
        </div>

        {/* Component Tracking Sidebar */}
        <div className="space-y-6">
           <div className="glass-panel p-8 space-y-8">
              <h3 className="text-xs font-black text-white uppercase tracking-widest border-b border-white/5 pb-4">Lab Components</h3>
              <div className="space-y-6">
                 {[
                   { label: 'Fresh Frozen Plasma', value: '42 Units', icon: FlaskConical, color: 'text-yellow-500' },
                   { label: 'Platelet Concentrates', value: '18 Units', icon: Thermometer, color: 'text-orange-500' },
                   { label: 'Packed RBCs', value: '124 Units', icon: Droplets, color: 'text-red-500' },
                 ].map((comp, idx) => (
                   <div key={idx} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div className="flex items-center space-x-3">
                         <comp.icon className={`w-4 h-4 ${comp.color}`} />
                         <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{comp.label}</span>
                      </div>
                      <span className="text-[10px] font-black text-white uppercase">{comp.value}</span>
                   </div>
                 ))}
              </div>
           </div>

           <div className="p-6 bg-red-500/5 border border-red-500/10 rounded-3xl">
              <div className="flex items-center space-x-3 mb-3">
                 <AlertCircle className="w-3.5 h-3.5 text-red-500" />
                 <p className="text-[9px] font-black text-red-500 uppercase tracking-[0.2em]">Safety Protocol</p>
              </div>
              <p className="text-[10px] text-gray-600 leading-relaxed italic">Mandatory 3-step screening (HIV, HBV, HCV) must be recorded before bag release.</p>
           </div>
        </div>
      </div>

      {/* Donor Modal */}
      {showDonorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
           <div className="glass-panel w-full max-w-lg p-10 shadow-2xl relative border-red-500/10">
              <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-tight flex items-center space-x-3">
                 <Heart className="w-6 h-6 text-red-600" />
                 <span>Blood Donor Registry</span>
              </h2>
              <p className="text-gray-500 text-xs mb-8">Onboard new donors and capture screening history.</p>
              
              <form onSubmit={handleDonorRegistration} className="space-y-6">
                 <div className="space-y-4">
                    <div>
                       <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Donor Full Name</label>
                       <input 
                         required
                         type="text" 
                         className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-red-500/50 uppercase font-black"
                         placeholder="Enter Name"
                         onChange={(e) => setDonorForm({...donorForm, name: e.target.value})}
                       />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div>
                          <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Blood Group</label>
                          <select 
                            className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none text-sm font-black uppercase"
                            onChange={(e) => setDonorForm({...donorForm, bloodGroup: e.target.value})}
                          >
                             {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                          </select>
                       </div>
                       <div>
                          <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Last Donation Date</label>
                          <input 
                            type="date" 
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none text-xs"
                            onChange={(e) => setDonorForm({...donorForm, lastDonation: e.target.value})}
                          />
                       </div>
                    </div>
                 </div>

                 <div className="flex space-x-4 pt-4">
                    <button type="button" onClick={() => setShowDonorModal(false)} className="flex-1 py-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] hover:text-white transition-all">Discard</button>
                    <button type="submit" className="flex-2 bg-red-600 text-white py-4 rounded-xl font-black uppercase tracking-[0.3em] text-[10px] hover:bg-red-700 transition-all shadow-xl shadow-red-600/20">
                        Confirm Registration
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </Layout>
  );
};

export default BloodBank;
