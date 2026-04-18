import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB, saveDB, getDB } from '../utils/db';
import { CreditCard, DollarSign, Receipt, Search, Printer, Filter, CheckCircle, ChevronRight, Tag, ShieldCheck } from 'lucide-react';
import Swal from 'sweetalert2';

const Billing = () => {
  const [bills, setBills] = useState([]);
  const [selectedBill, setSelectedBill] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('Cash');

  useEffect(() => {
    const db = getDB();
    if (!db.billing) {
      db.billing = [
        { id: 1, patientName: 'Alexander Pierce', uhid: 'UHID-2023-1102', type: 'OP Consultation', amount: 50.00, status: 'Unpaid', date: '2023-10-18' },
        { id: 2, patientName: 'Sarah Jenkins', uhid: 'UHID-2023-4491', type: 'Pharmacy Order', amount: 125.50, status: 'Paid', date: '2023-10-17' },
        { id: 3, patientName: 'John Mcclane', uhid: 'UHID-2023-007', type: 'IP Surgery', amount: 2450.00, status: 'Unpaid', date: '2023-10-16' },
      ];
      saveDB(db);
    }
    setBills(db.billing);
  }, []);

  const handleProcessPayment = () => {
    const db = getDB();
    const idx = db.billing.findIndex(b => b.id === selectedBill.id);
    if (idx !== -1) {
      db.billing[idx].status = 'Paid';
      db.billing[idx].paymentMethod = paymentMethod;
      db.billing[idx].transactionId = `TXN-${Math.floor(Math.random() * 1000000)}`;
      saveDB(db);
      setBills([...db.billing]);
    }

    Swal.fire({
      title: 'Payment Successful',
      html: `Receipt generated for <b class="text-[#D4AF37]">$${selectedBill.amount.toFixed(2)}</b>`,
      icon: 'success',
      background: '#141414',
      color: '#fff',
      confirmButtonColor: '#D4AF37'
    });
    
    setShowPaymentModal(false);
    setSelectedBill(null);
  };

  return (
    <Layout activeId="billing">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Billing & Revenue</h1>
          <p className="text-gray-500 text-sm mt-1">Manage consolidated invoices, insurance claims, and payments.</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="glass-panel px-6 py-2.5 flex items-center space-x-3">
             <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center text-green-500">
               <DollarSign className="w-4 h-4" />
             </div>
             <div>
               <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">Total Revenue (Today)</p>
               <p className="text-lg font-black text-white">$12,450.00</p>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Billing Filters */}
        <div className="lg:col-span-1 space-y-6">
           <div className="glass-panel p-6 space-y-6">
              <h3 className="text-xs font-black text-[#D4AF37] uppercase tracking-widest">Revenue Streams</h3>
              <div className="space-y-2">
                {['General Billing', 'Insurance Claims', 'Refunds & Returns', 'Expense Tracking'].map(item => (
                  <button key={item} className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all ${item === 'General Billing' ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                    {item}
                  </button>
                ))}
              </div>
           </div>

           <div className="glass-panel p-6 border-[#D4AF37]/10">
              <div className="flex items-center space-x-3 mb-4">
                  <ShieldCheck className="w-5 h-5 text-blue-500" />
                  <h3 className="text-[10px] font-black text-white uppercase tracking-widest">Insurance Partners</h3>
              </div>
              <p className="text-[11px] text-gray-500 leading-relaxed italic">All connected insurance providers are online for real-time eligibility verification.</p>
           </div>
        </div>

        {/* Invoices List */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-sm font-bold text-white uppercase tracking-widest flex items-center space-x-2">
              <Receipt className="w-4 h-4 text-[#D4AF37]" />
              <span>Pending Invoices</span>
            </h2>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
                <input type="text" placeholder="Search bill..." className="bg-white/5 border border-white/10 rounded-lg py-1.5 pl-9 pr-3 text-[10px] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]" />
              </div>
              <button className="p-1.5 bg-white/5 border border-white/10 rounded-lg text-gray-500 hover:text-white transition-all"><Filter className="w-3.5 h-3.5"/></button>
            </div>
          </div>

          <div className="space-y-4">
            {bills.map((b) => (
              <div key={b.id} className="glass-panel p-6 flex items-center justify-between group hover:border-[#D4AF37]/30 transition-all">
                <div className="flex items-center space-x-8">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-[#D4AF37]">
                    <Receipt className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{b.date}</p>
                    <h3 className="text-sm font-black text-white uppercase">{b.patientName}</h3>
                    <p className="text-[10px] text-[#D4AF37] font-bold uppercase tracking-widest">{b.type}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-12">
                   <div className="text-right">
                      <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Amount Due</p>
                      <p className="text-xl font-black text-white tracking-widest">${b.amount.toFixed(2)}</p>
                   </div>
                   <div className="flex items-center space-x-4">
                      {b.status === 'Unpaid' ? (
                        <button 
                          onClick={() => { setSelectedBill(b); setShowPaymentModal(true); }}
                          className="px-6 py-2.5 rounded-xl bg-[#D4AF37] text-black font-black text-[10px] uppercase tracking-widest hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-[#D4AF37]/10"
                        >
                          Process Payment
                        </button>
                      ) : (
                        <div className="flex flex-col items-end">
                          <span className="px-4 py-1 rounded-full bg-green-500/10 text-green-500 border border-green-500/20 text-[9px] font-black uppercase tracking-widest">
                            {b.status}
                          </span>
                          <button className="flex items-center space-x-1 text-[9px] text-gray-600 mt-2 font-bold hover:text-white transition-all">
                             <Printer className="w-3 h-3" /> <span>Reprint Invoice</span>
                          </button>
                        </div>
                      )}
                      <button className="p-2.5 rounded-xl text-gray-600 hover:text-white transition-all">
                         <ChevronRight className="w-5 h-5"/>
                      </button>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Payment Processing Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
           <div className="glass-panel w-full max-w-lg p-10 shadow-2xl relative">
              <div className="flex items-center justify-between mb-8">
                 <h2 className="text-2xl font-black text-white uppercase tracking-tight">Process Payment</h2>
                 <Receipt className="w-6 h-6 text-[#D4AF37]" />
              </div>

              <div className="space-y-8">
                 <div className="p-6 bg-white/[0.02] rounded-2xl border border-white/5">
                    <div className="flex justify-between items-center mb-4">
                       <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Invoicing For</span>
                       <span className="text-xs font-black text-white">{selectedBill?.patientName}</span>
                    </div>
                    <div className="flex justify-between items-center">
                       <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Total Payable</span>
                       <span className="text-2xl font-black text-[#D4AF37] tracking-widest">${selectedBill?.amount.toFixed(2)}</span>
                    </div>
                 </div>

                 <div className="space-y-4">
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest px-2">Select Method</label>
                    <div className="grid grid-cols-2 gap-4">
                       {['Cash', 'Credit Card', 'Insurance Card', 'Bank Transfer'].map(method => (
                         <button 
                           key={method}
                           onClick={() => setPaymentMethod(method)}
                           className={`p-4 rounded-xl border flex items-center space-x-3 transition-all ${paymentMethod === method ? 'bg-[#D4AF37] text-black border-white shadow-lg shadow-[#D4AF37]/10' : 'bg-white/5 border-white/5 text-gray-400 hover:text-white hover:bg-white/10'}`}
                         >
                           {method === 'Cash' && <DollarSign className="w-4 h-4" />}
                           {method === 'Credit Card' && <CreditCard className="w-4 h-4" />}
                           {method === 'Insurance Card' && <ShieldCheck className="w-4 h-4" />}
                           {method === 'Bank Transfer' && <ChevronRight className="w-4 h-4" />}
                           <span className="text-[10px] font-black uppercase tracking-widest">{method}</span>
                         </button>
                       ))}
                    </div>
                 </div>

                 <div className="flex space-x-4">
                    <button onClick={() => setShowPaymentModal(false)} className="flex-1 py-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] hover:text-white transition-all">Discard</button>
                    <button onClick={handleProcessPayment} className="flex-2 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black py-4 rounded-xl font-black uppercase tracking-[0.3em] text-[10px] hover:opacity-90 active:scale-95 transition-all shadow-xl shadow-[#D4AF37]/10">
                        Authorize Transaction
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}
    </Layout>
  );
};

export default Billing;
