import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB, saveDB, getDB } from '../utils/db';
import { Microscope, FlaskConical, Clipboard, CheckCircle, Search, BarChart, FileText, Activity } from 'lucide-react';
import Swal from 'sweetalert2';

const Laboratory = () => {
  const [tests, setTests] = useState([]);
  const [activeTab, setActiveTab] = useState('samples'); // 'samples', 'catalog', 'results'
  const [selectedSample, setSelectedSample] = useState(null);
  const [resultData, setResultData] = useState({});

  const testCatalog = [
    { id: 'CBC', name: 'Complete Blood Count', components: ['Hemoglobin', 'WBC', 'RBC', 'Platelets'], price: 25 },
    { id: 'LFT', name: 'Liver Function Test', components: ['ALT', 'AST', 'Bilirubin'], price: 45 },
    { id: 'KFT', name: 'Kidney Function Test', components: ['Creatinine', 'Urea', 'BUN'], price: 40 },
    { id: 'FBS', name: 'Fasting Blood Sugar', components: ['Glucose'], price: 10 },
  ];

  useEffect(() => {
    const db = getDB();
    if (!db.lab_samples) {
      db.lab_samples = [
        { id: 1, patientName: 'Alexander Pierce', uhid: 'UHID-2023-1102', testName: 'Complete Blood Count', status: 'Pending Collection', timeRequested: '09:30 AM' },
        { id: 2, patientName: 'Sarah Jenkins', uhid: 'UHID-2023-4491', testName: 'Liver Function Test', status: 'In Analysis', timeRequested: '10:15 AM' },
      ];
      saveDB(db);
    }
    setTests(db.lab_samples);
  }, []);

  const handleUpdateStatus = (id, newStatus) => {
    const db = getDB();
    const idx = db.lab_samples.findIndex(s => s.id === id);
    if (idx !== -1) {
      db.lab_samples[idx].status = newStatus;
      saveDB(db);
      setTests([...db.lab_samples]);
    }
  };

  const submitResults = (e) => {
    e.preventDefault();
    handleUpdateStatus(selectedSample.id, 'Completed');
    
    const db = getDB();
    if (!db.lab_results) db.lab_results = [];
    db.lab_results.push({
      sampleId: selectedSample.id,
      uhid: selectedSample.uhid,
      patientName: selectedSample.patientName,
      testName: selectedSample.testName,
      results: resultData,
      timestamp: new Date().toLocaleString()
    });
    saveDB(db);

    Swal.fire({
      title: 'Results Certified',
      text: 'Laboratory report has been generated and pushed to patient EHR.',
      icon: 'success',
      background: '#141414',
      color: '#fff',
      confirmButtonColor: '#D4AF37'
    });
    setSelectedSample(null);
  };

  return (
    <Layout activeId="lab">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Laboratory Management</h1>
          <p className="text-gray-500 text-sm mt-1">LIMS: Sample tracking, automated result entry, and reporting.</p>
        </div>
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
          {[
            { id: 'samples', label: 'Samples', icon: FlaskConical },
            { id: 'catalog', label: 'Catalog', icon: Clipboard },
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

      {activeTab === 'samples' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sample Queue */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-2">Laboratory Worklist</h3>
            <div className="space-y-4">
              {tests.map((s) => (
                <div key={s.id} className="glass-panel p-6 flex items-center justify-between group hover:border-[#D4AF37]/30 transition-all">
                  <div className="flex items-center space-x-6">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-[#D4AF37]">
                      <Microscope className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-tighter">{s.uhid}</p>
                      <h3 className="text-sm font-bold text-white uppercase">{s.patientName}</h3>
                      <p className="text-[10px] text-gray-500 font-bold mt-1 uppercase tracking-widest">Test: {s.testName}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6">
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${s.status === 'Completed' ? 'text-green-500 bg-green-500/10 border-green-500/20' : 'text-orange-500 bg-orange-500/10 border-orange-500/20'}`}>
                      {s.status}
                    </span>
                    {s.status === 'Pending Collection' && (
                      <button onClick={() => handleUpdateStatus(s.id, 'In Analysis')} className="p-2.5 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-[#D4AF37]/10 transition-all uppercase text-[9px] font-black tracking-widest">
                        Collect
                      </button>
                    )}
                    {s.status === 'In Analysis' && (
                      <button onClick={() => setSelectedSample(s)} className="p-2.5 rounded-xl bg-[#D4AF37] text-black hover:opacity-90 transition-all uppercase text-[9px] font-black tracking-widest">
                        Enter Results
                      </button>
                    )}
                    {s.status === 'Completed' && (
                        <button className="p-2.5 rounded-xl bg-white/5 text-gray-400 hover:text-white transition-all">
                            <FileText className="w-4 h-4" />
                        </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Lab Insights */}
          <div className="space-y-6">
              <div className="glass-panel p-6 space-y-8">
                <h3 className="text-[10px] font-black text-[#D4AF37] uppercase tracking-[0.2em] mb-4 flex items-center space-x-2">
                    <Activity className="w-4 h-4" /> <span>TAT Performance</span>
                </h3>
                <div className="space-y-6">
                    <div>
                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-2">
                            <span className="text-gray-500">Normal Range Fulfillment</span>
                            <span className="text-green-500">92%</span>
                        </div>
                        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                            <div className="w-[92%] h-full bg-green-500"></div>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-2">
                            <span className="text-gray-500">Stat Test Priority</span>
                            <span className="text-red-500">Critical</span>
                        </div>
                        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                            <div className="w-[100%] h-full bg-red-500"></div>
                        </div>
                    </div>
                </div>
              </div>
          </div>
        </div>
      )}

      {activeTab === 'catalog' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testCatalog.map(t => (
            <div key={t.id} className="glass-panel p-6 group hover:border-[#D4AF37]/50 transition-all">
               <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#D4AF37]">
                    <BarChart className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-black text-[#D4AF37]">${t.price}</span>
               </div>
               <h3 className="text-sm font-black text-white uppercase tracking-tight">{t.name}</h3>
               <div className="mt-4 flex flex-wrap gap-2">
                 {t.components.map(c => (
                   <span key={c} className="px-2 py-0.5 bg-white/5 rounded text-[8px] text-gray-500 font-bold uppercase">{c}</span>
                 ))}
               </div>
            </div>
          ))}
        </div>
      )}

      {/* Result Entry Modal */}
      {selectedSample && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
           <div className="glass-panel w-full max-w-2xl p-10 shadow-2xl relative">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-black text-white uppercase tracking-tight">Clinical Result Entry</h2>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest">{selectedSample.uhid}</p>
                  <p className="text-sm font-bold text-white uppercase">{selectedSample.patientName}</p>
                </div>
              </div>

              <form onSubmit={submitResults} className="space-y-8">
                 <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
                    <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-6">Test: {selectedSample.testName}</h3>
                    <div className="space-y-6">
                       {testCatalog.find(t => t.name === selectedSample.testName)?.components.map(comp => (
                         <div key={comp} className="grid grid-cols-3 gap-6 items-center">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">{comp}</label>
                            <input 
                              required
                              type="text" 
                              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:ring-1 focus:ring-[#D4AF37]/50"
                              placeholder="Value"
                              onChange={(e) => setResultData({...resultData, [comp]: e.target.value})}
                            />
                            <span className="text-[10px] text-gray-600 font-medium uppercase tracking-tighter">Norm: {comp === 'Hemoglobin' ? '13.5-17.5 g/dL' : 'Ref. Range Applied'}</span>
                         </div>
                       ))}
                    </div>
                 </div>

                 <div className="flex space-x-4">
                    <button type="button" onClick={() => setSelectedSample(null)} className="flex-1 py-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] hover:text-white transition-all">Discard</button>
                    <button type="submit" className="flex-2 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black py-4 rounded-xl font-black uppercase tracking-[0.3em] text-[10px] hover:opacity-90 active:scale-95 transition-all shadow-xl shadow-[#D4AF37]/10">
                        Certify & Release
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </Layout>
  );
};

export default Laboratory;
