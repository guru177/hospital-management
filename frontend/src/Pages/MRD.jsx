import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB, saveDB, getDB } from '../utils/db';
import { FileText, Archive, Baby, Activity, Search, ShieldCheck, PenTool, ClipboardList, Briefcase, FileSignature } from 'lucide-react';
import Swal from 'sweetalert2';

const MRD = () => {
  const [records, setRecords] = useState([]);
  const [activeTab, setActiveTab] = useState('archives'); // 'archives', 'registration', 'coding'
  
  useEffect(() => {
    const db = getDB();
    if (!db.mrd_records) {
      db.mrd_records = [
        { id: 1001, patient: 'Alexander Pierce', uhid: 'UHID-2023-1102', status: 'Digitized', location: 'Rack A-12', date: '2023-11-20' },
        { id: 1002, patient: 'Sarah Jenkins', uhid: 'UHID-2023-4491', status: 'Transcription Pending', location: 'In-Transit', date: '2023-11-21' },
        { id: 1003, patient: 'John Mcclane', uhid: 'UHID-2023-007', status: 'Archived', location: 'Warehouse B', date: '2023-10-15' },
      ];
      saveDB(db);
    }
    setRecords(db.mrd_records);
  }, []);

  const handleRegister = (type) => {
    Swal.fire({
      title: `New ${type} Registration`,
      html: `
        <div class="text-left space-y-4">
           <div>
            <label class="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-2">Patient UHID</label>
            <input id="uhid" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-xs outline-none" />
           </div>
           <div>
            <label class="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-2">Event Date</label>
            <input type="date" id="event_date" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-xs outline-none" />
           </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Submit to Registry',
      confirmButtonColor: '#D4AF37',
      background: '#141414',
      color: '#fff',
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({ title: 'Submitted', text: 'Central Registry updated successfully.', icon: 'success', background: '#141414', color: '#fff' });
      }
    });
  };

  return (
    <Layout activeId="mrd">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Medical Record Dept (MRD)</h1>
          <p className="text-gray-500 text-sm mt-1">Archive management, birth/death registration, and medical coding.</p>
        </div>
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
          {[
            { id: 'archives', label: 'Archival', icon: Archive },
            { id: 'registration', label: 'Registration', icon: Baby },
            { id: 'coding', label: 'Coding', icon: Activity },
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center space-x-2 ${activeTab === tab.id ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20' : 'text-gray-500 hover:text-white'}`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'archives' && (
        <div className="space-y-6">
           <div className="flex items-center justify-between px-2">
              <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center space-x-2">
                 <ClipboardList className="w-4 h-4 text-[#D4AF37]" />
                 <span>Case File Tracking</span>
              </h3>
              <div className="relative w-72">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                 <input type="text" placeholder="Search by UHID or Name..." className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-12 pr-4 text-[10px] text-white focus:outline-none focus:ring-1 focus:ring-[#D4AF37]" />
              </div>
           </div>

           <div className="glass-panel overflow-hidden">
             <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10">
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Case ID</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Patient Details</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Archive Status</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Shelf/Rack Location</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Last Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {records.map((r) => (
                    <tr key={r.id} className="hover:bg-white/[0.02] transition-colors group">
                      <td className="px-8 py-6">
                         <span className="text-xs font-black text-[#D4AF37]"># {r.id}</span>
                      </td>
                      <td className="px-8 py-6">
                        <p className="text-sm font-bold text-white uppercase">{r.patient}</p>
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{r.uhid}</p>
                      </td>
                      <td className="px-8 py-6">
                         <span className={`px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ${r.status === 'Digitized' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-blue-500/10 text-blue-500 border-blue-500/20'}`}>
                            {r.status}
                         </span>
                      </td>
                      <td className="px-8 py-6 text-xs text-gray-400 font-bold uppercase tracking-widest">{r.location}</td>
                      <td className="px-8 py-6 text-xs text-gray-600 font-medium">{r.date}</td>
                    </tr>
                  ))}
                </tbody>
             </table>
           </div>
        </div>
      )}

      {activeTab === 'registration' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="glass-panel p-10 flex flex-col items-center justify-center space-y-6 group hover:border-[#D4AF37]/30 transition-all cursor-pointer" onClick={() => handleRegister('Birth')}>
              <div className="w-20 h-20 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                 <Baby className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-tight">Birth Registration</h3>
              <p className="text-xs text-gray-500 text-center uppercase tracking-widest font-bold max-w-xs">Register new birth events and initiate legal documentation flow.</p>
           </div>
           
           <div className="glass-panel p-10 flex flex-col items-center justify-center space-y-6 group hover:border-red-500/30 transition-all cursor-pointer" onClick={() => handleRegister('Death')}>
              <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform">
                 <FileSignature className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-tight">Death Registration</h3>
              <p className="text-xs text-gray-500 text-center uppercase tracking-widest font-bold max-w-xs">Log clinical mortality and start death notification and certificate process.</p>
           </div>
        </div>
      )}

      {activeTab === 'coding' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 space-y-6">
              <div className="glass-panel p-8 space-y-6">
                 <div className="flex items-center space-x-3 mb-6">
                    <PenTool className="w-5 h-5 text-[#D4AF37]" />
                    <h3 className="text-xs font-black text-white uppercase tracking-widest">Medical ICD-10 Coding</h3>
                 </div>
                 
                 <div className="space-y-4">
                    <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Search Code / Diagnosis</label>
                        <input type="text" placeholder="e.g. Type 2 Diabetes..." className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-xs text-white" />
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-[10px] text-gray-500 italic">
                        Select a diagnosis code to attach to the electronic medical record for statistical reporting and insurance billing.
                    </div>
                 </div>
              </div>
           </div>
           
           <div className="space-y-6">
             <div className="glass-panel p-6 space-y-8">
               <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <span className="text-[10px] font-black text-white uppercase tracking-widest">Coding Queue</span>
                  <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest">12 Pending</span>
               </div>
               <div className="space-y-4">
                  {['Case #1192', 'Case #1195', 'Case #1201'].map(caseId => (
                    <div key={caseId} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/5 hover:bg-white/10 transition-all cursor-pointer">
                       <span className="text-[10px] font-black text-gray-300 uppercase">{caseId}</span>
                       <Briefcase className="w-3.5 h-3.5 text-gray-600" />
                    </div>
                  ))}
               </div>
             </div>
           </div>
        </div>
      )}
    </Layout>
  );
};

export default MRD;
