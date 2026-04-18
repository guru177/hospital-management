import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, Users, Activity, Bed, Info, Stethoscope, 
  Pill, FlaskConical, Microscope, Box, ShieldCheck, 
  FileBox, CreditCard, LayoutDashboard, Settings, HandHelping,
  AppWindow, Phone, BarChart3, Scissors, ClipboardCheck,
  ShieldAlert, BookOpen, Droplets, Utensils, Brush, Zap,
  ChevronDown, ChevronRight
} from 'lucide-react';

const moduleGroups = [
  {
    title: 'Core Services',
    items: [
      { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
      { id: 'appointments', name: 'Appointments', icon: Calendar, path: '/appointments' },
      { 
        id: 'patients', 
        name: 'Patient Management', 
        icon: Users, 
        path: '/patients',
        subItems: [
          { name: 'Register & Search', path: '/patients' },
          { name: 'Medical Timeline', path: '/mrd' },
          { name: 'Visit History', path: '/op' },
        ]
      },
    ]
  },
  {
    title: 'Clinical Operations',
    items: [
      { id: 'op', name: 'OP Management', icon: Activity, path: '/op' },
      { id: 'ip', name: 'IP Management', icon: Bed, path: '/ip' },
      { id: 'emergency', name: 'Emergency', icon: ShieldAlert, path: '/emergency' },
      { id: 'doctor-workbench', name: 'Doctor Workbench', icon: Stethoscope, path: '/doctor-workbench' },
      { id: 'nurse-workbench', name: 'Nurse Workbench', icon: ClipboardCheck, path: '/nurse-workbench' },
    ]
  },
  {
    title: 'Diagnostics & Pharmacy',
    items: [
      { id: 'pharmacy', name: 'Pharmacy (POS)', icon: Pill, path: '/pharmacy' },
      { id: 'lab', name: 'Laboratory (LIMS)', icon: FlaskConical, path: '/lab' },
      { id: 'radiology', name: 'Radiology (RIS)', icon: Microscope, path: '/radiology' },
    ]
  },
  {
    title: 'Support & Specialized',
    items: [
      { id: 'ot', name: 'Theater (OT)', icon: Scissors, path: '/ot' },
      { id: 'blood-bank', name: 'Blood Bank', icon: Droplets, path: '/blood-bank' },
      { id: 'mrd', name: 'MRD', icon: FileBox, path: '/mrd' },
      { id: 'canteen', name: 'Canteen', icon: Utensils, path: '/canteen' },
      { id: 'housekeeping', name: 'Housekeeping', icon: Brush, path: '/housekeeping' },
    ]
  },
  {
    title: 'Logistics & Admin',
    items: [
      { id: 'inventory', name: 'Inventory Management', icon: Box, path: '/inventory' },
      { id: 'biomedical', name: 'Biomedical Eng', icon: Settings, path: '/biomedical' },
      { id: 'insurance', name: 'Insurance Lifecycle', icon: ShieldCheck, path: '/insurance' },
      { id: 'billing', name: 'Billing Management', icon: CreditCard, path: '/billing' },
      { id: 'ward', name: 'Ward/Bed Management', icon: Bed, path: '/ward' },
    ]
  },
  {
    title: 'Management & HR',
    items: [
      { id: 'hr', name: 'HR & Payroll', icon: Users, path: '/hr' },
      { id: 'accounts', name: 'Financial Accounting', icon: FileBox, path: '/accounts' },
      { id: 'mis', name: 'MIS Reports', icon: BarChart3, path: '/mis' },
    ]
  }
];

const Sidebar = ({ activeId }) => {
  const [openMenus, setOpenMenus] = useState(['patients']);

  const toggleMenu = (id) => {
    setOpenMenus(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  return (
    <aside className="w-72 bg-[#141414] border-r border-white/10 flex flex-col h-screen overflow-y-auto custom-scrollbar">
      <div className="p-8 pb-4">
        <h1 className="text-2xl font-black gold-gradient tracking-tight">MEDAS HIMS</h1>
      </div>
      
      <div className="flex-1 px-4 py-6 space-y-8">
        {moduleGroups.map((group) => (
          <div key={group.title}>
            <h3 className="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-4">
              {group.title}
            </h3>
            <div className="space-y-1">
              {group.items.map((item) => (
                <div key={item.id}>
                  {item.subItems ? (
                    <div>
                      <button
                        onClick={() => toggleMenu(item.id)}
                        className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl transition-all duration-200 group ${
                          activeId === item.id || openMenus.includes(item.id)
                            ? 'bg-[#D4AF37]/5 text-[#D4AF37]' 
                            : 'text-gray-400 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <item.icon className={`w-5 h-5 ${activeId === item.id ? 'text-[#D4AF37]' : 'text-gray-500 group-hover:text-white'}`} />
                          <span className="text-sm font-semibold">{item.name}</span>
                        </div>
                        {openMenus.includes(item.id) ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                      </button>
                      
                      {openMenus.includes(item.id) && (
                        <div className="mt-1 ml-9 space-y-1">
                          {item.subItems.map(sub => (
                            <Link
                              key={sub.path}
                              to={sub.path}
                              className="block px-4 py-2 text-[11px] font-bold text-gray-500 hover:text-[#D4AF37] transition-all uppercase tracking-widest"
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      to={item.path}
                      className={`flex items-center space-x-3 px-4 py-2.5 rounded-xl transition-all duration-200 group ${
                        activeId === item.id 
                          ? 'bg-[#D4AF37]/10 text-[#D4AF37] shadow-[inset_0_0_20px_rgba(212,175,55,0.05)]' 
                          : 'text-gray-400 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <item.icon className={`w-5 h-5 ${activeId === item.id ? 'text-[#D4AF37]' : 'text-gray-500 group-hover:text-white'}`} />
                      <span className="text-sm font-semibold">{item.name}</span>
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 border-t border-white/10 bg-[#111]">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#D4AF37] to-[#F1D37E] flex items-center justify-center text-black font-bold">
            AD
          </div>
          <div>
            <p className="text-sm font-bold text-white">Administrator</p>
            <p className="text-[10px] text-gray-500 font-medium">System Operator</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
