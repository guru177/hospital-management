import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB, saveDB, getDB } from '../utils/db';
import { Microscope as RadioIcon, Camera, Play, CheckCircle, Search, FileText, Monitor, Maximize2, Layers } from 'lucide-react';
import Swal from 'sweetalert2';

const Radiology = () => {
  const [studies, setStudies] = useState([]);
  const [selectedStudy, setSelectedStudy] = useState(null);
  const [activeModality, setActiveModality] = useState('All');
  const [showViewer, setShowViewer] = useState(false);

  useEffect(() => {
    const db = getDB();
    if (!db.radiology_studies) {
      db.radiology_studies = [
        { id: 1, patientName: 'Alexander Pierce', uhid: 'UHID-2023-1102', study: 'Chest X-Ray PA', modality: 'X-Ray', status: 'In Queue', time: '11:00 AM' },
        { id: 2, patientName: 'John Mcclane', uhid: 'UHID-2023-007', study: 'Brain MRI w/ Contrast', modality: 'MRI', status: 'Captured', time: '10:30 AM' },
        { id: 3, patientName: 'Sarah Connor', uhid: 'UHID-2023-1984', study: 'Abdominal CT Scan', modality: 'CT', status: 'Reported', time: '09:00 AM' },
      ];
      saveDB(db);
    }
    setStudies(db.radiology_studies);
  }, []);

  const handleUpdateStatus = (id, status) => {
    const db = getDB();
    const idx = db.radiology_studies.findIndex(s => s.id === id);
    if (idx !== -1) {
      db.radiology_studies[idx].status = status;
      saveDB(db);
      setStudies([...db.radiology_studies]);
    }
  };

  const filteredStudies = activeModality === 'All' 
    ? studies 
    : studies.filter(s => s.modality === activeModality);

  return (
    <Layout activeId="radiology">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Radiology (RIS/PACS)</h1>
          <p className="text-gray-500 text-sm mt-1">Modality scheduling, study capture, and radiological reporting.</p>
        </div>
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
          {['All', 'X-Ray', 'CT', 'MRI', 'Ultrasound'].map(m => (
            <button 
              key={m}
              onClick={() => setActiveModality(m)}
              className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeModality === m ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20' : 'text-gray-500 hover:text-white'}`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Modality Worklist */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-2">Imaging Worklist</h3>
          <div className="space-y-4">
            {filteredStudies.map((s) => (
              <div key={s.id} className="glass-panel p-6 flex items-center justify-between group hover:border-[#D4AF37]/30 transition-all">
                <div className="flex items-center space-x-6">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-[#D4AF37]">
                    <Camera className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-tighter">{s.uhid}</p>
                    <h3 className="text-sm font-bold text-white uppercase">{s.patientName}</h3>
                    <p className="text-[10px] text-gray-400 font-bold mt-1 uppercase tracking-widest">{s.modality}: {s.study}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-6">
                  <div className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${s.status === 'Reported' ? 'bg-green-500/10 text-green-500 border-green-500/20' : s.status === 'Captured' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' : 'bg-orange-500/10 text-orange-500 border-orange-500/20'}`}>
                    {s.status}
                  </div>
                  <div className="flex space-x-2">
                    {s.status === 'In Queue' && (
                      <button onClick={() => handleUpdateStatus(s.id, 'In Progress')} className="p-2.5 rounded-xl bg-white/5 text-gray-400 hover:text-white transition-all"><Play className="w-4 h-4"/></button>
                    )}
                    {s.status === 'In Progress' && (
                      <button onClick={() => handleUpdateStatus(s.id, 'Captured')} className="p-2.5 rounded-xl bg-[#D4AF37] text-black hover:opacity-90 transition-all font-black text-[9px] uppercase tracking-widest">Capture Study</button>
                    )}
                    {s.status === 'Captured' && (
                      <button onClick={() => { setSelectedStudy(s); setShowViewer(true); }} className="p-2.5 rounded-xl bg-blue-600 text-white hover:opacity-90 transition-all font-black text-[9px] uppercase tracking-widest">View Studio</button>
                    )}
                    {s.status === 'Reported' && (
                       <button className="p-2.5 rounded-xl bg-white/5 text-gray-500 hover:text-white transition-all"><FileText className="w-4 h-4" /></button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modality Status */}
        <div className="space-y-6">
          <div className="glass-panel p-8">
            <h3 className="text-xs font-black text-[#D4AF37] uppercase tracking-[0.2em] mb-8">System Connectivity</h3>
            <div className="space-y-6">
              {[
                { name: 'PACS Server', status: 'Online', color: 'text-green-500' },
                { name: 'HL7 Gateway', status: 'Connected', color: 'text-green-500' },
                { name: 'CT Modality 1', status: 'Standby', color: 'text-yellow-500' },
                { name: 'MRI (3 Tesla)', status: 'Scanning', color: 'text-blue-500 text-pulse' },
              ].map((sys, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{sys.name}</span>
                  <div className="flex items-center space-x-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${sys.color.replace('text', 'bg')}`}></div>
                    <span className={`text-[10px] font-black uppercase tracking-tighter ${sys.color}`}>{sys.status}</span>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-10 py-3 rounded-xl border border-white/10 text-[9px] font-bold text-gray-600 uppercase tracking-[0.3em] hover:bg-white/5 transition-all">
                Modality Calibration
            </button>
          </div>
        </div>
      </div>

      {/* DICOM-style Viewer Mockup */}
      {showViewer && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black">
          <header className="h-16 bg-[#111] border-b border-white/5 flex items-center justify-between px-8">
             <div className="flex items-center space-x-4">
                <Monitor className="w-5 h-5 text-blue-500" />
                <p className="text-xs font-black text-white uppercase tracking-widest">DICOM WebViewer - {selectedStudy?.patientName}</p>
             </div>
             <button onClick={() => setShowViewer(false)} className="text-gray-500 hover:text-white">
                <p className="text-[10px] font-black uppercase tracking-widest">Close Viewer</p>
             </button>
          </header>
          
          <div className="flex-1 flex overflow-hidden">
            {/* Viewer Sidebar */}
            <div className="w-20 bg-[#111] border-r border-white/5 flex flex-col items-center py-6 space-y-6">
               <button className="p-3 bg-[#D4AF37]/10 text-[#D4AF37] rounded-xl"><Layers className="w-5 h-5"/></button>
               <button className="p-3 text-gray-600 hover:text-white"><Maximize2 className="w-5 h-5"/></button>
               <button className="p-3 text-gray-600 hover:text-white"><RadioIcon className="w-5 h-5"/></button>
            </div>

            {/* Main Stage */}
            <div className="flex-1 flex items-center justify-center p-10 relative bg-[#050505] overflow-hidden">
               {/* Radiology Grid Line Mockup */}
               <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
               <div className="w-full h-full max-w-4xl border border-white/10 rounded-2xl relative overflow-hidden bg-black shadow-[0_0_100px_rgba(0,0,0,1)]">
                  {/* Mock Image Area */}
                  <div className="h-full flex flex-col items-center justify-center text-[#111]">
                    <p className="text-8xl font-black">X-RAY</p>
                    <p className="text-2xl mt-4">DIGITAL CAPTURE</p>
                  </div>

                  {/* Overlay Data */}
                  <div className="absolute top-6 left-6 text-white space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-widest text-[#D4AF37]">{selectedStudy?.study}</p>
                    <p className="text-xs font-bold">{selectedStudy?.patientName}</p>
                    <p className="text-[9px] text-gray-500 uppercase">{selectedStudy?.uhid}</p>
                  </div>
                  <div className="absolute bottom-6 right-6 text-white/40 text-[9px] uppercase font-bold tracking-[0.2em] text-right">
                     City Central Imaging<br/>FOV: 450mm • Slice: 1.0mm
                  </div>
               </div>
            </div>

            {/* Reporting Pane */}
            <div className="w-96 bg-[#111] border-l border-white/5 p-8 flex flex-col">
               <h3 className="text-[10px] font-black text-[#D4AF37] uppercase tracking-[0.2em] mb-6">Radiologist Diagnosis</h3>
               <textarea 
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl p-4 text-xs text-gray-300 focus:ring-1 focus:ring-[#D4AF37]/50 focus:outline-none mb-6"
                  placeholder="Type findings here..."
               />
               <button 
                  onClick={() => { handleUpdateStatus(selectedStudy.id, 'Reported'); setShowViewer(false); 
                    Swal.fire({ title: 'Report Finalized', text: 'Findings released to referral physician.', icon: 'success', background: '#141414', color: '#fff', confirmButtonColor: '#D4AF37' });
                  }} 
                  className="w-full bg-[#D4AF37] py-4 rounded-xl text-black text-[10px] font-black uppercase tracking-widest"
               >
                  Authorize Report
               </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Radiology;
