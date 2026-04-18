import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB, saveDB, getDB } from '../utils/db';
import { BarChart3, PieChart, LineChart, TrendingUp, Download, Eye, Calendar, Filter, Users, Activity, DollarSign, BedDouble } from 'lucide-react';
import Swal from 'sweetalert2';

const MISReports = () => {
  const [activeReport, setActiveReport] = useState('executive'); // 'executive', 'operational', 'financial'

  const handleExport = (format) => {
    Swal.fire({
      title: 'Generating Report',
      html: `Preparing ${format} document for the management board...`,
      timer: 2000,
      background: '#141414',
      color: '#fff',
      didOpen: () => Swal.showLoading(),
    }).then(() => {
      Swal.fire({
        title: 'Export Complete',
        text: `Report exported as ${format} successfully.`,
        icon: 'success',
        background: '#141414',
        color: '#fff',
        confirmButtonColor: '#D4AF37'
      });
    });
  };

  return (
    <Layout activeId="mis">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Executive Intelligence (MIS)</h1>
          <p className="text-gray-500 text-sm mt-1">Consolidated management reports, operational KPIs, and financial auditing.</p>
        </div>
        <div className="flex space-x-3">
           <button onClick={() => handleExport('PDF')} className="flex items-center space-x-2 bg-white/5 border border-white/10 px-6 py-3 rounded-2xl font-black text-gray-400 hover:text-white transition-all text-[10px] uppercase tracking-[0.2em]">
              <Download className="w-4 h-4" />
              <span>Export PDF</span>
           </button>
           <button onClick={() => handleExport('Excel')} className="flex items-center space-x-2 bg-[#D4AF37] text-black px-6 py-3 rounded-2xl font-black hover:opacity-90 transition-all text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-[#D4AF37]/10">
              <Download className="w-4 h-4" />
              <span>Export XLSX</span>
           </button>
        </div>
      </div>

      <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10 w-fit mb-10">
        {[
          { id: 'executive', label: 'Executive Dashboard', icon: BarChart3 },
          { id: 'operational', label: 'Operational Metrics', icon: Activity },
          { id: 'financial', label: 'Financial Audit', icon: DollarSign },
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveReport(tab.id)}
            className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center space-x-2 ${activeReport === tab.id ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20' : 'text-gray-500 hover:text-white'}`}
          >
            <tab.icon className="w-4 h-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {activeReport === 'executive' && (
        <div className="space-y-10">
           {/* Top KPIs */}
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Patient Census', value: '412', trend: '+5.4%', icon: Users, color: 'text-blue-500' },
                { label: 'Bed Occupancy', value: '82%', trend: '+12.1%', icon: BedDouble, color: 'text-orange-500' },
                { label: 'Average Bill', value: '$ 1,420', trend: '-2.0%', icon: DollarSign, color: 'text-green-500' },
                { label: 'Wait Time (Avg)', value: '18m', trend: '-4m', icon: Activity, color: 'text-red-500' },
              ].map((kpi, idx) => (
                <div key={idx} className="glass-panel p-8 group hover:border-[#D4AF37]/30 transition-all">
                   <div className="flex justify-between items-start mb-6">
                      <div className={`p-4 rounded-2xl bg-white/5 ${kpi.color}`}>
                         <kpi.icon className="w-6 h-6" />
                      </div>
                      <span className={`text-[10px] font-black ${kpi.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>{kpi.trend}</span>
                   </div>
                   <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{kpi.label}</p>
                   <p className="text-3xl font-black text-white mt-1 leading-none">{kpi.value}</p>
                </div>
              ))}
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="glass-panel p-10 h-80 flex flex-col justify-between border-[#D4AF37]/10">
                 <div className="flex justify-between items-center mb-8">
                    <h3 className="text-xs font-black text-white uppercase tracking-widest">Revenue by Department</h3>
                    <TrendingUp className="w-5 h-5 text-green-500" />
                 </div>
                 <div className="flex-1 flex items-end space-x-4">
                    {[45, 78, 56, 92, 43, 67, 85].map((h, i) => (
                      <div key={i} className="flex-1 bg-white/5 rounded-t-xl relative group overflow-hidden">
                         <div className="absolute bottom-0 w-full bg-gradient-to-t from-[#D4AF37] to-[#B8860B] transition-all duration-700" style={{ height: `${h}%` }}></div>
                         <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 text-[9px] font-black text-white">$ {h}k</div>
                      </div>
                    ))}
                 </div>
                 <div className="flex justify-between pt-6 text-[10px] font-bold text-gray-600 uppercase tracking-tighter">
                    <span>OPD</span><span>IPD</span><span>PHM</span><span>LAB</span><span>RAD</span><span>PHY</span><span>OT</span>
                 </div>
              </div>

              <div className="glass-panel p-10 h-80 flex flex-col justify-between">
                 <div className="flex justify-between items-center mb-8">
                    <h3 className="text-xs font-black text-white uppercase tracking-widest">Occupancy Heatmap</h3>
                    <PieChart className="w-5 h-5 text-blue-500" />
                 </div>
                 <div className="flex-1 grid grid-cols-4 grid-rows-4 gap-4">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <div key={i} className={`rounded-lg ${i % 3 === 0 ? 'bg-[#D4AF37]/60' : i % 5 === 0 ? 'bg-white/5' : 'bg-[#D4AF37]/20'} border border-white/5 transition-all hover:scale-105 cursor-pointer`}></div>
                    ))}
                 </div>
                 <p className="text-[9px] text-gray-500 font-bold uppercase text-center mt-6 italic">Visual representation of floor-wise bed utilization across all wings.</p>
              </div>
           </div>
        </div>
      )}

      {activeReport !== 'executive' && (
         <div className="h-96 glass-panel flex flex-col items-center justify-center space-y-6 opacity-40 grayscale">
            <LineChart className="w-20 h-20 text-gray-500" />
            <div className="text-center">
               <h3 className="text-xl font-black text-white uppercase tracking-tight">Report Rendering Engine</h3>
               <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mt-2">Connecting to Data Warehouse...</p>
            </div>
            <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
               <div className="w-1/3 h-full bg-[#D4AF37] animate-pulse"></div>
            </div>
         </div>
      )}
    </Layout>
  );
};

export default MISReports;
