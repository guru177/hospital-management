import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB, saveDB, getDB } from '../utils/db';
import { Users, Calendar, Banknote, ClipboardList, Search, UserPlus, Fingerprint, Mail, Phone, ChevronRight, FileText } from 'lucide-react';
import Swal from 'sweetalert2';

const HRManagement = () => {
  const [employees, setEmployees] = useState([]);
  const [roster, setRoster] = useState([]);
  const [activeTab, setActiveTab] = useState('directory'); // 'directory', 'roster', 'payroll'

  useEffect(() => {
    const db = getDB();
    if (!db.employees) {
      db.employees = [
        { id: 1, name: 'Dr. Gregory House', role: 'Chief of Medicine', dept: 'Diagnostics', status: 'Active', email: 'house@medas.com' },
        { id: 2, name: 'Nurse Joy', role: 'Head Nurse', dept: 'Pediatrics', status: 'Active', email: 'joy@medas.com' },
        { id: 3, name: 'Admin Sarah', role: 'HR Manager', dept: 'Administration', status: 'On Leave', email: 'sarah@medas.com' },
      ];
      db.shift_roster = [
        { day: 'Monday', morning: 'Dr. House', evening: 'Dr. Wilson', night: 'Dr. Chase' },
        { day: 'Tuesday', morning: 'Dr. Cameron', evening: 'Dr. House', night: 'Dr. Foreman' },
      ];
      saveDB(db);
    }
    setEmployees(db.employees);
    setRoster(db.shift_roster);
  }, []);

  const handleGeneratePayslip = (emp) => {
    Swal.fire({
      title: 'Generate Payslip',
      html: `Creating October 2023 payroll for <b>${emp.name}</b>...`,
      timer: 1500,
      background: '#141414',
      color: '#fff',
      didOpen: () => Swal.showLoading(),
    }).then(() => {
      Swal.fire({
        title: 'Payslip Ready',
        text: 'The payslip has been generated and sent to employee portal.',
        icon: 'success',
        background: '#141414',
        color: '#fff',
        confirmButtonColor: '#D4AF37'
      });
    });
  };

  return (
    <Layout activeId="hr">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">HR & Payroll Excellence</h1>
          <p className="text-gray-500 text-sm mt-1">Staff management, shift rostering, and automated payroll systems.</p>
        </div>
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
          {[
            { id: 'directory', label: 'Directory', icon: Users },
            { id: 'roster', label: 'Shift Roster', icon: Calendar },
            { id: 'payroll', label: 'Payroll', icon: Banknote },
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

      {activeTab === 'directory' && (
        <div className="space-y-6">
           <div className="flex items-center justify-between px-2">
              <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center space-x-2">
                 <ClipboardList className="w-4 h-4 text-[#D4AF37]" />
                 <span>Employee Database</span>
              </h3>
              <div className="flex items-center space-x-4">
                 <div className="relative w-72">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input type="text" placeholder="Search Staff..." className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-12 pr-4 text-[10px] text-white outline-none focus:ring-1 focus:ring-[#D4AF37]" />
                 </div>
                 <button className="bg-[#D4AF37] text-black px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:opacity-90 transition-all">
                    <UserPlus className="w-4 h-4 inline-block mr-2" /> Add Staff
                 </button>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {employees.map((emp) => (
                <div key={emp.id} className="glass-panel p-8 relative overflow-hidden group hover:border-[#D4AF37]/50 transition-all">
                   <div className="flex items-center space-x-5 mb-8">
                      <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-[#D4AF37] font-black text-xl italic border border-white/10 group-hover:bg-[#D4AF37]/10 transition-all">
                         {emp.name.charAt(4)}
                      </div>
                      <div>
                         <h3 className="text-lg font-black text-white uppercase leading-none">{emp.name}</h3>
                         <p className="text-[10px] font-bold text-gray-500 uppercase mt-1 tracking-widest">{emp.role}</p>
                      </div>
                   </div>
                   
                   <div className="space-y-3 mb-8">
                      <div className="flex items-center space-x-3 text-xs text-gray-400 group-hover:text-gray-200 transition-colors">
                         <Mail className="w-3.5 h-3.5" /> <span>{emp.email}</span>
                      </div>
                      <div className="flex items-center space-x-3 text-xs text-gray-400">
                         <Phone className="w-3.5 h-3.5" /> <span>+1 555-MEDAS</span>
                      </div>
                   </div>

                   <div className="flex items-center justify-between pt-6 border-t border-white/5">
                      <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${emp.status === 'Active' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-orange-500/10 text-orange-500 border-orange-500/20'}`}>{emp.status}</span>
                      <button className="text-gray-500 hover:text-white transition-all"><ChevronRight className="w-5 h-5"/></button>
                   </div>
                </div>
              ))}
           </div>
        </div>
      )}

      {activeTab === 'roster' && (
        <div className="glass-panel overflow-hidden">
           <div className="p-8 border-b border-white/5 bg-white/[0.01]">
              <h3 className="text-xs font-black text-white uppercase tracking-widest">Medical Staff Shifting</h3>
           </div>
           <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 text-gray-500 text-[10px] font-black uppercase tracking-widest">
                  <th className="px-8 py-6">Day</th>
                  <th className="px-8 py-6">Morning (08AM - 04PM)</th>
                  <th className="px-8 py-6">Evening (04PM - 12AM)</th>
                  <th className="px-8 py-6">Night (12AM - 08AM)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                 {roster.map((r, i) => (
                    <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                       <td className="px-8 py-6 font-black text-white uppercase text-sm tracking-tight">{r.day}</td>
                       <td className="px-8 py-6 text-xs text-gray-400 font-bold uppercase tracking-widest">{r.morning}</td>
                       <td className="px-8 py-6 text-xs text-gray-400 font-bold uppercase tracking-widest">{r.evening}</td>
                       <td className="px-8 py-6 text-xs text-[#D4AF37] font-black uppercase tracking-widest">{r.night}</td>
                    </tr>
                 ))}
              </tbody>
           </table>
        </div>
      )}

      {activeTab === 'payroll' && (
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
               <h3 className="text-xs font-black text-white uppercase tracking-widest px-2">Select Staff for Payroll Processing</h3>
               <div className="space-y-4">
                  {employees.map(emp => (
                    <div key={emp.id} className="glass-panel p-6 flex items-center justify-between group hover:border-[#D4AF37]/30 transition-all">
                       <div className="flex items-center space-x-6">
                          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-[#D4AF37]">
                             <Fingerprint className="w-6 h-6" />
                          </div>
                          <div>
                             <p className="text-sm font-black text-white uppercase">{emp.name}</p>
                             <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Base Salary: $ 8,500.00</p>
                          </div>
                       </div>
                       <button 
                         onClick={() => handleGeneratePayslip(emp)}
                         className="px-6 py-2.5 rounded-xl border border-[#D4AF37]/30 text-[#D4AF37] text-[9px] font-black uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-all"
                       >
                          Analyze & Pay
                       </button>
                    </div>
                  ))}
               </div>
            </div>

            <div className="space-y-6">
               <div className="glass-panel p-8 space-y-8">
                  <h3 className="text-xs font-black text-white uppercase tracking-widest border-b border-white/5 pb-4">Payroll Insights</h3>
                  <div className="space-y-6">
                     <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Total Monthly Liability</p>
                        <p className="text-2xl font-black text-white">$ 1.28M</p>
                     </div>
                     <div className="flex items-center space-x-3 text-xs text-gray-500 italic">
                        <FileText className="w-4 h-4 text-[#D4AF37]" />
                        <span>Next automated run in 12 days.</span>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      )}
    </Layout>
  );
};

export default HRManagement;
