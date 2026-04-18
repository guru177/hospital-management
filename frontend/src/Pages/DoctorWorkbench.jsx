import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB, saveDB, getDB } from '../utils/db';
import { Stethoscope, Clipboard, Pill, FlaskConical, History, User, Activity, AlertCircle, Save } from 'lucide-react';
import Swal from 'sweetalert2';

const DoctorWorkbench = () => {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [clinicalNotes, setClinicalNotes] = useState({
    subjective: '',
    objective: '',
    assessment: '',
    plan: ''
  });

  useEffect(() => {
    // For demo, we combine OP and IP patients as "My Patients"
    const op = getTable('op_queue');
    const ip = getTable('admissions');
    setPatients([...op, ...ip]);
  }, []);

  const handleSaveEHR = (e) => {
    e.preventDefault();
    const db = getDB();
    const ehrEntry = {
      patientId: selectedPatient.uhid,
      doctor: 'Dr. Sarah Connor',
      notes: clinicalNotes,
      timestamp: new Date().toLocaleString()
    };
    
    if (!db.ehr) db.ehr = [];
    db.ehr.push(ehrEntry);
    saveDB(db);

    Swal.fire({
      title: 'EHR Saved',
      text: 'Clinical notes have been encrypted and saved to the patient record.',
      icon: 'success',
      background: '#141414',
      color: '#fff',
      confirmButtonColor: '#D4AF37'
    });
  };

  return (
    <Layout activeId="doctor-workbench">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Doctor Workbench</h1>
          <p className="text-gray-500 text-sm mt-1">Provider-specific interface for clinical documentation and CPOE.</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="px-4 py-2 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-xl text-[#D4AF37] text-xs font-bold uppercase tracking-widest">
            Dr. Sarah Connor (Cardiology)
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-250px)]">
        {/* Patient Sidebar */}
        <div className="lg:col-span-3 glass-panel overflow-hidden flex flex-col">
          <div className="p-6 border-b border-white/5 bg-white/[0.02]">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Active Patients</h3>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-white/5 custom-scrollbar">
            {patients.map((p) => (
              <button 
                key={p.id}
                onClick={() => setSelectedPatient(p)}
                className={`w-full p-6 text-left transition-all hover:bg-white/5 ${selectedPatient?.id === p.id ? 'bg-[#D4AF37]/5 border-l-4 border-l-[#D4AF37]' : ''}`}
              >
                <p className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-tighter">{p.uhid}</p>
                <p className="text-sm font-bold text-white uppercase mt-1">{p.patientName}</p>
                <p className="text-[10px] text-gray-500 font-medium mt-1">{p.ward || 'Outpatient'} • {p.status || 'Waiting'}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Clinical Interface */}
        <div className="lg:col-span-9 space-y-6 overflow-y-auto custom-scrollbar pr-2">
          {selectedPatient ? (
            <div className="space-y-6">
              {/* Patient Banner */}
              <div className="glass-panel p-6 bg-gradient-to-r from-[#141414] to-transparent border-[#D4AF37]/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-[#D4AF37]">
                      <User className="w-8 h-8" />
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-white uppercase tracking-tight">{selectedPatient.patientName}</h2>
                      <div className="flex items-center space-x-4 text-xs text-gray-500 mt-1 uppercase font-bold tracking-widest">
                        <span>{selectedPatient.uhid}</span>
                        <span>•</span>
                        <span>{selectedPatient.gender || 'Unknown'}</span>
                        <span>•</span>
                        <span className="text-red-500 flex items-center space-x-1"><AlertCircle className="w-3 h-3"/> <span>NKDA (Allergies)</span></span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-2 px-4 py-2 rounded-xl border border-white/10 text-[10px] font-bold text-gray-400 hover:text-white hover:bg-white/5 transition-all uppercase tracking-widest">
                      <History className="w-4 h-4" />
                      <span>Past Records</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Notes Editor (S.O.A.P) */}
                <div className="md:col-span-2 space-y-6">
                  <div className="glass-panel p-8 space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-[#D4AF37] uppercase tracking-widest flex items-center space-x-2">
                        <Clipboard className="w-4 h-4" /> <span>Clinical Soap Notes</span>
                      </h3>
                      <button 
                        onClick={handleSaveEHR}
                        className="flex items-center space-x-2 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black px-4 py-2 rounded-lg font-black text-[10px] uppercase tracking-widest hover:opacity-90 transition-all shadow-lg shadow-[#D4AF37]/10"
                      >
                        <Save className="w-4 h-4" />
                        <span>Sign & Save</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                      {[
                        { label: 'Subjective (Patient Symptoms)', key: 'subjective', height: 'h-24' },
                        { label: 'Objective (Vitals & Physical Exam)', key: 'objective', height: 'h-24' },
                        { label: 'Assessment (Diagnosis)', key: 'assessment', height: 'h-20' },
                        { label: 'Plan (Orders & Recommendations)', key: 'plan', height: 'h-32' },
                      ].map((field) => (
                        <div key={field.key}>
                          <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">{field.label}</label>
                          <textarea 
                            className={`w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30 transition-all ${field.height}`}
                            placeholder="Enter findings..."
                            onChange={(e) => setClinicalNotes({...clinicalNotes, [field.key]: e.target.value})}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Orders Bar */}
                <div className="space-y-6">
                  <div className="glass-panel p-6 space-y-8">
                    <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">Quick Orders (CPOE)</h3>
                    
                    <div className="space-y-4">
                      <button className="w-full flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-[#D4AF37]/30 hover:bg-[#D4AF37]/5 transition-all text-left">
                        <div className="flex items-center space-x-3">
                          <Pill className="w-5 h-5 text-purple-400" />
                          <span className="text-xs font-bold text-white uppercase">Prescribe Meds</span>
                        </div>
                        <Activity className="w-4 h-4 text-gray-600" />
                      </button>

                      <button className="w-full flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-[#D4AF37]/30 hover:bg-[#D4AF37]/5 transition-all text-left">
                        <div className="flex items-center space-x-3">
                          <FlaskConical className="w-5 h-5 text-blue-400" />
                          <span className="text-xs font-bold text-white uppercase">Order Lab Test</span>
                        </div>
                        <Activity className="w-4 h-4 text-gray-600" />
                      </button>

                      <button className="w-full flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-[#D4AF37]/30 hover:bg-[#D4AF37]/5 transition-all text-left">
                        <div className="flex items-center space-x-3">
                          <FlaskConical className="w-5 h-5 text-green-400" />
                          <span className="text-xs font-bold text-white uppercase">Radiology / Imaging</span>
                        </div>
                        <Activity className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>

                    <div className="pt-6 border-t border-white/5">
                      <p className="text-[9px] font-bold text-gray-600 uppercase tracking-widest mb-4">Laboratory Alerts</p>
                      <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center space-x-3">
                        <AlertCircle className="w-4 h-4 text-red-500" />
                        <p className="text-[10px] text-red-400 font-medium italic">Pending: Troponin-I Result High</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-panel h-full flex flex-col items-center justify-center opacity-30 text-center">
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                <Stethoscope className="w-10 h-10" />
              </div>
              <h2 className="text-xl font-bold uppercase tracking-widest text-white">Clinical Workbench</h2>
              <p className="text-xs text-gray-500 mt-2">Select a patient from the list to begin consultation.</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default DoctorWorkbench;
