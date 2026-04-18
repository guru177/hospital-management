import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB, saveDB, getDB } from '../utils/db';
import { Settings, Activity, AlertTriangle, Calendar, Search, ClipboardList, PenTool, ShieldCheck, Zap } from 'lucide-react';
import Swal from 'sweetalert2';

const Biomedical = () => {
  const [equipment, setEquipment] = useState([]);
  const [activeTab, setActiveTab] = useState('inventory'); // 'inventory', 'maintenance', 'breakdown'

  useEffect(() => {
    const db = getDB();
    if (!db.biomedical_assets) {
      db.biomedical_assets = [
        { id: 1, name: 'Defibrillator - Zoll R', location: 'ER - Zone 1', status: 'Operational', lastPpm: '2023-08-12', nextPpm: '2023-12-12' },
        { id: 2, name: 'Ventilator - Puritan Bennett', location: 'ICU - Bed 4', status: 'Operational', lastPpm: '2023-09-01', nextPpm: '2024-03-01' },
        { id: 3, name: 'Infusion Pump - Alaris', location: 'Ward A', status: 'Maintenance', lastPpm: '2023-10-15', nextPpm: '2024-04-15' },
        { id: 4, name: 'Patient Monitor - Mindray', location: 'OT-02', status: 'Breakdown', lastPpm: '2023-07-20', nextPpm: '2024-01-20' },
      ];
      saveDB(db);
    }
    setEquipment(db.biomedical_assets);
  }, []);

  const handleReportBreakdown = () => {
    Swal.fire({
      title: 'Report Equipment Failure',
      html: `
        <div class="text-left space-y-4">
           <div>
            <label class="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-2">Asset ID / Name</label>
            <input id="asset_name" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-xs outline-none" />
           </div>
           <div>
            <label class="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-2">Nature of Fault</label>
            <textarea id="fault" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-xs outline-none h-24"></textarea>
           </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Log Service Request',
      confirmButtonColor: '#D4AF37',
      background: '#141414',
      color: '#fff',
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({ title: 'Logged', text: 'Biomedical engineering staff notified via SMS.', icon: 'success', background: '#141414', color: '#fff' });
      }
    });
  };

  return (
    <Layout activeId="biomedical">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Biomedical Engineering</h1>
          <p className="text-gray-500 text-sm mt-1">Medical asset tracking, preventive maintenance, and service lifecycle.</p>
        </div>
        <button 
          onClick={handleReportBreakdown}
          className="flex items-center space-x-2 bg-red-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-red-700 transition-all shadow-lg shadow-red-600/20"
        >
          <Zap className="w-4 h-4" />
          <span>Report Breakdown</span>
        </button>
      </div>

      <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10 w-fit mb-10">
        {[
          { id: 'inventory', label: 'Asset Inventory', icon: Settings },
          { id: 'maintenance', label: 'PPM Schedule', icon: Calendar },
          { id: 'breakdown', label: 'Service Log', icon: ClipboardList },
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

      {activeTab === 'inventory' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between px-2">
                 <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center space-x-2">
                    <Activity className="w-4 h-4 text-[#D4AF37]" />
                    <span>Equipment Registry</span>
                 </h3>
                 <div className="relative w-64">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input type="text" placeholder="Search Assets..." className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-12 pr-4 text-[10px]" />
                 </div>
              </div>

              <div className="glass-panel overflow-hidden">
                <table className="w-full text-left border-collapse">
                   <thead>
                     <tr className="bg-white/5 border-b border-white/10">
                       <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Asset Details</th>
                       <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Location</th>
                       <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Operational Status</th>
                       <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Actions</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-white/5">
                     {equipment.map((e) => (
                       <tr key={e.id} className="hover:bg-white/[0.02] transition-colors group">
                         <td className="px-8 py-6">
                           <p className="text-sm font-black text-white uppercase">{e.name}</p>
                           <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">ID: ASSET-00{e.id}</p>
                         </td>
                         <td className="px-8 py-6 text-xs text-gray-400 font-bold uppercase tracking-widest">{e.location}</td>
                         <td className="px-8 py-6">
                            <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${e.status === 'Operational' ? 'bg-green-500/10 text-green-500 border-green-500/20' : e.status === 'Breakdown' ? 'bg-red-500/10 text-red-500 border-red-500/20' : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'}`}>
                               {e.status}
                            </span>
                         </td>
                         <td className="px-8 py-6">
                           <button className="text-gray-600 hover:text-white transition-all"><PenTool className="w-4 h-4"/></button>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                </table>
              </div>
           </div>

           <div className="space-y-6">
              <div className="glass-panel p-8 space-y-8">
                 <h3 className="text-xs font-black text-[#D4AF37] uppercase tracking-widest">Maintenance KPI</h3>
                 <div className="space-y-6">
                    <div>
                       <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-2">
                          <span className="text-gray-500">PPM Compliance</span>
                          <span className="text-white">88%</span>
                       </div>
                       <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                          <div className="w-[88%] h-full bg-[#D4AF37]"></div>
                       </div>
                    </div>
                    <div>
                       <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-2">
                          <span className="text-gray-500">Technical Uptime</span>
                          <span className="text-green-500">99.4%</span>
                       </div>
                       <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                          <div className="w-[99.4%] h-full bg-green-500"></div>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="p-6 bg-[#D4AF37]/5 border border-[#D4AF37]/10 rounded-3xl">
                 <div className="flex items-center space-x-3 mb-3">
                    <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                    <p className="text-[10px] font-black text-white uppercase tracking-widest">Certification Alert</p>
                 </div>
                 <p className="text-[10px] text-gray-500 leading-relaxed italic uppercase font-bold tracking-tighter">Radiology - Lead APRON certification expires in 12 days. Internal audit required.</p>
              </div>
           </div>
        </div>
      )}

      {activeTab === 'maintenance' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           {equipment.map(e => (
             <div key={e.id} className="glass-panel p-6 space-y-4 group hover:border-[#D4AF37]/50 transition-all">
                <div className="flex items-center justify-between">
                   <Calendar className="w-5 h-5 text-gray-600 group-hover:text-[#D4AF37]" />
                   <span className="text-[10px] font-bold text-gray-500 uppercase">PPM Scheduled</span>
                </div>
                <h3 className="text-sm font-black text-white uppercase tracking-tight">{e.name}</h3>
                <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                   <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Target Date</span>
                   <span className="text-xs font-black text-[#D4AF37]">{e.nextPpm}</span>
                </div>
             </div>
           ))}
        </div>
      )}
    </Layout>
  );
};

export default Biomedical;
