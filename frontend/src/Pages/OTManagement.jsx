import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB, saveDB, getDB } from '../utils/db';
import { Activity, Scissors, Calendar, User, Clock, CheckCircle2, AlertTriangle, Monitor, HeartPulse, UserCheck, Play } from 'lucide-react';
import Swal from 'sweetalert2';

const OTManagement = () => {
  const [otList, setOtList] = useState([]);
  const [selectedCase, setSelectedCase] = useState(null);
  const [showPreOp, setShowPreOp] = useState(false);

  useEffect(() => {
    const db = getDB();
    if (!db.ot_schedule) {
      db.ot_schedule = [
        { id: 1, patient: 'Alexander Pierce', procedure: 'Laparoscopic Appendectomy', surgeon: 'Dr. Mike Ross', anesthetist: 'Dr. Harvey Specter', status: 'Pre-Op', ot: 'OT-01', time: '08:00 AM' },
        { id: 2, patient: 'Sarah Jenkins', procedure: 'Total Knee Replacement', surgeon: 'Dr. Jane Smith', anesthetist: 'Dr. Harvey Specter', status: 'Ongoing', ot: 'OT-04', time: '10:30 AM' },
        { id: 3, patient: 'John Mcclane', procedure: 'Coronary Artery Bypass', surgeon: 'Dr. Robert Ford', anesthetist: 'Dr. Linda Bernard', status: 'Scheduled', ot: 'OT-02', time: '01:00 PM' },
      ];
      saveDB(db);
    }
    setOtList(db.ot_schedule);
  }, []);

  const handleUpdateStatus = (id, newStatus) => {
    const db = getDB();
    const idx = db.ot_schedule.findIndex(o => o.id === id);
    if (idx !== -1) {
      db.ot_schedule[idx].status = newStatus;
      saveDB(db);
      setOtList([...db.ot_schedule]);
    }
    
    if (newStatus === 'Ongoing') {
      Swal.fire({
        title: 'Procedure Started',
        text: 'Surgical time logged. Anesthesia monitoring active.',
        icon: 'warning',
        background: '#141414',
        color: '#fff',
        confirmButtonColor: '#D4AF37'
      });
    }
  };

  return (
    <Layout activeId="ot">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Theater (OT) Management</h1>
          <p className="text-gray-500 text-sm mt-1">Surgical scheduling, intra-operative monitoring, and recovery tracking.</p>
        </div>
        <div className="flex space-x-3">
          <div className="px-6 py-3 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-2xl flex items-center space-x-3">
             <div className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse"></div>
             <span className="text-[10px] font-black text-[#D4AF37] uppercase tracking-widest">3 Procedures Live</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* OT Worklist */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center space-x-2">
               <Calendar className="w-4 h-4 text-[#D4AF37]" />
               <span>Today's Surgical List</span>
            </h3>
            <span className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">{new Date().toDateString()}</span>
          </div>

          <div className="space-y-4">
            {otList.map((s) => (
              <div key={s.id} className="glass-panel p-6 flex items-center justify-between group hover:border-[#D4AF37]/30 transition-all">
                <div className="flex items-center space-x-8">
                  <div className="text-center w-16">
                     <p className="text-[10px] font-bold text-gray-500 uppercase">Time</p>
                     <p className="text-sm font-black text-white mt-1 leading-none">{s.time}</p>
                  </div>
                  <div className="w-px h-10 bg-white/5"></div>
                  <div>
                    <div className="flex items-center space-x-3 mb-1">
                       <span className={`px-2 py-0.5 rounded text-[8px] font-black text-white uppercase ${s.status === 'Ongoing' ? 'bg-red-500' : s.status === 'Pre-Op' ? 'bg-blue-500' : 'bg-gray-700'}`}>{s.status}</span>
                       <h3 className="text-lg font-black text-white uppercase tracking-tight">{s.procedure}</h3>
                    </div>
                    <div className="flex items-center space-x-6 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                       <span className="flex items-center space-x-1"><User className="w-3 h-3 text-[#D4AF37]"/> <span>Pat: {s.patient}</span></span>
                       <span className="flex items-center space-x-1"><Scissors className="w-3 h-3 text-gray-500"/> <span>Sur: {s.surgeon}</span></span>
                       <span className="flex items-center space-x-1 text-blue-400"><span>Room: {s.ot}</span></span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  {s.status === 'Pre-Op' && (
                    <button onClick={() => { setSelectedCase(s); setShowPreOp(true); }} className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-black text-[10px] uppercase tracking-widest shadow-lg shadow-blue-600/10 active:scale-95 transition-all">Start Checklist</button>
                  )}
                  {s.status === 'Ongoing' && (
                    <div className="flex items-center space-x-3">
                       <HeartPulse className="w-5 h-5 text-red-500 animate-pulse" />
                       <button onClick={() => handleUpdateStatus(s.id, 'Recovery')} className="px-6 py-2.5 rounded-xl border border-white/10 text-white font-black text-[10px] uppercase tracking-widest hover:bg-white/5 transition-all">Finish Procedure</button>
                    </div>
                  )}
                  {s.status === 'Scheduled' && (
                    <button onClick={() => handleUpdateStatus(s.id, 'Pre-Op')} className="p-2.5 rounded-xl bg-white/5 text-gray-400 hover:text-white transition-all"><Play className="w-4 h-4 text-[#D4AF37]"/></button>
                  )}
                  {s.status === 'Recovery' && (
                    <div className="flex items-center space-x-2 text-green-500">
                       <CheckCircle2 className="w-4 h-4" />
                       <span className="text-[10px] font-black uppercase tracking-widest">In Post-Op</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* OT Insights */}
        <div className="space-y-6">
           <div className="glass-panel p-8 space-y-8">
              <h3 className="text-xs font-black text-[#D4AF37] uppercase tracking-widest mb-6">Theater Utilization</h3>
              <div className="space-y-6">
                 {['OT-01', 'OT-02', 'OT-03', 'OT-04'].map((ot) => (
                   <div key={ot} className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{ot}</span>
                      <div className="flex items-center space-x-3">
                         <div className={`w-2 h-2 rounded-full ${ot === 'OT-03' ? 'bg-green-500' : 'bg-red-500 animate-pulse'}`}></div>
                         <span className="text-[9px] font-black uppercase tracking-tighter text-white">
                            {ot === 'OT-03' ? 'VACANT' : 'OCCUPIED'}
                         </span>
                      </div>
                   </div>
                 ))}
              </div>
              <div className="pt-6 border-t border-white/5">
                 <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mb-4">Quick Shortcuts</p>
                 <div className="space-y-3">
                    <button className="w-full flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all">
                       <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Anesthesia Log</span>
                       <Monitor className="w-3.5 h-3.5" />
                    </button>
                    <button className="w-full flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all">
                       <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Instrument Count</span>
                       <Scissors className="w-3.5 h-3.5" />
                    </button>
                 </div>
              </div>
           </div>

           <div className="p-6 bg-[#D4AF37]/5 border border-[#D4AF37]/10 rounded-3xl">
              <div className="flex items-center space-x-3 mb-2">
                 <AlertTriangle className="w-4 h-4 text-[#D4AF37]" />
                 <p className="text-[10px] font-black text-white uppercase tracking-widest">Pre-Op Alert</p>
              </div>
              <p className="text-[10px] text-gray-500 leading-relaxed italic">Verify consent form and cross-match blood tags for patient Jenkins before OT entry.</p>
           </div>
        </div>
      </div>

      {/* Pre-Op Checklist Modal */}
      {showPreOp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
           <div className="glass-panel w-full max-w-xl p-10 shadow-2xl relative border-blue-500/20 shadow-blue-500/10">
              <div className="flex items-center justify-between mb-8">
                 <h2 className="text-2xl font-black text-white uppercase tracking-tight">Surgical Safety Checklist</h2>
                 <UserCheck className="w-6 h-6 text-blue-500" />
              </div>
              
              <div className="p-6 bg-white/[0.02] rounded-2xl border border-white/5 mb-8">
                 <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Procedure Identification</p>
                 <p className="text-lg font-black text-white uppercase mt-1">{selectedCase?.procedure}</p>
                 <p className="text-xs font-bold text-[#D4AF37] uppercase mt-1 tracking-widest">Patient: {selectedCase?.patient}</p>
              </div>

              <div className="space-y-4 mb-10">
                 {[
                   'Identity, Site, Procedure Confirmed',
                   'Surgical Site Marked (if applicable)',
                   'Anesthesia Safety Check Completed',
                   'Pulse Oximeter Connected & Functioning',
                   'Consent Form Signed & Verified',
                   'Antibiotic Prophylaxis Given (Last 60m)'
                 ].map((item, idx) => (
                   <label key={idx} className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl border border-white/5 cursor-pointer hover:bg-white/10 transition-all">
                      <input type="checkbox" className="w-5 h-5 rounded border-white/10 bg-transparent text-blue-500 focus:ring-blue-500 focus:ring-offset-0 transition-all" />
                      <span className="text-[11px] font-bold text-gray-300 uppercase tracking-widest">{item}</span>
                   </label>
                 ))}
              </div>

              <div className="flex space-x-4">
                 <button onClick={() => setShowPreOp(false)} className="flex-1 py-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] hover:text-white transition-all">Discard</button>
                 <button onClick={() => { handleUpdateStatus(selectedCase.id, 'Ongoing'); setShowPreOp(false); }} className="flex-2 bg-blue-600 text-white py-4 rounded-xl font-black uppercase tracking-[0.3em] text-[10px] hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20">
                    Finalize & Start Surgery
                 </button>
              </div>
           </div>
        </div>
      )}
    </Layout>
  );
};

export default OTManagement;
