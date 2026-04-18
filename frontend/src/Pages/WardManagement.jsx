import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB, saveDB, getDB } from '../utils/db';
import { Bed, User, Home, ArrowRightLeft, Brush, AlertTriangle, Layers, Info } from 'lucide-react';
import Swal from 'sweetalert2';

const WardManagement = () => {
  const [wards, setWards] = useState([]);
  const [activeWard, setActiveWard] = useState('General Ward A');
  const [selectedBed, setSelectedBed] = useState(null);

  useEffect(() => {
    const db = getDB();
    if (!db.wards) {
      db.wards = [
        { 
          name: 'General Ward A', 
          beds: Array.from({ length: 12 }, (_, i) => ({
            id: i + 1,
            number: `A-${100 + i + 1}`,
            status: i % 3 === 0 ? 'Occupied' : i % 5 === 0 ? 'Cleaning' : 'Vacant',
            patientName: i % 3 === 0 ? 'Sample Patient' : null
          }))
        },
        { 
          name: 'ICU - Phase 1', 
          beds: Array.from({ length: 6 }, (_, i) => ({
            id: i + 20,
            number: `ICU-${200 + i + 1}`,
            status: i < 4 ? 'Occupied' : 'Vacant',
            patientName: i < 4 ? 'ICU Patient' : null
          }))
        }
      ];
      saveDB(db);
    }
    setWards(db.wards);
  }, []);

  const handleBedAction = (bed) => {
    if (bed.status === 'Vacant') {
      Swal.fire({
        title: 'Bed Allocation',
        text: `Would you like to reserve ${bed.number} for a new admission?`,
        icon: 'info',
        showCancelButton: true,
        background: '#141414',
        color: '#fff',
        confirmButtonColor: '#D4AF37',
        confirmButtonText: 'Go to Admissions'
      }).then((result) => {
        if (result.isConfirmed) window.location.href = '/ip';
      });
    } else {
      setSelectedBed(bed);
    }
  };

  const currentWardData = wards.find(w => w.name === activeWard);

  return (
    <Layout activeId="ward">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Ward & Bed Management</h1>
          <p className="text-gray-500 text-sm mt-1">Real-time occupancy tracking, bed transfers, and housekeeping control.</p>
        </div>
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
          {wards.map(w => (
            <button 
              key={w.name}
              onClick={() => setActiveWard(w.name)}
              className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeWard === w.name ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20' : 'text-gray-500 hover:text-white'}`}
            >
              {w.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Ward Visual Map */}
        <div className="lg:col-span-3 space-y-8">
          <div className="glass-panel p-10 bg-[#0A0A0A]">
            <div className="flex items-center justify-between mb-10">
               <h3 className="text-xs font-black text-[#D4AF37] uppercase tracking-[0.2em] flex items-center space-x-2">
                 <Home className="w-4 h-4" /> <span>Floor Map: {activeWard}</span>
               </h3>
               <div className="flex space-x-6 text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                  <div className="flex items-center space-x-2"><div className="w-2 h-2 bg-green-500 rounded-full"></div><span>Available</span></div>
                  <div className="flex items-center space-x-2"><div className="w-2 h-2 bg-[#D4AF37] rounded-full"></div><span>Occupied</span></div>
                  <div className="flex items-center space-x-2"><div className="w-2 h-2 bg-blue-500 rounded-full"></div><span>Cleaning</span></div>
               </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {currentWardData?.beds.map((bed) => (
                <button 
                  key={bed.id}
                  onClick={() => handleBedAction(bed)}
                  className={`relative group aspect-square rounded-3xl border-2 flex flex-col items-center justify-center transition-all ${
                    bed.status === 'Occupied' ? 'bg-[#D4AF37]/5 border-[#D4AF37]/40 shadow-[0_0_15px_rgba(212,175,55,0.05)]' : 
                    bed.status === 'Cleaning' ? 'bg-blue-500/5 border-blue-500/20' : 
                    'bg-white/[0.02] border-white/10 hover:border-white/30'
                  }`}
                >
                  <Bed className={`w-8 h-8 mb-2 ${bed.status === 'Occupied' ? 'text-[#D4AF37]' : bed.status === 'Cleaning' ? 'text-blue-500' : 'text-gray-700'}`} />
                  <span className={`text-[10px] font-black uppercase tracking-widest ${bed.status === 'Occupied' ? 'text-white' : 'text-gray-500'}`}>{bed.number}</span>
                  
                  {bed.status === 'Occupied' && (
                     <div className="absolute -top-2 -right-2 w-6 h-6 rounded-lg bg-[#D4AF37] text-black flex items-center justify-center">
                        <User className="w-3 h-3" />
                     </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Info & Controls */}
        <div className="space-y-6">
          <div className="glass-panel p-8 space-y-8">
            <h3 className="text-xs font-black text-white uppercase tracking-widest border-b border-white/5 pb-4">Bed Insights</h3>
            
            <div className="space-y-6">
               <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-gray-500">
                  <span>Occupancy Rate</span>
                  <span className="text-white">65%</span>
               </div>
               <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="w-[65%] h-full bg-[#D4AF37]"></div>
               </div>
               
               <div className="space-y-4 pt-4">
                  {[
                    { label: 'Avg. Turnaround', value: '45m', icon: Brush },
                    { label: 'Transfer Load', value: 'Low', icon: ArrowRightLeft },
                    { label: 'Maintenance', value: '2 Beds', icon: AlertTriangle },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                       <div className="flex items-center space-x-3">
                          <item.icon className="w-4 h-4 text-gray-600" />
                          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.label}</span>
                       </div>
                       <span className="text-[10px] font-black text-white uppercase">{item.value}</span>
                    </div>
                  ))}
               </div>
            </div>

            <button className="w-full py-4 text-[10px] font-black uppercase tracking-[0.3em] bg-white/5 text-gray-400 rounded-xl hover:text-white transition-all border border-white/5">
               Census Report
            </button>
          </div>

          <div className="p-6 bg-[#D4AF37]/5 border border-[#D4AF37]/10 rounded-3xl">
             <div className="flex items-center space-x-3 mb-3">
                <Info className="w-4 h-4 text-[#D4AF37]" />
                <h4 className="text-[10px] font-black text-[#D4AF37] uppercase tracking-widest">Protocol Alert</h4>
             </div>
             <p className="text-[10px] text-gray-500 leading-relaxed italic">Infection Control: Deep clean mandated for all vacant suites in Wing B before next admissions.</p>
          </div>
        </div>
      </div>

      {/* Bed Details Modal */}
      {selectedBed && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
           <div className="glass-panel w-full max-w-md p-10 shadow-2xl relative">
              <div className="flex items-center justify-between mb-8">
                 <h2 className="text-2xl font-black text-white uppercase tracking-tight">Bed {selectedBed.number}</h2>
                 <Bed className="w-6 h-6 text-[#D4AF37]" />
              </div>

              <div className="space-y-8">
                 <div className="p-6 bg-white/[0.02] rounded-2xl border border-white/5">
                    <div className="flex justify-between items-center mb-4">
                       <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Current Status</span>
                       <span className={`text-xs font-black uppercase tracking-widest ${selectedBed.status === 'Occupied' ? 'text-[#D4AF37]' : 'text-blue-500'}`}>{selectedBed.status}</span>
                    </div>
                    {selectedBed.patientName && (
                       <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Patient</span>
                          <span className="text-sm font-black text-white tracking-widest uppercase">{selectedBed.patientName}</span>
                       </div>
                    )}
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <button className="p-4 rounded-xl bg-white/5 border border-white/5 text-gray-400 hover:text-white transition-all flex flex-col items-center space-y-2">
                       <ArrowRightLeft className="w-5 h-5"/>
                       <span className="text-[9px] font-black uppercase tracking-widest">Transfer</span>
                    </button>
                    <button className="p-4 rounded-xl bg-white/5 border border-white/5 text-gray-400 hover:text-white transition-all flex flex-col items-center space-y-2">
                       <Brush className="w-5 h-5"/>
                       <span className="text-[9px] font-black uppercase tracking-widest">Clean</span>
                    </button>
                 </div>

                 <button onClick={() => setSelectedBed(null)} className="w-full py-4 text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] hover:text-white transition-all">Close Details</button>
              </div>
           </div>
        </div>
      )}
    </Layout>
  );
};

export default WardManagement;
