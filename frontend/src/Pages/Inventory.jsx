import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB, saveDB, getDB } from '../utils/db';
import { Box, Plus, Search, ArrowRightLeft, AlertCircle, TrendingDown, History, ShoppingBag, Truck } from 'lucide-react';
import Swal from 'sweetalert2';

const Inventory = () => {
  const [stock, setStock] = useState([]);
  const [activeStore, setActiveStore] = useState('Central Store');
  const [showGRNModal, setShowGRNModal] = useState(false);
  
  const [grnData, setGrnData] = useState({
    itemName: '',
    quantity: '',
    supplier: '',
    batch: '',
  });

  useEffect(() => {
    const db = getDB();
    if (!db.global_inventory) {
      db.global_inventory = [
        { id: 1, name: 'Surgical Gloves (M)', store: 'Central Store', stock: 1200, unit: 'Pairs', minLevel: 200 },
        { id: 2, name: 'IV Cannula 22G', store: 'Central Store', stock: 85, unit: 'Units', minLevel: 100 },
        { id: 3, name: 'Normal Saline 500ml', store: 'Pharmacy Store', stock: 340, unit: 'Bottles', minLevel: 50 },
        { id: 4, name: 'Lab Reagent Kit A', store: 'Lab Store', stock: 5, unit: 'Kits', minLevel: 10 },
      ];
      saveDB(db);
    }
    setStock(db.global_inventory);
  }, []);

  const handleGRNSave = (e) => {
    e.preventDefault();
    const db = getDB();
    const existingIdx = db.global_inventory.findIndex(i => i.name === grnData.itemName && i.store === activeStore);
    
    if (existingIdx !== -1) {
      db.global_inventory[existingIdx].stock += parseInt(grnData.quantity);
    } else {
      db.global_inventory.push({
        id: Date.now(),
        name: grnData.itemName,
        store: activeStore,
        stock: parseInt(grnData.quantity),
        unit: 'Units',
        minLevel: 10
      });
    }
    
    saveDB(db);
    setStock(db.global_inventory);
    setShowGRNModal(false);

    Swal.fire({
      title: 'Inventory Updated',
      text: `GRN recorded. Stock levels updated for ${grnData.itemName}.`,
      icon: 'success',
      background: '#141414',
      color: '#fff',
      confirmButtonColor: '#D4AF37'
    });
  };

  const currentStoreInventory = stock.filter(s => s.store === activeStore);

  return (
    <Layout activeId="inventory">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Inventory Management</h1>
          <p className="text-gray-500 text-sm mt-1">Multi-store stock tracking, procurement, and indent management.</p>
        </div>
        <div className="flex space-x-3">
           <button className="flex items-center space-x-2 bg-white/5 border border-white/10 px-6 py-3 rounded-xl font-bold text-gray-400 hover:text-white transition-all text-xs uppercase tracking-widest">
              <ArrowRightLeft className="w-4 h-4" />
              <span>Internal Indent</span>
           </button>
           <button 
              onClick={() => setShowGRNModal(true)}
              className="flex items-center space-x-2 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black px-6 py-3 rounded-xl font-bold hover:opacity-90 transition-all text-xs uppercase tracking-widest shadow-lg shadow-[#D4AF37]/10"
           >
              <Plus className="w-5 h-5" />
              <span>Record GRN</span>
           </button>
        </div>
      </div>

      <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10 w-fit mb-10">
        {['Central Store', 'Pharmacy Store', 'Lab Store'].map(store => (
          <button 
            key={store}
            onClick={() => setActiveStore(store)}
            className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeStore === store ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20' : 'text-gray-500 hover:text-white'}`}
          >
            {store}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
           <div className="glass-panel overflow-hidden">
             <div className="p-6 border-b border-white/5 bg-white/[0.01] flex items-center justify-between">
                <div className="relative w-96">
                   <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                   <input type="text" placeholder="Search stock items..." className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-12 pr-4 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#D4AF37]" />
                </div>
                <div className="flex items-center space-x-4">
                   <span className="text-[10px] font-bold text-gray-700 uppercase tracking-widest">Showing: {currentStoreInventory.length} Items</span>
                </div>
             </div>

             <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10">
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Item Description</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Store Location</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Current balance</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Status</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {currentStoreInventory.map((item) => (
                    <tr key={item.id} className="hover:bg-white/[0.02] transition-colors group">
                      <td className="px-8 py-6">
                        <div className="flex items-center space-x-4">
                           <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-500 group-hover:text-[#D4AF37] transition-all">
                              <Box className="w-5 h-5" />
                           </div>
                           <p className="text-sm font-black text-white uppercase tracking-tight">{item.name}</p>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-xs text-gray-500 uppercase font-bold tracking-widest">{item.store}</td>
                      <td className="px-8 py-6">
                         <p className={`text-sm font-black ${item.stock <= item.minLevel ? 'text-red-500' : 'text-white'}`}>{item.stock} {item.unit}</p>
                      </td>
                      <td className="px-8 py-6">
                         {item.stock <= item.minLevel ? (
                            <span className="px-3 py-1 bg-red-500/10 text-red-500 border border-red-500/20 text-[9px] font-black uppercase tracking-widest rounded-full flex items-center w-fit space-x-1">
                               <AlertCircle className="w-3 h-3" />
                               <span>Low Stock</span>
                            </span>
                         ) : (
                            <span className="px-3 py-1 bg-green-500/10 text-green-500 border border-green-500/20 text-[9px] font-black uppercase tracking-widest rounded-full flex items-center w-fit space-x-1">
                               <CheckCircle className="w-3 h-3" />
                               <span>Sufficient</span>
                            </span>
                         )}
                      </td>
                      <td className="px-8 py-6">
                         <button className="text-gray-600 hover:text-white transition-all"><History className="w-4 h-4"/></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
             </table>
           </div>
        </div>

        {/* Inventory Sidebar Stats */}
        <div className="space-y-6">
            <div className="glass-panel p-8 space-y-8">
               <h3 className="text-xs font-black text-white uppercase tracking-widest border-b border-white/5 pb-4">Procurement Status</h3>
               <div className="space-y-6">
                  {[
                    { label: 'Pending Indents', value: '08', icon: ShoppingBag, color: 'text-[#D4AF37]' },
                    { label: 'Expected GRN', value: '03', icon: Truck, color: 'text-blue-500' },
                    { label: 'Valuation Gap', value: 'High', icon: TrendingDown, color: 'text-red-500' },
                  ].map((stat, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                       <div className="flex items-center space-x-3">
                          <stat.icon className={`w-4 h-4 ${stat.color}`} />
                          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.label}</span>
                       </div>
                       <span className="text-[10px] font-black text-white uppercase">{stat.value}</span>
                    </div>
                  ))}
               </div>
               <button className="w-full py-4 text-[10px] font-black uppercase tracking-[0.3em] bg-white/5 text-gray-400 rounded-xl hover:text-white transition-all border border-white/5">
                  Audit Summary
               </button>
            </div>
        </div>
      </div>

      {/* GRN Entry Modal */}
      {showGRNModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
           <div className="glass-panel w-full max-w-xl p-10 shadow-2xl relative border-[#D4AF37]/10">
              <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">Purchase / GRN Entry</h2>
              <p className="text-gray-500 text-xs mb-8">Record received goods to update store inventory levels.</p>
              
              <form onSubmit={handleGRNSave} className="space-y-6">
                 <div className="space-y-4">
                    <div>
                       <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Item Name (SKU)</label>
                       <input 
                         required
                         type="text" 
                         className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 uppercase font-bold"
                         placeholder="Enter Item Name"
                         onChange={(e) => setGrnData({...grnData, itemName: e.target.value})}
                       />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div>
                          <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Quantity Received</label>
                          <input 
                            required
                            type="number" 
                            className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none"
                            onChange={(e) => setGrnData({...grnData, quantity: e.target.value})}
                          />
                       </div>
                       <div>
                          <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Batch / Lot No.</label>
                          <input 
                            required
                            type="text" 
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none"
                            onChange={(e) => setGrnData({...grnData, batch: e.target.value})}
                          />
                       </div>
                    </div>
                    <div>
                       <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Supplier / Vendor</label>
                       <input 
                         required
                         type="text" 
                         className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none"
                         placeholder="Select Supplier"
                         onChange={(e) => setGrnData({...grnData, supplier: e.target.value})}
                       />
                    </div>
                 </div>

                 <div className="flex space-x-4 pt-4">
                    <button type="button" onClick={() => setShowGRNModal(false)} className="flex-1 py-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] hover:text-white transition-all">Discard</button>
                    <button type="submit" className="flex-2 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black py-4 rounded-xl font-black uppercase tracking-[0.3em] text-[10px] hover:opacity-90 active:scale-95 transition-all shadow-xl shadow-[#D4AF37]/10">
                        Finalize GRN
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </Layout>
  );
};

export default Inventory;
