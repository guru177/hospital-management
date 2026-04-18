import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB, saveDB, getDB } from '../utils/db';
import { Play, CheckCircle, Clock, Search, User, Clipboard, Pill, History, Users } from 'lucide-react';
import Swal from 'sweetalert2';

const OPManagement = () => {
  const [queue, setQueue] = useState([]);
  const [showConsultant, setShowConsultant] = useState(false);
  const [activePatient, setActivePatient] = useState(null);
  
  const [consultationData, setConsultationData] = useState({
    diagnosis: '',
    prescription: '',
    notes: '',
  });

  useEffect(() => {
    // Sync queue from appointments if it's the first time
    const db = getDB();
    if (!db.op_queue) {
      const appointments = getTable('appointments');
      const today = new Date().toISOString().split('T')[0];
      const todayAppts = appointments.filter(a => a.date === today);
      db.op_queue = todayAppts.map(a => ({ ...a, status: 'Waiting' }));
      saveDB(db);
    }
    setQueue(db.op_queue || []);
  }, []);

  const handleStartConsultation = (patient) => {
    setActivePatient(patient);
    setShowConsultant(true);
  };

  const handleCompleteConsultation = (e) => {
    e.preventDefault();
    const db = getDB();
    const patientIndex = db.op_queue.findIndex(q => q.id === activePatient.id);
    
    if (patientIndex !== -1) {
      db.op_queue[patientIndex].status = 'Completed';
      db.op_queue[patientIndex].consultation = consultationData;
      saveDB(db);
      setQueue([...db.op_queue]);
    }

    setShowConsultant(false);
    setActivePatient(null);
    setConsultationData({ diagnosis: '', prescription: '', notes: '' });

    Swal.fire({
      title: 'Consultation Completed',
      text: 'Prescription generated and saved to electronic records.',
      icon: 'success',
      background: '#141414',
      color: '#fff',
      confirmButtonColor: '#D4AF37'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Waiting': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      case 'In Progress': return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
      case 'Completed': return 'text-green-500 bg-green-500/10 border-green-500/20';
      default: return 'text-gray-500 bg-gray-500/10 border-gray-500/20';
    }
  };

  return (
    <Layout activeId="op">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">OP Management</h1>
          <p className="text-gray-500 text-sm mt-1">Handle outpatient consultations and queue tracking.</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-sm font-bold text-[#D4AF37]">
            <Clock className="w-4 h-4" />
            <span>Avg. Wait Time: 12m</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Queue List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white uppercase tracking-widest flex items-center space-x-2">
              <Users className="w-5 h-5 text-[#D4AF37]" />
              <span>Patient Queue</span>
            </h2>
            <span className="text-xs text-gray-500">{queue.length} Total Patients Today</span>
          </div>

          <div className="space-y-4">
            {queue.map((p) => (
              <div key={p.id} className="glass-panel p-6 flex items-center justify-between group border-l-4 border-l-transparent hover:border-l-[#D4AF37] transition-all">
                <div className="flex items-center space-x-6">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-gray-500 font-bold">
                    {p.token}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-tight">{p.patientName}</h3>
                    <p className="text-[10px] text-gray-500 mt-0.5">Checked-in At: {p.time}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-6">
                  <div className={`px-4 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-widest ${getStatusColor(p.status)}`}>
                    {p.status}
                  </div>
                  {p.status === 'Waiting' && (
                    <button 
                      onClick={() => handleStartConsultation(p)}
                      className="p-2.5 rounded-xl bg-[#D4AF37] text-black hover:scale-105 active:scale-95 transition-all"
                    >
                      <Play className="w-4 h-4" />
                    </button>
                  )}
                  {p.status === 'Completed' && (
                    <button className="p-2.5 rounded-xl bg-white/5 text-gray-500 hover:text-white transition-all">
                      <History className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Status Dashboard */}
        <div className="space-y-6">
          <div className="glass-panel p-8">
            <h3 className="text-sm font-bold text-[#D4AF37] uppercase tracking-[0.2em] mb-6">Doctor Dashboard</h3>
            <div className="space-y-6">
              {[
                { label: 'Pending Consults', value: queue.filter(q => q.status === 'Waiting').length, color: 'text-yellow-500' },
                { label: 'Completed Today', value: queue.filter(q => q.status === 'Completed').length, color: 'text-green-500' },
              ].map((stat, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">{stat.label}</span>
                  <span className={`text-2xl font-black ${stat.color}`}>{stat.value}</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-3 rounded-xl border border-white/10 text-xs font-bold text-gray-400 hover:text-white hover:bg-white/5 transition-all uppercase tracking-widest">
              Shift Summary
            </button>
          </div>
        </div>
      </div>

      {/* Consultation Modal */}
      {showConsultant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="glass-panel w-full max-w-4xl p-10 shadow-2xl relative max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">Active Consultation</h2>
                <div className="flex items-center space-x-3 mt-4">
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37]">
                    <User className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white uppercase tracking-widest">{activePatient?.patientName}</p>
                    <p className="text-[10px] text-gray-500">Token: {activePatient?.token} • Dr. {activePatient?.doctorName}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 flex items-center space-x-2">
                    <Clipboard className="w-3 h-3" /> <span>Diagnosis Summary</span>
                  </label>
                  <textarea 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white h-32 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                    placeholder="Enter diagnosis details..."
                    value={consultationData.diagnosis}
                    onChange={(e) => setConsultationData({...consultationData, diagnosis: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 flex items-center space-x-2">
                  <Pill className="w-3 h-3" /> <span>Prescription & Medication</span>
                </label>
                <textarea 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white h-64 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                  placeholder="Format: [Medicine Name] - [Dosage] - [Duration]"
                  value={consultationData.prescription}
                  onChange={(e) => setConsultationData({...consultationData, prescription: e.target.value})}
                />
              </div>

              <div className="flex space-x-4">
                <button 
                  onClick={() => setShowConsultant(false)}
                  className="flex-1 px-6 py-4 rounded-xl font-bold text-gray-400 hover:bg-white/5 transition-all text-xs uppercase tracking-widest"
                >
                  Postpone
                </button>
                <button 
                  onClick={handleCompleteConsultation}
                  className="flex-3 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black px-6 py-4 rounded-xl font-black uppercase tracking-[0.2em] text-xs hover:opacity-90 transition-all flex items-center justify-center space-x-2"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Complete Consultation</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default OPManagement;
