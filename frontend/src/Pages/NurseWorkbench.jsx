import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB, saveDB, getDB } from '../utils/db';
import { Activity, Thermometer, Droplet, Pill, History, CheckCircle, Clock, AlertTriangle, User } from 'lucide-react';
import Swal from 'sweetalert2';

const NurseWorkbench = () => {
  const [wardPatients, setWardPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  
  const [vitals, setVitals] = useState({
    temp: '',
    pulse: '',
    bp: '',
    spO2: '',
    respRate: ''
  });

  useEffect(() => {
    // Nurse sees all admitted patients
    setWardPatients(getTable('admissions'));
  }, []);

  const handleRecordVitals = (e) => {
    e.preventDefault();
    const db = getDB();
    const entry = {
      uhid: selectedPatient.uhid,
      recordedBy: 'Nurse Emily White',
      vitals,
      timestamp: new Date().toLocaleString()
    };
    
    if (!db.vitals_log) db.vitals_log = [];
    db.vitals_log.push(entry);
    saveDB(db);

    Swal.fire({
      title: 'Vitals Recorded',
      text: `Clinical parameters for ${selectedPatient.patientName} saved.`,
      icon: 'success',
      background: '#141414',
      color: '#fff',
      confirmButtonColor: '#D4AF37'
    });
    
    setVitals({ temp: '', pulse: '', bp: '', spO2: '', respRate: '' });
  };

  return (
    <Layout activeId="nurse-workbench">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Nurse Workbench</h1>
          <p className="text-gray-500 text-sm mt-1">Continuous patient monitoring and medication administration. (Ward View)</p>
        </div>
        <div className="flex items-center space-x-3 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-400 text-xs font-bold uppercase tracking-widest">
          Nurse Emily White (General Ward - Phase A)
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-250px)]">
        {/* Ward Bed Board */}
        <div className="lg:col-span-4 glass-panel overflow-hidden flex flex-col">
          <div className="p-6 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Occupied Beds</h3>
            <span className="text-[10px] text-gray-600 font-black">{wardPatients.length} Active</span>
          </div>
          <div className="flex-1 overflow-y-auto grid grid-cols-2 gap-px bg-white/5 custom-scrollbar">
            {wardPatients.map((p) => (
              <button 
                key={p.id}
                onClick={() => setSelectedPatient(p)}
                className={`p-6 text-left transition-all hover:bg-white/5 bg-[#0F0F0F] relative group ${selectedPatient?.id === p.id ? 'ring-2 ring-inset ring-[#D4AF37] z-10' : ''}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-black text-white/40 uppercase tracking-tighter">Bed {p.bed}</span>
                  <div className={`w-2 h-2 rounded-full ${p.status === 'Critical' ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'bg-green-500'}`}></div>
                </div>
                <p className="text-xs font-bold text-white uppercase truncate group-hover:text-[#D4AF37] transition-colors">{p.patientName}</p>
                <p className="text-[10px] text-gray-600 font-bold mt-1">{p.uhid}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Nursing Care Console */}
        <div className="lg:col-span-8 space-y-6 overflow-y-auto custom-scrollbar pr-2">
          {selectedPatient ? (
            <div className="space-y-6">
              {/* Monitoring Banner */}
              <div className="glass-panel p-6 bg-gradient-to-r from-[#141414] to-transparent border-blue-500/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-blue-400">
                      <User className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-lg font-black text-white uppercase tracking-tight">{selectedPatient.patientName}</h2>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] mt-0.5">
                        Ward: {selectedPatient.ward} • Room {selectedPatient.room} • Bed {selectedPatient.bed}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-500 text-[9px] font-black uppercase tracking-widest border border-red-500/20 flex items-center space-x-1">
                      <AlertTriangle className="w-3 h-3" /> <span>NPO Order</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Vitals Recording */}
                <div className="glass-panel p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center space-x-2">
                      < Thermometer className="w-4 h-4 text-orange-500" /> <span>Vitals Monitoring</span>
                    </h3>
                  </div>

                  <form onSubmit={handleRecordVitals} className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-1.5">Temp (°C)</label>
                      <input 
                        type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:ring-1 focus:ring-orange-500/50" 
                        value={vitals.temp} onChange={(e) => setVitals({...vitals, temp: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-1.5">SpO2 (%)</label>
                      <input 
                        type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:ring-1 focus:ring-blue-500/50" 
                        value={vitals.spO2} onChange={(e) => setVitals({...vitals, spO2: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-1.5">Pulse (/min)</label>
                      <input 
                        type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:ring-1 focus:ring-red-500/50" 
                        value={vitals.pulse} onChange={(e) => setVitals({...vitals, pulse: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-1.5">Blood Pressure</label>
                      <input 
                        type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white" 
                        placeholder="120/80"
                        value={vitals.bp} onChange={(e) => setVitals({...vitals, bp: e.target.value})}
                      />
                    </div>
                    <button type="submit" className="col-span-2 mt-2 w-full bg-blue-600 text-white py-4 rounded-xl font-black text-[11px] uppercase tracking-widest hover:bg-blue-700 transition-all active:scale-95 shadow-lg shadow-blue-600/20">
                      Submit Vitals Chart
                    </button>
                  </form>
                </div>

                {/* Nursing Task List (eMAR & Samples) */}
                <div className="space-y-6">
                  <div className="glass-panel p-6">
                    <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6 flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-[#D4AF37]" /> <span>Pending Care Tasks</span>
                    </h3>
                    
                    <div className="space-y-4">
                      {[
                        { icon: Pill, text: 'Administer IVF Normal Saline', time: '14:00', type: 'Medication' },
                        { icon: Pill, text: 'Tab. Paracetamol 500mg', time: '14:30', type: 'Medication' },
                        { icon: Droplet, text: 'Collect AM Blood Sample', time: 'ASAP', type: 'Laboratory' },
                      ].map((task, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 group hover:border-white/20 transition-all">
                          <div className="flex items-center space-x-4 text-xs">
                            <task.icon className={`w-5 h-5 ${task.type === 'Medication' ? 'text-purple-400' : 'text-blue-400'}`} />
                            <div>
                                <p className="font-bold text-gray-200">{task.text}</p>
                                <p className="text-[10px] text-gray-600 font-black flex items-center space-x-1">
                                    <Clock className="w-3 h-3" /> <span>Sch: {task.time}</span>
                                </p>
                            </div>
                          </div>
                          <button className="w-8 h-8 rounded-lg bg-green-500/10 text-green-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/5">
                        <button className="w-full py-3 rounded-xl border border-white/10 text-[10px] font-black text-gray-500 hover:text-white hover:bg-white/5 transition-all tracking-[0.2em] uppercase">
                            View Nursing History
                        </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-panel h-full flex flex-col items-center justify-center opacity-30 text-center">
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                <Thermometer className="w-10 h-10" />
              </div>
              <h2 className="text-xl font-bold uppercase tracking-widest text-white">Nursing Station</h2>
              <p className="text-xs text-gray-500 mt-2">Select a bed from the ward board to monitor vitals or admin medications.</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default NurseWorkbench;
