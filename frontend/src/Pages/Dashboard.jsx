import React from 'react';
import Layout from '../components/Layout';
import { Calendar, Users, Activity, DollarSign, TrendingUp, ChevronRight } from 'lucide-react';

const Dashboard = () => {
  return (
    <Layout activeId="dashboard">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">System Overview</h1>
          <p className="text-gray-500 text-sm mt-1">Real-time health informatics and facility performance metrics.</p>
        </div>
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
           <span className="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-[#D4AF37] bg-[#D4AF37]/10">
              Live Feed Active
           </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Today's Appointments", value: '24', trend: '+12%', icon: Calendar, color: 'text-blue-500' },
          { label: 'New Patients', value: '18', trend: '+5%', icon: Users, color: 'text-green-500' },
          { label: 'Lab Reports Pending', value: '09', trend: '-2%', icon: Activity, color: 'text-orange-500' },
          { label: 'Revenue (Today)', value: '$ 1,250', trend: '+18%', icon: DollarSign, color: 'text-[#D4AF37]' },
        ].map((stat, idx) => (
          <div key={idx} className="glass-panel p-8 group hover:border-[#D4AF37]/30 transition-all">
            <div className="flex justify-between items-start mb-6">
               <div className={`p-4 rounded-2xl bg-white/5 ${stat.color} group-hover:scale-110 transition-transform`}>
                  <stat.icon className="w-6 h-6" />
               </div>
               <span className={`text-[10px] font-black ${stat.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>{stat.trend}</span>
            </div>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-3xl font-black text-white mt-1 leading-none">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-panel p-10 h-96 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xs font-black text-white uppercase tracking-widest">Appointment Utilization</h3>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <div className="flex-1 flex items-end space-x-6">
             {[30, 45, 35, 60, 40, 75, 55].map((h, i) => (
               <div key={i} className="flex-1 bg-white/5 rounded-t-xl relative group">
                  <div className="absolute bottom-0 w-full bg-[#D4AF37]/20 group-hover:bg-[#D4AF37]/40 transition-all duration-500" style={{ height: `${h}%` }}></div>
               </div>
             ))}
          </div>
          <div className="flex justify-between pt-6 text-[10px] font-bold text-gray-600 uppercase tracking-tighter">
             <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
          </div>
        </div>

        <div className="glass-panel p-10 space-y-8">
          <h3 className="text-xs font-black text-white uppercase tracking-widest border-b border-white/5 pb-4">Critical Actions</h3>
          <div className="space-y-4">
            {['Register New Patient', 'Book Appointment', 'LIMS Result Entry', 'Pharmacy POS'].map((link) => (
              <button key={link} className="w-full flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5 hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/5 transition-all group">
                <span className="text-[11px] font-black text-gray-400 group-hover:text-white uppercase tracking-widest">{link}</span>
                <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-[#D4AF37] transition-all" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
