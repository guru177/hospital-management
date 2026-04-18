import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB, saveDB, getDB } from '../utils/db';
import { ShieldCheck, FileCheck, Search, Activity, Clock, AlertCircle, FileText, CheckCircle, BarChart, UserCheck } from 'lucide-react';
import Swal from 'sweetalert2';

const Insurance = () => {
  const [claims, setClaims] = useState([]);
  const [payers, setPayers] = useState([]);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [verifyData, setVerifyData] = useState({ policyId: '', payer: 'BlueCross TPA' });

  useEffect(() => {
    const db = getDB();
    if (!db.insurance_payers) {
      db.insurance_payers = [
        { id: 1, name: 'AETNA Global', type: 'Private', coverage: 'Full', status: 'Active' },
        { id: 2, name: 'BlueCross TPA', type: 'TPA', coverage: 'Shared', status: 'Active' },
        { id: 3, name: 'Cigna Health', type: 'International', coverage: 'Custom', status: 'Active' },
      ];
      db.insurance_claims = [
        { id: 101, patient: 'Alexander Pierce', payer: 'AETNA Global', amount: 450.00, status: 'Approved', date: '2023-10-10' },
        { id: 102, patient: 'Sarah Jenkins', payer: 'BlueCross TPA', amount: 125.00, status: 'Pending', date: '2023-10-15' },
      ];
      saveDB(db);
    }
    setPayers(db.insurance_payers);
    setClaims(db.insurance_claims);
  }, []);

  const handleVerifyPolicy = (e) => {
    e.preventDefault();
    Swal.fire({
      title: 'Verifying Coverage...',
      html: 'Connecting to Payer Gateway via HL7...',
      timer: 2000,
      background: '#141414',
      color: '#fff',
      didOpen: () => Swal.showLoading(),
    }).then(() => {
      Swal.fire({
        title: 'Eligibility Confirmed!',
        text: `Policy ${verifyData.policyId} is active. Co-pay: 20%.`,
        icon: 'success',
        background: '#141414',
        color: '#fff',
        confirmButtonColor: '#0ea5e9'
      });
      setShowVerifyModal(false);
    });
  };

  return (
    <Layout activeId="insurance">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Insurance & TPAs</h1>
          <p className="text-gray-500 text-sm mt-1">Eligibility verification, pre-authorization, and claim management.</p>
        </div>
        <button 
          onClick={() => setShowVerifyModal(true)}
          className="flex items-center space-x-2 bg-blue-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
        >
          <UserCheck className="w-4 h-4" />
          <span>Verify Eligibility</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: 'Active Payers', value: payers.length, icon: ShieldCheck, color: 'text-blue-500' },
          { label: 'Pending Claims', value: claims.filter(c => c.status === 'Pending').length, icon: Clock, color: 'text-yellow-500' },
          { label: 'Approval Rate', value: '94.2%', icon: CheckCircle, color: 'text-green-500' },
          { label: 'Outstanding Amt', value: '$45,200', icon: BarChart, color: 'text-[#D4AF37]' },
        ].map((stat, idx) => (
          <div key={idx} className="glass-panel p-6 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{stat.label}</p>
              <p className={`text-2xl font-black mt-1 ${stat.color}`}>{stat.value}</p>
            </div>
            <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Claims Queue */}
        <div className="lg:col-span-2 space-y-6">
           <div className="flex items-center justify-between px-2">
              <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center space-x-2">
                 <FileText className="w-4 h-4 text-blue-500" />
                 <span>Recent Submissions</span>
              </h3>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
                <input type="text" placeholder="Search claims..." className="w-full bg-white/5 border border-white/10 rounded-lg py-1.5 pl-9 pr-3 text-[10px] focus:ring-1 focus:ring-blue-500" />
              </div>
           </div>

           <div className="glass-panel overflow-hidden">
             <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10">
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Subscriber</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Payer Agency</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Claim Amt</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {claims.map((c) => (
                    <tr key={c.id} className="hover:bg-white/[0.02] transition-colors group">
                      <td className="px-8 py-6">
                        <p className="text-sm font-black text-white uppercase tracking-tight">{c.patient}</p>
                        <p className="text-[10px] text-gray-600 font-bold uppercase tracking-wider">Ref: {c.id}</p>
                      </td>
                      <td className="px-8 py-6 font-bold text-xs text-gray-400 uppercase tracking-widest">{c.payer}</td>
                      <td className="px-8 py-6 font-black text-sm text-white">${c.amount.toFixed(2)}</td>
                      <td className="px-8 py-6">
                         <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${c.status === 'Approved' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'}`}>
                            {c.status}
                         </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
             </table>
           </div>
        </div>

        {/* Payer Directory */}
        <div className="space-y-6">
           <h3 className="text-xs font-black text-white uppercase tracking-widest px-2">Connected TPAs</h3>
           <div className="space-y-4">
              {payers.map((p) => (
                <div key={p.id} className="glass-panel p-5 flex items-center justify-between group hover:border-blue-500/30 transition-all">
                  <div className="flex items-center space-x-4">
                     <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                        <ShieldCheck className="w-5 h-5" />
                     </div>
                     <div>
                        <p className="text-xs font-black text-white uppercase tracking-tight">{p.name}</p>
                        <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">{p.type}</p>
                     </div>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]"></div>
                </div>
              ))}
           </div>
           
           <div className="p-6 bg-blue-500/5 border border-blue-500/10 rounded-3xl">
              <div className="flex items-center space-x-3 mb-3">
                 <AlertCircle className="w-4 h-4 text-blue-500" />
                 <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Protocol Reminder</p>
              </div>
              <p className="text-[10px] text-gray-600 leading-relaxed italic">Ensure all pre-authorization numbers are attached to surgical claims before final submission to avoid rejection.</p>
           </div>
        </div>
      </div>

      {/* Verification Modal */}
      {showVerifyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
           <div className="glass-panel w-full max-w-lg p-10 shadow-2xl relative border-blue-500/20 shadow-blue-500/10">
              <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-tight flex items-center space-x-2">
                 <ShieldCheck className="w-6 h-6 text-blue-500" />
                 <span>Insurance Verification</span>
              </h2>
              <p className="text-gray-500 text-xs mb-8">Real-time eligibility check via integrated payer gateways.</p>
              
              <form onSubmit={handleVerifyPolicy} className="space-y-6">
                 <div className="space-y-4">
                    <div>
                       <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Select Payer Agency</label>
                       <select 
                         required
                         className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 uppercase font-bold text-xs"
                         onChange={(e) => setVerifyData({...verifyData, payer: e.target.value})}
                       >
                         {payers.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                       </select>
                    </div>
                    <div>
                       <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Member Policy / RID Number</label>
                       <input 
                         required
                         type="text" 
                         className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 uppercase font-bold tracking-widest"
                         placeholder="e.g. POL-99881223"
                         onChange={(e) => setVerifyData({...verifyData, policyId: e.target.value})}
                       />
                    </div>
                 </div>

                 <div className="flex space-x-4 pt-4">
                    <button type="button" onClick={() => setShowVerifyModal(false)} className="flex-1 py-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] hover:text-white transition-all">Cancel</button>
                    <button type="submit" className="flex-2 bg-blue-600 text-white py-4 rounded-xl font-black uppercase tracking-[0.3em] text-[10px] hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20">
                        Run Direct Inquiry
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </Layout>
  );
};

export default Insurance;
