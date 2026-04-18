import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB, saveDB, getDB } from '../utils/db';
import { Pill, Search, ShoppingCart, AlertTriangle, Printer, Plus, Minus, Trash2, Tag } from 'lucide-react';
import Swal from 'sweetalert2';

const Pharmacy = () => {
  const [inventory, setInventory] = useState([]);
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('inventory'); // 'inventory' or 'pos'

  useEffect(() => {
    const db = getDB();
    if (!db.inventory || db.inventory.length === 0) {
      db.inventory = [
        { id: 1, name: 'Paracetamol 500mg', category: 'Analgesics', stock: 450, price: 1.50, expiry: '2025-10-12', batch: 'B-998' },
        { id: 2, name: 'Amoxicillin 250mg', category: 'Antibiotics', stock: 12, price: 5.00, expiry: '2024-05-20', batch: 'B-102' },
        { id: 3, name: 'Metformin 850mg', category: 'Antidiabetic', stock: 120, price: 3.20, expiry: '2025-01-15', batch: 'B-443' },
        { id: 4, name: 'Atorvastatin 20mg', category: 'Statins', stock: 8, price: 12.00, expiry: '2023-12-30', batch: 'B-005' },
      ];
      saveDB(db);
    }
    setInventory(db.inventory);
  }, []);

  const addToCart = (item) => {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
      setCart(cart.map(c => c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(c => c.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart(cart.map(c => {
      if (c.id === id) {
        const newQty = Math.max(1, c.quantity + delta);
        return { ...c, quantity: newQty };
      }
      return c;
    }));
  };

  const handleCheckout = () => {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // In real app, update inventory stock here
    const db = getDB();
    cart.forEach(cartItem => {
      const invIdx = db.inventory.findIndex(i => i.id === cartItem.id);
      if (invIdx !== -1) {
        db.inventory[invIdx].stock -= cartItem.quantity;
      }
    });
    saveDB(db);
    setInventory(db.inventory);

    Swal.fire({
      title: 'Transaction Complete',
      html: `Invoice generated for <b class="text-[#D4AF37]">$${total.toFixed(2)}</b>`,
      icon: 'success',
      background: '#141414',
      color: '#fff',
      confirmButtonColor: '#D4AF37'
    });
    setCart([]);
  };

  const filteredInventory = inventory.filter(i => 
    i.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    i.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout activeId="pharmacy">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Pharmacy Management</h1>
          <p className="text-gray-500 text-sm mt-1">Inventory control, POS billing, and medication fulfillment.</p>
        </div>
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
          <button 
            onClick={() => setActiveTab('inventory')}
            className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'inventory' ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20' : 'text-gray-500 hover:text-white'}`}
          >
            Inventory
          </button>
          <button 
                onClick={() => setActiveTab('pos')}
            className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'pos' ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20' : 'text-gray-500 hover:text-white'}`}
          >
            POS Billing
          </button>
        </div>
      </div>

      {activeTab === 'inventory' ? (
        <div className="space-y-8">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'Total Items', value: inventory.length, icon: Pill, color: 'text-blue-500' },
              { label: 'Low Stock Alerts', value: inventory.filter(i => i.stock < 10).length, icon: AlertTriangle, color: 'text-red-500' },
              { label: 'Expiring Soon', value: '2', icon: Clock, color: 'text-yellow-500' },
            ].map((stat, idx) => (
              <div key={idx} className="glass-panel p-6 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{stat.label}</p>
                  <p className={`text-2xl font-black mt-1 ${stat.color}`}>{stat.value}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            ))}
          </div>

          {/* Inventory Table */}
          <div className="glass-panel overflow-hidden">
            <div className="p-6 border-b border-white/5 flex items-center justify-between max-w-md">
              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input 
                  type="text" 
                  placeholder="Filter inventory..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-12 pr-4 text-xs focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Medication & Batch</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Category</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Stock Level</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Expiry</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Unit Price</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredInventory.map((i) => (
                  <tr key={i.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-8 py-6">
                      <p className="text-sm font-bold text-white uppercase">{i.name}</p>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Batch: {i.batch}</p>
                    </td>
                    <td className="px-8 py-6">
                      <span className="px-3 py-1 bg-white/5 rounded-lg text-[10px] font-bold text-gray-400 border border-white/5 uppercase tracking-wider">
                        {i.category}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-2">
                        <span className={`text-sm font-black ${i.stock < 10 ? 'text-red-500' : 'text-green-500'}`}>{i.stock} Units</span>
                        {i.stock < 10 && <AlertTriangle className="w-3.5 h-3.5 text-red-500" />}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                        <p className={`text-xs font-medium ${new Date(i.expiry) < new Date() ? 'text-red-400' : 'text-gray-400'}`}>{i.expiry}</p>
                    </td>
                    <td className="px-8 py-6">
                      <p className="text-sm font-black text-[#D4AF37]">${i.price.toFixed(2)}</p>
                    </td>
                    <td className="px-8 py-6">
                      <button className="text-gray-600 hover:text-white transition-all">
                        <Plus className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* POS Interface */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-250px)]">
          {/* Product Search */}
          <div className="lg:col-span-8 space-y-6">
            <div className="glass-panel p-6">
              <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input 
                  type="text" 
                  placeholder="Search medication..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {filteredInventory.map((item) => (
                  <button 
                    key={item.id}
                    onClick={() => addToCart(item)}
                    disabled={item.stock === 0}
                    className="glass-panel p-4 text-left transition-all hover:border-[#D4AF37]/50 group disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <Pill className="w-5 h-5 text-[#D4AF37]" />
                      <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">${item.price.toFixed(2)}</span>
                    </div>
                    <p className="text-xs font-black text-white uppercase truncate">{item.name}</p>
                    <p className="text-[10px] text-gray-500 mt-1 uppercase font-bold tracking-widest">{item.stock} in stock</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Cart / Billing */}
          <div className="lg:col-span-4 glass-panel flex flex-col">
            <div className="p-6 border-b border-white/5 bg-white/[0.02] flex items-center space-x-3">
              <ShoppingCart className="w-5 h-5 text-[#D4AF37]" />
              <h3 className="text-xs font-black text-white uppercase tracking-[0.2em]">Transaction Order</h3>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center opacity-20 text-center">
                  <Plus className="w-10 h-10 mb-4" />
                  <p className="text-[10px] font-black uppercase tracking-widest">No items selected</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="p-4 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-white uppercase truncate w-32">{item.name}</p>
                      <p className="text-[10px] text-[#D4AF37] font-black mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center bg-black/40 rounded-lg p-1 border border-white/10">
                        <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-[#D4AF37] transition-all"><Minus className="w-3 h-3"/></button>
                        <span className="px-2 text-xs font-black text-white">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-[#D4AF37] transition-all"><Plus className="w-3 h-3"/></button>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-gray-600 hover:text-red-500 transition-all"><Trash2 className="w-4 h-4"/></button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 bg-white/[0.02] border-t border-white/5 space-y-4">
              <div className="flex justify-between items-center px-2">
                <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Subtotal</span>
                <span className="text-xl font-black text-white tracking-widest">
                  ${cart.reduce((sum, i) => sum + (i.price * i.quantity), 0).toFixed(2)}
                </span>
              </div>
              <button 
                onClick={handleCheckout}
                disabled={cart.length === 0}
                className="w-full bg-gradient-to-r from-[#D4AF37] to-[#B8860B] py-4 rounded-xl text-black font-black uppercase tracking-[0.2em] text-[11px] shadow-xl shadow-[#D4AF37]/10 hover:opacity-90 active:scale-95 transition-all disabled:opacity-10 disabled:grayscale"
              >
                Generate Final Bill
              </button>
              <button className="w-full py-3 rounded-xl border border-white/10 text-[9px] font-black text-gray-600 uppercase tracking-[0.3em] flex items-center justify-center space-x-2 hover:bg-white/5 transition-all">
                <Printer className="w-3.5 h-3.5" />
                <span>Print Last Receipt</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Pharmacy;
