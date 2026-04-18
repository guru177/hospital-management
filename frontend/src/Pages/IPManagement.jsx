import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB, saveDB, getDB } from '../utils/db';
import { Bed, UserPlus, LogOut, Activity, AlertTriangle, Monitor, HeartPulse } from 'lucide-react';
import Swal from 'sweetalert2';

const IPManagement = () => {
  const [admissions, setAdmissions] = useState([]);
  const [patients, setPatients] = useState([]);
  const [showModal, setShowModal] = useState(false);
  
  const [formData, setFormData] = useState({
    patientId: '',
    ward: 'General Ward',
    room: '',
    bed: '',
    reason: '',
  });

  useEffect(() => {
    setAdmissions(getTable('admissions'));
    setPatients(getTable('patients'));
  }, []);

  const handleAdmit = (e) => {
    e.preventDefault();
    const patient = patients.find(p => p.id === parseInt(formData.patientId));
    const newAdmission = {
      ...formData,
      patientName: patient ? patient.name : 'Unknown',
      uhid: patient ? patient.uhid : 'N/A',
      admissionDate: new Date().toISOString().split('T')[0],
      status: 'Stable',
    };
    
    addToDB('admissions', newAdmission);
    setAdmissions(getTable('admissions'));
    setShowModal(false);
    
    Swal.fire({
      title: 'Admission Successful!',
      text: `${newAdmission.patientName} has been admitted to ${formData.ward}.`,
      icon: 'success',
      background: '#141414',
      color: '#fff',
      confirmButtonColor: '#D4AF37'
    });
  };

  const getHealthStatusColor = (status) => {
    switch (status) {
      case 'Critical': return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'Stable': return 'text-green-500 bg-green-500/10 border-green-500/20';
      case 'Observation': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      default: return 'text-gray-500 border-white/10';
    }
  };

  return (
    <Layout activeId="ip">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">IP Management</h1>
          <p className="text-gray-500 text-sm mt-1">Manage admitted patients and bed allocations tracking.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center space-x-2 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black px-6 py-3 rounded-xl font-bold hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all active:scale-95 text-xs uppercase tracking-widest"
        >
          <UserPlus className="w-5 h-5" />
          <span>New Admission</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {[
          { label: 'Total Occupancy', value: admissions.length, icon: Bed, sub: '85% Capacity' },
          { label: 'Critical Care', value: admissions.filter(a => a.status === 'Critical').length, icon: AlertTriangle, sub: 'High Priority' },
          { label: 'Pending Discharges', value: '4', icon: LogOut, sub: 'Scheduled for Today' },
        ].map((stat, idx) => (
          <div key={idx} className="glass-panel p-6 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{stat.label}</p>
              <p className="text-2xl font-black text-white mt-1">{stat.value}</p>
              <p className="text-[10px] text-gray-600 mt-1 uppercase font-bold">{stat.sub}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-[#D4AF37]">
              <stat.icon className="w-6 h-6" />
            </div>
          </div>
        ))}
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
          <h2 className="text-sm font-bold text-white uppercase tracking-widest">Currently Admitted</h2>
          <div className="flex space-x-2">
            {['All', 'ICU', 'General', 'Private'].map(f => (
              <button key={f} className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${f === 'All' ? 'bg-[#D4AF37] text-black' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}>
                {f}
              </button>
            ))}
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 border-b border-white/10">
                <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Patient Details</th>
                <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Allocation</th>
                <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Admission Date</th>
                <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Vitals Status</th>
                <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {admissions.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-8 py-20 text-center text-gray-500 italic">
                    No active admissions found.
                  </td>
                </tr>
              ) : (
                admissions.map((a) => (
                  <tr key={a.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gray-700 to-gray-900 flex items-center justify-center text-xs font-bold text-[#D4AF37]">
                          {a.patientName.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white uppercase tracking-tight">{a.patientName}</p>
                          <p className="text-[10px] text-gray-500 font-medium tracking-widest">{a.uhid}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-gray-300 uppercase">{a.ward}</p>
                        <p className="text-[10px] text-gray-600 font-bold uppercase tracking-wider">Room: {a.room} • Bed: {a.bed}</p>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <p className="text-sm text-gray-400 font-medium">{a.admissionDate}</p>
                    </td>
                    <td className="px-8 py-6">
                      <div className={`flex items-center space-x-2 px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-widest w-fit ${getHealthStatusColor(a.status)}`}>
                        <HeartPulse className="w-3.5 h-3.5" />
                        <span>{a.status}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-3">
                        <button className="p-2 rounded-lg bg-white/5 text-gray-500 hover:text-white transition-all">
                          <Monitor className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded-lg bg-white/5 text-gray-500 hover:text-red-500 transition-all border border-transparent hover:border-red-500/20">
                          <LogOut className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Admission Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="glass-panel w-full max-w-xl p-10 shadow-2xl relative">
            <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">Inpatient Admission</h2>
            <p className="text-gray-500 text-xs mb-8">Select patient and allocate bed from active occupancy wards.</p>
            
            <form onSubmit={handleAdmit} className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Select Registered Patient</label>
                  <select 
                    required
                    className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                    onChange={(e) => setFormData({...formData, patientId: e.target.value})}
                  >
                    <option value="">Choose Patient</option>
                    {patients.map(p => <option key={p.id} value={p.id}>{p.name} ({p.uhid})</option>)}
                  </select>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Ward Type</label>
                    <select 
                      className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                      onChange={(e) => setFormData({...formData, ward: e.target.value})}
                    >
                      <option>General Ward</option>
                      <option>ICU (Critical Care)</option>
                      <option>NICU</option>
                      <option>Private Suite</option>
                      <option>Observation Ward</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Room & Bed No.</label>
                    <div className="flex space-x-2">
                      <input 
                        required
                        type="text" 
                        placeholder="R-101"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                        onChange={(e) => setFormData({...formData, room: e.target.value})}
                      />
                      <input 
                        required
                        type="text" 
                        placeholder="B-04"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                        onChange={(e) => setFormData({...formData, bed: e.target.value})}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Reason for Admission</label>
                  <textarea 
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white h-24 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                    placeholder="Briefly state clinical diagnosis for admission..."
                    onChange={(e) => setFormData({...formData, reason: e.target.value})}
                  />
                </div>
              </div>

              <div className="flex space-x-4 pt-4">
                <button 
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-6 py-4 rounded-xl font-bold text-gray-400 hover:bg-white/5 transition-all text-[11px] uppercase tracking-[0.2em]"
                >
                  Discard
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black px-6 py-4 rounded-xl font-black uppercase tracking-[0.2em] text-[11px] hover:opacity-90 transition-all font-black uppercase tracking-widest shadow-lg shadow-[#D4AF37]/10"
                >
                  Confirm Admission
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default IPManagement;
