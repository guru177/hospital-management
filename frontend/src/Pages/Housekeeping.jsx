import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB, saveDB, getDB } from '../utils/db';
import { Brush, Shirt, AlertTriangle, CheckCircle, Search, Wind, Trash2, Clock, MapPin, CheckSquare } from 'lucide-react';
import Swal from 'sweetalert2';

const Housekeeping = () => {
  const [cleaningJobs, setCleaningJobs] = useState([]);
  const [laundry, setLaundry] = useState([]);
  const [activeView, setActiveView] = useState('cleaning'); // 'cleaning', 'laundry'

  useEffect(() => {
    const db = getDB();
    if (!db.housekeeping_jobs) {
      db.housekeeping_jobs = [
        { id: 1, location: 'Room 204, Ward A', type: 'Discharge Clean', priority: 'High', status: 'Pending', assignedTo: 'Unassigned' },
        { id: 2, location: 'OT-02', type: 'Post-Op Deep Clean', priority: 'Critical', status: 'Ongoing', assignedTo: 'John Doe' },
        { id: 3, location: 'General Ward Lobby', type: 'Routine Floor', priority: 'Normal', status: 'Pending', assignedTo: 'Jane Smith' },
      ];
      db.laundry_log = [
        { id: 101, item: 'Bed Linen Set', qty: 45, status: 'Washing', date: '2023-11-20' },
        { id: 102, item: 'Scrubs (Green)', qty: 12, status: 'Drying', date: '2023-11-21' },
      ];
      saveDB(db);
    }
    setCleaningJobs(db.housekeeping_jobs);
    setLaundry(db.laundry_log);
  }, []);

  const handleUpdateJob = (id, newStatus) => {
    const db = getDB();
    const idx = db.housekeeping_jobs.findIndex(j => j.id === id);
    if (idx !== -1) {
      db.housekeeping_jobs[idx].status = newStatus;
      saveDB(db);
      setCleaningJobs([...db.housekeeping_jobs]);
    }
    
    if (newStatus === 'Finished') {
      Swal.fire({
        title: 'Area Certified Clean',
        text: 'The location is now marked as Vacant/Ready in the ward board.',
        icon: 'success',
        background: '#141414',
        color: '#fff',
        confirmButtonColor: '#D4AF37'
      });
    }
  };

  return (
    <Layout activeId="housekeeping">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Housekeeping & Laundry</h1>
          <p className="text-gray-500 text-sm mt-1">Facility sanitation tracking, laundry lifecycle, and resource allocation.</p>
        </div>
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
          {[
            { id: 'cleaning', label: 'Sanitation Jobs', icon: Brush },
            { id: 'laundry', label: 'Laundry Mgmt', icon: Shirt },
          ].map(view => (
            <button 
              key={view.id}
              onClick={() => setActiveView(view.id)}
              className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center space-x-2 ${activeView === view.id ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20' : 'text-gray-500 hover:text-white'}`}
            >
              <view.icon className="w-3.5 h-3.5" />
              <span>{view.label}</span>
            </button>
          ))}
        </div>
      </div>

      {activeView === 'cleaning' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Cleaning Queue */}
           <div className="lg:col-span-2 space-y-6">
              <h3 className="text-xs font-black text-white uppercase tracking-widest px-2 flex items-center space-x-2">
                 <CheckSquare className="w-4 h-4 text-[#D4AF37]" />
                 <span>Active Cleaning Worklist</span>
              </h3>
              
              <div className="space-y-4">
                 {cleaningJobs.map((job) => (
                   <div key={job.id} className="glass-panel p-6 flex items-center justify-between border-l-4" style={{ borderColor: job.priority === 'Critical' ? '#ef4444' : job.priority === 'High' ? '#f97316' : '#D4AF37' }}>
                      <div className="flex items-center space-x-6">
                         <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-gray-400">
                            <MapPin className="w-5 h-5" />
                         </div>
                         <div>
                            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-loose">Priority: {job.priority}</p>
                            <h3 className="text-sm font-black text-white uppercase">{job.location}</h3>
                            <p className="text-[10px] text-[#D4AF37] font-black uppercase tracking-widest mt-1">{job.type}</p>
                         </div>
                      </div>

                      <div className="flex items-center space-x-6">
                         <div className="text-right">
                            <p className="text-[10px] font-bold text-gray-600 uppercase">Assigned To</p>
                            <p className="text-xs font-bold text-gray-300">{job.assignedTo}</p>
                         </div>
                         <div className="flex space-x-2">
                            {job.status === 'Pending' && (
                               <button onClick={() => handleUpdateJob(job.id, 'Ongoing')} className="px-5 py-2 rounded-xl bg-white/5 text-white font-black text-[9px] uppercase tracking-widest border border-white/10 hover:bg-white/10 transition-all">Start</button>
                            )}
                            {job.status === 'Ongoing' && (
                               <button onClick={() => handleUpdateJob(job.id, 'Finished')} className="px-5 py-2 rounded-xl bg-[#D4AF37] text-black font-black text-[9px] uppercase tracking-widest shadow-lg shadow-[#D4AF37]/10 active:scale-95 transition-all">Complete</button>
                            )}
                            {job.status === 'Finished' && (
                               <div className="flex items-center space-x-1 text-green-500">
                                  <CheckCircle className="w-4 h-4" />
                                  <span className="text-[9px] font-black uppercase tracking-widest">Cleaned</span>
                               </div>
                            )}
                         </div>
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           {/* Sanitation Stats */}
           <div className="space-y-6">
               <div className="glass-panel p-8 space-y-8">
                  <h3 className="text-xs font-black text-[#D4AF37] uppercase tracking-widest mb-6">Staff Allocation</h3>
                  <div className="space-y-6">
                     {[
                       { name: 'Morning Shift', count: '12', status: 'Active' },
                       { name: 'Buffer Tea Staff', count: '04', status: 'Standby' },
                       { name: 'Specialty Sterile', count: '02', status: 'On-Job' },
                     ].map((shift, idx) => (
                       <div key={idx} className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                          <div className="flex items-center space-x-3">
                             <div className={`w-1.5 h-1.5 rounded-full ${shift.status === 'Active' ? 'bg-green-500' : 'bg-[#D4AF37]'}`}></div>
                             <span className="text-gray-400">{shift.name}</span>
                          </div>
                          <span className="text-white">{shift.count}</span>
                       </div>
                     ))}
                  </div>
               </div>

               <div className="glass-panel p-6 border-red-500/10 bg-red-500/5">
                  <div className="flex items-center space-x-3 mb-3">
                     <AlertTriangle className="w-4 h-4 text-red-500" />
                     <p className="text-[10px] font-black text-red-500 uppercase tracking-widest">Supply Alert</p>
                  </div>
                  <p className="text-[10px] text-gray-500 leading-relaxed italic uppercase font-bold tracking-tighter">Disinfectant Solution Alpha running low in Basement Store. Re-order indent required.</p>
               </div>
           </div>
        </div>
      ) : (
        /* Laundry Module */
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
           <div className="lg:col-span-3 space-y-6">
              <div className="flex items-center justify-between px-2">
                 <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center space-x-2">
                    < Shirt className="w-4 h-4 text-blue-500" />
                    <span>Laundry Lifecycle Log</span>
                 </h3>
              </div>

              <div className="glass-panel overflow-hidden">
                 <table className="w-full text-left border-collapse">
                    <thead>
                       <tr className="bg-white/5 border-b border-white/10">
                          <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Item Description</th>
                          <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Quantity</th>
                          <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Batch Date</th>
                          <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Laundry Status</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                       {laundry.map((item) => (
                         <tr key={item.id} className="hover:bg-white/[0.02] transition-colors">
                            <td className="px-8 py-6">
                               <p className="text-sm font-black text-white uppercase">{item.item}</p>
                            </td>
                            <td className="px-8 py-6 text-xs text-[#D4AF37] font-black">{item.qty} PCS</td>
                            <td className="px-8 py-6 text-xs text-gray-500 font-bold uppercase">{item.date}</td>
                            <td className="px-8 py-6">
                               <span className="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest bg-blue-500/10 text-blue-500 border border-blue-500/20 flex items-center w-fit space-x-1">
                                  <Wind className="w-3 h-3 animate-spin" />
                                  <span>{item.status}</span>
                               </span>
                            </td>
                         </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </div>
           
           <div className="space-y-6">
              <div className="glass-panel p-8 space-y-6">
                 <h3 className="text-xs font-black text-white uppercase tracking-widest">Quick Dispatch</h3>
                 <button className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between group hover:bg-white/10 transition-all">
                    <span className="text-[10px] font-black text-gray-400 group-hover:text-white uppercase tracking-widest">Dispatch to OT</span>
                    <Clock className="w-4 h-4 text-gray-600" />
                 </button>
                 <button className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between group hover:bg-white/10 transition-all">
                    <span className="text-[10px] font-black text-gray-400 group-hover:text-white uppercase tracking-widest">Dispatch to Wards</span>
                    <Clock className="w-4 h-4 text-gray-600" />
                 </button>
              </div>
           </div>
        </div>
      )}
    </Layout>
  );
};

export default Housekeeping;
