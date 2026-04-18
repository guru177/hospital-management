import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB, saveDB, getDB } from '../utils/db';
import { ShieldAlert, Siren, Zap, Thermometer, UserPlus, MoreVertical, AlertCircle, Printer } from 'lucide-react';
import Swal from 'sweetalert2';
import ClinicalSummaryPrint from './Patients/components/ClinicalSummaryPrint';

const triageLevels = [
  { level: 1, name: 'Resuscitation', color: 'bg-red-600', text: 'Immediate', desc: 'Life-threatening' },
  { level: 2, name: 'Emergency', color: 'bg-orange-500', text: '15 mins', desc: 'Severe distress' },
  { level: 3, name: 'Urgent', color: 'bg-yellow-500', text: '30 mins', desc: 'Moderate distress' },
  { level: 4, name: 'Less Urgent', color: 'bg-green-500', text: '60 mins', desc: 'Minor distress' },
  { level: 5, name: 'Non-Urgent', color: 'bg-blue-500', text: '120 mins', desc: 'Stable/Chronic' },
];

const Emergency = () => {
  const [emergencies, setEmergencies] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [printPatient, setPrintPatient] = useState(null);
  
  const [formData, setFormData] = useState({
    patientName: '',
    chiefComplaint: '',
    triageLevel: 3,
    vitals: { temp: '', bp: '', heartRate: '' }
  });

  useEffect(() => {
    setEmergencies(getTable('emergencies') || []);
  }, []);

  const handleQuickRegister = (e) => {
    e.preventDefault();
    const triage = triageLevels.find(t => t.level === parseInt(formData.triageLevel));
    const newEmergency = {
      ...formData,
      triageName: triage.name,
      triageColor: triage.color,
      waitTime: triage.text,
      status: 'Initial Triage',
      timeAcquired: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    addToDB('emergencies', newEmergency);
    setEmergencies(getTable('emergencies'));
    setShowModal(false);
    
    Swal.fire({
      title: 'Triage Assigned!',
      text: `Level ${formData.triageLevel}: ${triage.name} - ${triage.text} wait time.`,
      icon: 'warning',
      background: '#141414',
      color: '#fff',
      confirmButtonColor: triage.level === 1 ? '#dc2626' : '#D4AF37'
    });
  };

  const sortedEmergencies = [...emergencies].sort((a, b) => a.triageLevel - b.triageLevel);

  return (
    <Layout activeId="emergency">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-red-500/10 rounded-2xl border border-red-500/20">
            <Siren className="w-8 h-8 text-red-500 animate-pulse" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white tracking-tight">Emergency Management</h1>
            <p className="text-gray-500 text-sm mt-1">Priority handling and quick triage for critical care.</p>
          </div>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center space-x-2 bg-red-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-red-700 transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)]"
        >
          <Zap className="w-4 h-4" />
          <span>Quick Triage Entry</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Triage Scale Info */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-2 mb-4">Triage Protocol (ATS)</h3>
          {triageLevels.map((t) => (
            <div key={t.level} className="glass-panel p-4 border-l-4 overflow-hidden relative" style={{ borderLeftColor: t.level === 1 ? '#dc2626' : t.level === 2 ? '#f97316' : t.level === 3 ? '#eab308' : t.level === 4 ? '#22c55e' : '#3b82f6' }}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-black text-white uppercase tracking-tighter">Level {t.level}</span>
                <span className="text-[10px] text-gray-500 font-bold uppercase">{t.text}</span>
              </div>
              <p className="text-xs font-bold text-gray-200">{t.name}</p>
              <p className="text-[9px] text-gray-600 mt-1 uppercase leading-tight font-medium">{t.desc}</p>
            </div>
          ))}
        </div>

        {/* Emergency Queue */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-sm font-bold text-white uppercase tracking-widest flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-red-500" />
              <span>Active Emergency Queue</span>
            </h2>
          </div>

          <div className="space-y-4">
            {sortedEmergencies.length === 0 ? (
              <div className="glass-panel p-20 flex flex-col items-center justify-center opacity-30 text-center">
                <ShieldAlert className="w-12 h-12 mb-4" />
                <p className="italic font-medium">No active emergency cases.</p>
              </div>
            ) : (
              sortedEmergencies.map((e) => (
                <div key={e.id} className="glass-panel p-6 flex items-center justify-between border-l-8" style={{ borderLeftColor: e.triageLevel === 1 ? '#dc2626' : e.triageLevel === 2 ? '#f97316' : e.triageLevel === 3 ? '#eab308' : e.triageLevel === 4 ? '#22c55e' : '#3b82f6' }}>
                  <div className="flex items-center space-x-8">
                    <div className="text-center w-16">
                      <p className="text-[10px] font-bold text-gray-500 uppercase">Wait</p>
                      <p className="text-lg font-black text-white leading-none mt-1">{e.waitTime}</p>
                    </div>
                    <div className="h-10 w-px bg-white/5"></div>
                    <div>
                      <div className="flex items-center space-x-3 mb-1">
                        <span className={`px-2 py-0.5 rounded text-[8px] font-black text-white uppercase ${triageLevels[e.triageLevel-1].color}`}>Level {e.triageLevel}</span>
                        <h3 className="text-lg font-black text-white uppercase tracking-tight">{e.patientName || 'UNKNOWN'}</h3>
                      </div>
                      <p className="text-xs text-red-500 font-bold uppercase tracking-wider italic flex items-center space-x-1">
                        <Thermometer className="w-3 h-3" />
                        <span>Comp: {e.chiefComplaint}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6">
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Entry At</p>
                      <p className="text-sm font-bold text-white">{e.timeAcquired}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => {
                          setPrintPatient({
                            name: e.patientName,
                            uhid: e.uhid || `EMG-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
                            age: e.age || '?',
                            sex: e.sex || '?',
                            bloodGroup: e.vitals?.bloodGroup || '--',
                            emergencyName: 'EMERGENCY TRIAGE',
                            emergencyPhone: 'N/A',
                            allergies: e.chiefComplaint,
                            mobile: e.mobile || 'COLLECTING...',
                            address: 'EMERGENCY ADMISSION',
                            picture: null
                          });
                          setTimeout(() => window.print(), 100);
                        }}
                        className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-lg shadow-red-500/5 group"
                        title="Print Clinical Summary"
                      >
                        <Printer className="w-5 h-5 group-active:scale-90 transition-transform" />
                      </button>
                      <button className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-500 hover:text-white transition-all">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick Triage Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl">
          <div className="glass-panel w-full max-w-xl p-10 shadow-2xl relative border-red-500/20 shadow-red-500/10">
            <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-tight flex items-center space-x-2">
              <Zap className="w-6 h-6 text-red-600" />
              <span>Immediate Triage Entry</span>
            </h2>
            <p className="text-gray-500 text-xs mb-8 font-medium">Capture minimal vitals and assign priority level instantly.</p>
            
            <form onSubmit={handleQuickRegister} className="space-y-6">
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">Triage Priority Level</label>
                  <div className="grid grid-cols-5 gap-3">
                    {triageLevels.map((t) => (
                      <button 
                        key={t.level}
                        type="button"
                        onClick={() => setFormData({...formData, triageLevel: t.level})}
                        className={`h-12 rounded-xl border flex flex-col items-center justify-center transition-all ${formData.triageLevel === t.level ? `${t.color} border-white shadow-lg scale-110 z-10 font-black` : 'bg-white/5 border-white/5 text-gray-500 hover:bg-white/10'}`}
                      >
                        <span className="text-[10px] uppercase font-black">{t.level}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Patient Recognition / Name</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-red-500/50 uppercase font-bold tracking-tight"
                      placeholder="Enter patient name (or 'UNKNOWN MALE')"
                      onChange={(e) => setFormData({...formData, patientName: e.target.value})}
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 text-red-500">Chief Complaint (Immediate Hazard)</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-red-500/5 border border-red-500/20 rounded-xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-red-500/50 font-bold"
                      placeholder="e.g. Severe Chest Pain, Trauma, Bleeding"
                      onChange={(e) => setFormData({...formData, chiefComplaint: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 border-t border-white/5 pt-6">
                    <input 
                      type="text" 
                      placeholder="Temp (°C)"
                      className="bg-[#111] border border-white/10 rounded-xl px-3 py-3 text-xs text-white focus:ring-1 focus:ring-red-500/50"
                      onChange={(e) => setFormData({...formData, vitals: {...formData.vitals, temp: e.target.value}})}
                    />
                    <input 
                      type="text" 
                      placeholder="Blood Pressure"
                      className="bg-[#111] border border-white/10 rounded-xl px-3 py-3 text-xs text-white focus:ring-1 focus:ring-red-500/50"
                      onChange={(e) => setFormData({...formData, vitals: {...formData.vitals, bp: e.target.value}})}
                    />
                    <input 
                      type="text" 
                      placeholder="Heart Rate"
                      className="bg-[#111] border border-white/10 rounded-xl px-3 py-3 text-xs text-white focus:ring-1 focus:ring-red-500/50"
                      onChange={(e) => setFormData({...formData, vitals: {...formData.vitals, heartRate: e.target.value}})}
                    />
                </div>
              </div>

              <div className="flex space-x-4 pt-6">
                <button 
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-6 py-4 rounded-xl font-bold text-gray-500 hover:text-white transition-all text-xs uppercase tracking-widest"
                >
                  Discard
                </button>
                <button 
                  type="submit"
                  className="flex-2 bg-red-600 text-white px-8 py-4 rounded-xl font-black uppercase tracking-[0.2em] text-xs hover:bg-red-700 shadow-xl shadow-red-600/20 transition-all active:scale-95"
                >
                   Assign Triage Level
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PRINT-ONLY COMPONENT */}
      {printPatient && <ClinicalSummaryPrint patient={printPatient} />}
    </Layout>
  );
};

export default Emergency;
