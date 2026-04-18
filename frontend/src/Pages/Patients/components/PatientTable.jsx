import React from 'react';
import { Eye, Edit2, Trash2, Activity, User, ShieldCheck } from 'lucide-react';

const PatientTable = ({ patients, onEdit, onDelete, onView }) => {
  return (
    <div className="glass-panel overflow-hidden border-[#D4AF37]/5 shadow-2xl">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-white/[0.02] border-b border-white/5">
            <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Clinical Identity</th>
            <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Contact Node</th>
            <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Security/Status</th>
            <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Coverage</th>
            <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] text-right">Lifecycle</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {patients.length === 0 ? (
            <tr>
              <td colSpan="5" className="px-8 py-24 text-center">
                <Activity className="w-12 h-12 text-white/5 mx-auto mb-4" />
                <p className="text-gray-600 font-bold uppercase tracking-widest text-[10px] italic">No active clinical records synchronized.</p>
              </td>
            </tr>
          ) : (
            patients.map((p) => (
              <tr key={p.id} className="hover:bg-[#D4AF37]/[0.02] transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/5 border border-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] group-hover:scale-110 transition-transform overflow-hidden relative shadow-lg shadow-black/40">
                      {p.picture ? <img src={p.picture} className="w-full h-full object-cover" /> : <User className="w-6 h-6" />}
                      <div className="absolute inset-0 bg-[#D4AF37]/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-[#D4AF37] uppercase tracking-widest mb-0.5">{p.uhid}</p>
                      <p className="text-sm font-black text-white uppercase tracking-tight group-hover:text-[#D4AF37] transition-colors">{p.name}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <p className="text-xs font-bold text-gray-300 mb-1">{p.mobile || p.phone}</p>
                  <p className="text-[10px] text-gray-600 font-medium truncate max-w-[150px]">{p.email || 'NO_EMAIL_NODE'}</p>
                </td>
                <td className="px-8 py-6">
                  <div className="flex flex-col space-y-2">
                    <div className="flex items-center space-x-3">
                      <span className="text-[10px] font-black text-gray-500 uppercase tracking-tighter">{p.sex} • {p.age}Y</span>
                      <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest border ${p.status === 'Active' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-red-500/10 text-red-500 border-red-500/20'}`}>
                        {p.status}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  {p.insuranceProvider ? (
                    <div className="flex items-center space-x-2 text-blue-500">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span className="text-[10px] font-black uppercase tracking-widest">{p.insuranceProvider}</span>
                    </div>
                  ) : (
                    <span className="text-[10px] font-bold text-gray-700 uppercase tracking-widest italic">Self Paid</span>
                  )}
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                    <button
                      onClick={() => onView(p.uhid)}
                      className="p-2.5 rounded-xl bg-white/5 text-gray-500 hover:text-white hover:bg-[#D4AF37]/20 transition-all"
                      title="View Timeline"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onEdit(p.uhid)}
                      className="p-2.5 rounded-xl bg-white/5 text-gray-500 hover:text-white hover:bg-blue-500/20 transition-all"
                      title="Edit Bio Node"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(p.id, p.name)}
                      className="p-2.5 rounded-xl bg-white/5 text-gray-500 hover:text-white hover:bg-red-500/20 transition-all"
                      title="Purge Record"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PatientTable;
