import React from 'react';
import Sidebar from './Sidebar';
import { Bell, Search } from 'lucide-react';

const Layout = ({ children, activeId }) => {
  return (
    <div className="flex h-screen bg-[#0F0F0F] text-white">
      <div className="print:hidden h-full">
        <Sidebar activeId={activeId} />
      </div>
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="print:hidden h-20 bg-[#111] border-b border-white/5 flex items-center justify-between px-10">
          <div className="relative w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search patients, doctors, or records..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-2.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30 transition-all font-medium"
            />
          </div>

          <div className="flex items-center space-x-6">
            <button className="relative p-2.5 rounded-xl bg-white/5 text-gray-400 hover:text-white transition-all">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-[#D4AF37] rounded-full border-2 border-[#111]"></span>
            </button>
            
            <div className="h-8 w-px bg-white/10"></div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-xs font-bold gold-gradient uppercase tracking-widest">Facility</p>
                <p className="text-sm font-bold text-white">City Central Clinic</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-10 custom-scrollbar">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
