import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB, saveDB, getDB } from '../utils/db';
import { Utensils, ShoppingCart, Search, Beef, Coffee, Apple, CheckCircle, Clock, AlertCircle, Trash2, Plus, Minus, Tag } from 'lucide-react';
import Swal from 'sweetalert2';

const Canteen = () => {
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState('pos'); // 'pos', 'diet-plans'
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const db = getDB();
    if (!db.canteen_menu) {
      db.canteen_menu = [
        { id: 1, name: 'Health Salad', category: 'Food', price: 8.50, calories: '240 kcal', stock: 50 },
        { id: 2, name: 'Oatmeal Porridge', category: 'Dietary', price: 4.00, calories: '180 kcal', stock: 100 },
        { id: 3, name: 'Fresh Orange Juice', category: 'Beverage', price: 3.50, calories: '120 kcal', stock: 30 },
        { id: 4, name: 'Grilled Chicken', category: 'Food', price: 12.00, calories: '450 kcal', stock: 25 },
        { id: 5, name: 'Green Tea', category: 'Beverage', price: 2.00, calories: '0 kcal', stock: 200 },
      ];
      saveDB(db);
    }
    setMenu(db.canteen_menu);
  }, []);

  const addToCart = (item) => {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
      setCart(cart.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const handleCheckout = () => {
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    Swal.fire({
      title: 'Order Placed',
      html: `Transaction successful for <b class="text-[#D4AF37]">$${total.toFixed(2)}</b>`,
      icon: 'success',
      background: '#141414',
      color: '#fff',
      confirmButtonColor: '#D4AF37'
    });
    setCart([]);
  };

  const filteredMenu = activeCategory === 'All' 
    ? menu 
    : menu.filter(m => m.category === activeCategory);

  return (
    <Layout activeId="canteen">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Canteen & Dietary</h1>
          <p className="text-gray-500 text-sm mt-1">Cafeteria POS, patient meal planning, and nutrition tracking.</p>
        </div>
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
          {[
            { id: 'pos', label: 'Point of Sale', icon: ShoppingCart },
            { id: 'diet-plans', label: 'Diet Plans', icon: ClipboardCheck },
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

      {activeTab === 'pos' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-250px)]">
          {/* Menu Selection */}
          <div className="lg:col-span-8 flex flex-col space-y-6">
             <div className="flex items-center space-x-4">
                {['All', 'Food', 'Beverage', 'Dietary'].map(cat => (
                  <button 
                    key={cat} 
                    onClick={() => setActiveCategory(cat)}
                    className={`px-6 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${activeCategory === cat ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-white'}`}
                  >
                    {cat}
                  </button>
                ))}
             </div>

             <div className="grid grid-cols-2 md:grid-cols-3 gap-6 overflow-y-auto custom-scrollbar pr-2">
                {filteredMenu.map((item) => (
                  <button 
                    key={item.id}
                    onClick={() => addToCart(item)}
                    className="glass-panel p-6 text-left group hover:border-[#D4AF37]/50 transition-all"
                  >
                    <div className="flex justify-between items-start mb-4">
                       <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#D4AF37] group-hover:scale-110 transition-transform">
                          {item.category === 'Food' ? <Beef className="w-5 h-5"/> : item.category === 'Beverage' ? <Coffee className="w-5 h-5"/> : <Apple className="w-5 h-5"/>}
                       </div>
                       <span className="text-xs font-black text-white">$ {item.price.toFixed(2)}</span>
                    </div>
                    <h3 className="text-sm font-black text-white uppercase tracking-tight">{item.name}</h3>
                    <p className="text-[10px] text-gray-500 font-bold uppercase mt-1">{item.calories}</p>
                  </button>
                ))}
             </div>
          </div>

          {/* Checkout Cart */}
          <div className="lg:col-span-4 glass-panel flex flex-col overflow-hidden">
             <div className="p-6 border-b border-white/5 bg-white/[0.02] flex items-center space-x-3">
                <ShoppingCart className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="text-xs font-black text-white uppercase tracking-widest">Order Summary</h3>
             </div>
             
             <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center opacity-20 text-center">
                    <Utensils className="w-12 h-12 mb-4" />
                    <p className="text-[10px] font-black uppercase tracking-widest leading-loose">Hungry? Select items<br/>to start a new bill</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between">
                       <div className="space-y-1">
                          <p className="text-xs font-bold text-white uppercase truncate w-32">{item.name}</p>
                          <p className="text-[10px] text-[#D4AF37] font-black tracking-widest">$ {(item.price * item.qty).toFixed(2)}</p>
                       </div>
                       <div className="flex items-center space-x-2">
                          <button onClick={() => setCart(cart.map(c => c.id === item.id ? {...c, qty: Math.max(1, c.qty - 1)} : c))} className="p-1 hover:text-white text-gray-600 transition-all"><Minus className="w-3.5 h-3.5"/></button>
                          <span className="text-xs font-black text-white w-4 text-center">{item.qty}</span>
                          <button onClick={() => setCart(cart.map(c => c.id === item.id ? {...c, qty: c.qty + 1} : c))} className="p-1 hover:text-white text-gray-600 transition-all"><Plus className="w-3.5 h-3.5"/></button>
                       </div>
                    </div>
                  ))
                )}
             </div>

             <div className="p-8 bg-white/[0.02] border-t border-white/5 space-y-6">
                <div className="flex justify-between items-center px-2">
                   <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Total Amount</span>
                   <span className="text-2xl font-black text-white tracking-widest">
                     $ {cart.reduce((sum, i) => sum + (i.price * i.qty), 0).toFixed(2)}
                   </span>
                </div>
                <button 
                  onClick={handleCheckout}
                  disabled={cart.length === 0}
                  className="w-full bg-[#D4AF37] py-4 rounded-xl text-black font-black uppercase tracking-[0.2em] text-[11px] shadow-xl shadow-[#D4AF37]/10 disabled:opacity-10 active:scale-95 transition-all"
                >
                  Pay & Generate KOT
                </button>
             </div>
          </div>
        </div>
      ) : (
        /* Patient Diet Plans */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 space-y-6">
              <h3 className="text-xs font-black text-white uppercase tracking-widest px-2">Clinical Diet Assignments</h3>
              <div className="space-y-4">
                 {[
                   { id: 1, patient: 'John Smith', uhid: 'UHID-9921', ward: 'Floor 2, CCU', diet: 'Soft / Cardiac Diet', restricted: 'Sodium, Caffeine', status: 'Served' },
                   { id: 2, patient: 'Jane Doe', uhid: 'UHID-8812', ward: 'Floor 1, GW', diet: 'Liquid Only', restricted: 'Solid Food', status: 'Pending' },
                 ].map((p) => (
                   <div key={p.id} className="glass-panel p-6 flex items-center justify-between group hover:border-[#D4AF37]/30 transition-all">
                      <div className="flex items-center space-x-6">
                         <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500">
                            <Utensils className="w-5 h-5" />
                         </div>
                         <div>
                            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">{p.uhid} • {p.ward}</p>
                            <h3 className="text-sm font-black text-white uppercase tracking-tight">{p.patient}</h3>
                            <p className="text-[10px] text-orange-500 font-black mt-1 uppercase tracking-widest">Plan: {p.diet}</p>
                         </div>
                      </div>
                      <div className="flex flex-col items-end">
                         <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${p.status === 'Served' ? 'text-green-500 bg-green-500/10 border-green-500/20' : 'text-blue-500 bg-blue-500/10 border-blue-500/20'}`}>
                            {p.status}
                         </span>
                         <span className="text-[9px] text-red-500 font-bold mt-2 uppercase tracking-widest flex items-center space-x-1">
                            <AlertCircle className="w-3 h-3" /> <span>NPO: {p.restricted}</span>
                         </span>
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="space-y-6">
              <div className="glass-panel p-8 space-y-8">
                <h3 className="text-xs font-black text-white uppercase tracking-widest border-b border-white/5 pb-4">Nutrition Insights</h3>
                <div className="space-y-6">
                   <div>
                      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-2">
                         <span className="text-gray-500">Caloric Accuracy</span>
                         <span className="text-white">98%</span>
                      </div>
                      <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                         <div className="w-[98%] h-full bg-[#D4AF37]"></div>
                      </div>
                   </div>
                   <div className="bg-red-500/5 p-4 rounded-xl border border-red-500/10 flex items-center space-x-3">
                      <AlertCircle className="w-5 h-5 text-red-500" />
                      <p className="text-[10px] text-gray-600 font-bold leading-tight uppercase tracking-tighter">4 Patients flagged for allergy cross-verification in Main Kitchen.</p>
                   </div>
                </div>
                <button className="w-full py-3 rounded-xl border border-white/10 text-[9px] font-black text-gray-600 uppercase tracking-[0.3em] hover:bg-white/5 transition-all">
                   View Pantry Inventory
                </button>
              </div>
           </div>
        </div>
      )}
    </Layout>
  );
};

export default Canteen;
