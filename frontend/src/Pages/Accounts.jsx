import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB, saveDB, getDB } from '../utils/db';
import { Landmark, TrendingUp, TrendingDown, FileText, Search, CreditCard, PieChart, ArrowUpRight, ArrowDownRight, Plus } from 'lucide-react';
import Swal from 'sweetalert2';

const Accounts = () => {
  const [balance, setBalance] = useState({ revenue: 450000, expense: 210000, profit: 240000 });
  const [transactions, setTransactions] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'ledger', 'pl'

  useEffect(() => {
    const db = getDB();
    if (!db.transactions) {
      db.transactions = [
        { id: 1, type: 'Credit', note: 'OP Consultation Fees', amount: 12500.00, date: '2023-11-20', cat: 'Income' },
        { id: 2, type: 'Debit', note: 'Medical Supplies Procurement', amount: 5400.00, date: '2023-11-20', cat: 'Expense' },
        { id: 3, type: 'Credit', note: 'Insurance Settlement - AETNA', amount: 32000.00, date: '2023-11-19', cat: 'Income' },
        { id: 4, type: 'Debit', note: 'Staff Salaries - Oct', amount: 125000.00, date: '2023-11-01', cat: 'Payroll' },
      ];
      saveDB(db);
    }
    setTransactions(db.transactions);
  }, []);

  const handleJVEntry = () => {
    Swal.fire({
      title: 'New Journal Voucher',
      html: `
        <div class="text-left space-y-4">
           <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-2">Account Side</label>
                <select id="jv_side" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-xs outline-none">
                   <option>Debit (Dr)</option>
                   <option>Credit (Cr)</option>
                </select>
              </div>
              <div>
                <label class="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-2">Amount ($)</label>
                <input id="jv_amount" type="number" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-xs outline-none" />
              </div>
           </div>
           <div>
            <label class="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-2">Particulars / Note</label>
            <input id="jv_note" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-xs outline-none" />
           </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Authorize Voucher',
      confirmButtonColor: '#D4AF37',
      background: '#141414',
      color: '#fff',
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({ title: 'Voucher Posted', text: 'Transaction recorded in general ledger.', icon: 'success', background: '#141414', color: '#fff' });
      }
    });
  };

  return (
    <Layout activeId="accounts">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Financial Intelligence</h1>
          <p className="text-gray-500 text-sm mt-1">General ledger, expense control, and institutional profit analysis.</p>
        </div>
        <div className="flex space-x-3">
           <button onClick={handleJVEntry} className="flex items-center space-x-2 bg-white/5 border border-white/10 px-6 py-3 rounded-2xl font-black text-[#D4AF37] hover:bg-white/10 transition-all text-[10px] uppercase tracking-[0.2em]">
              <Plus className="w-4 h-4" />
              <span>Record Voucher</span>
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {[
          { label: 'Total Revenue', value: balance.revenue, icon: TrendingUp, color: 'text-green-500', trend: '+12%', sub: 'vs last month' },
          { label: 'Operating Expenses', value: balance.expense, icon: TrendingDown, color: 'text-red-500', trend: '-2%', sub: 'vs last month' },
          { label: 'Net Surplus', value: balance.profit, icon: PieChart, color: 'text-[#D4AF37]', trend: '+18.4%', sub: 'Target Achieved' },
        ].map((stat, idx) => (
          <div key={idx} className="glass-panel p-8 relative overflow-hidden group">
             <div className="flex justify-between items-start mb-6">
                <div className={`p-4 rounded-2xl bg-white/5 text-gray-500 group-hover:${stat.color} transition-all`}>
                   <stat.icon className="w-6 h-6" />
                </div>
                <div className="text-right">
                   <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">{stat.label}</p>
                   <p className="text-2xl font-black text-white mt-1">$ {stat.value.toLocaleString()}</p>
                </div>
             </div>
             <div className="flex items-center space-x-2">
                <span className={`text-[10px] font-black ${stat.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>{stat.trend}</span>
                <span className="text-[9px] font-bold text-gray-600 uppercase tracking-widest">{stat.sub}</span>
             </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Ledger Entries */}
        <div className="lg:col-span-8 space-y-6">
           <div className="flex items-center justify-between px-2">
              <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center space-x-2">
                 <Landmark className="w-4 h-4 text-[#D4AF37]" />
                 <span>Primary Ledger Activity</span>
              </h3>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
                <input type="text" placeholder="Filter transactions..." className="w-full bg-white/5 border border-white/10 rounded-lg py-1.5 pl-9 pr-3 text-[10px] text-white" />
              </div>
           </div>

           <div className="glass-panel overflow-hidden">
             <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10">
                    <th className="px-8 py-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Date / ID</th>
                    <th className="px-8 py-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Description</th>
                    <th className="px-8 py-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Category</th>
                    <th className="px-8 py-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {transactions.map((t) => (
                    <tr key={t.id} className="hover:bg-white/[0.02] transition-colors group">
                      <td className="px-8 py-6">
                        <p className="text-xs font-black text-white">{t.date}</p>
                        <p className="text-[9px] text-gray-600 font-bold uppercase mt-0.5">JV-{1000 + t.id}</p>
                      </td>
                      <td className="px-8 py-6">
                        <p className="text-sm font-bold text-gray-300 uppercase tracking-tight">{t.note}</p>
                      </td>
                      <td className="px-8 py-6">
                         <span className="px-3 py-1 bg-white/5 text-gray-500 border border-white/10 text-[9px] font-black uppercase tracking-widest rounded-lg">{t.cat}</span>
                      </td>
                      <td className="px-8 py-6 text-right">
                         <div className="flex items-center justify-end space-x-2">
                            <span className={`text-sm font-black ${t.type === 'Credit' ? 'text-green-500' : 'text-red-500'}`}>
                               {t.type === 'Credit' ? '+' : '-'} $ {t.amount.toFixed(2)}
                            </span>
                            {t.type === 'Credit' ? <ArrowUpRight className="w-3.5 h-3.5 text-green-500/50" /> : <ArrowDownRight className="w-3.5 h-3.5 text-red-500/50" />}
                         </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
             </table>
           </div>
        </div>

        {/* Account Assets Side */}
        <div className="lg:col-span-4 space-y-6">
           <div className="glass-panel p-8 space-y-8">
              <h3 className="text-xs font-black text-white uppercase tracking-widest border-b border-white/5 pb-4">Fixed Assets & Liquidity</h3>
              <div className="space-y-6">
                 {[
                   { label: 'Cash in Bank', value: '$ 124,500' },
                   { label: 'Op. Equipment Val.', value: '$ 2.8M' },
                   { label: 'Accounts Receivable', value: '$ 42,900', secondary: '30 Days' },
                 ].map((asset, idx) => (
                   <div key={idx} className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                      <span className="text-gray-500">{asset.label}</span>
                      <div className="text-right">
                         <p className="text-white">{asset.value}</p>
                         {asset.secondary && <p className="text-[8px] text-[#D4AF37] tracking-tighter">{asset.secondary}</p>}
                      </div>
                   </div>
                 ))}
              </div>
              <button className="w-full py-3 rounded-xl border border-white/10 text-[9px] font-black text-gray-600 uppercase tracking-[0.3em] hover:bg-white/5 transition-all">
                 Generate P&L Statement
              </button>
           </div>

           <div className="p-6 bg-[#D4AF37]/5 border border-[#D4AF37]/10 rounded-3xl">
              <div className="flex items-center space-x-3 mb-2">
                 <CreditCard className="w-4 h-4 text-[#D4AF37]" />
                 <p className="text-[10px] font-black text-white uppercase tracking-widest">Bank Integration</p>
              </div>
              <p className="text-[10px] text-gray-500 leading-relaxed italic">Last automated recon finished at 04:00 AM. 3 discrepancies resolved.</p>
           </div>
        </div>
      </div>
    </Layout>
  );
};

export default Accounts;
