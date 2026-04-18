import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTable, addToDB } from '../utils/db';
import { Plus, User, Clock, ChevronRight, CheckCircle2, Calendar } from 'lucide-react';
import Swal from 'sweetalert2';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [showModal, setShowModal] = useState(false);
  
  const [newAppt, setNewAppt] = useState({
    patientName: '',
    doctorId: '',
    date: '',
    time: ''
  });

  useEffect(() => {
    setAppointments(getTable('appointments'));
    setDoctors(getTable('doctors'));
  }, []);

  const handleBook = (e) => {
    e.preventDefault();
    const doctor = doctors.find(d => d.id === parseInt(newAppt.doctorId));
    const fullAppt = {
      ...newAppt,
      doctorName: doctor ? doctor.name : 'Unknown',
      status: 'Confirmed',
      token: `T-${Math.floor(Math.random() * 900) + 100}`
    };
    
    addToDB('appointments', fullAppt);
    setAppointments(getTable('appointments'));
    setShowModal(false);
    
    Swal.fire({
      title: 'Success!',
      text: `Appointment booked with token: ${fullAppt.token}`,
      icon: 'success',
      background: '#141414',
      color: '#fff',
      confirmButtonColor: '#D4AF37'
    });
  };

  return (
    <Layout activeId="appointments">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Appointment Management</h1>
          <p className="text-gray-500 text-sm mt-1">Manage scheduling and healthcare provider slots.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center space-x-2 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black px-6 py-3 rounded-xl font-bold hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all active:scale-95"
        >
          <Plus className="w-5 h-5" />
          <span>Book Appointment</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {appointments.length === 0 ? (
          <div className="glass-panel p-20 flex flex-col items-center justify-center text-center opacity-50">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-4">
              <Calendar className="w-10 h-10 text-gray-400" />
            </div>
            <p className="text-gray-400 font-medium italic">No appointments booked today.</p>
          </div>
        ) : (
          appointments.map((appt) => (
            <div key={appt.id} className="glass-panel p-6 flex items-center justify-between group hover:border-[#D4AF37]/30 transition-all">
              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37]/10 transition-colors">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white uppercase tracking-tight">{appt.patientName}</h3>
                  <div className="flex items-center text-gray-500 text-sm mt-1 space-x-4">
                    <span className="flex items-center space-x-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{appt.time} • {appt.date}</span>
                    </span>
                    <span className="text-gray-700">|</span>
                    <span className="text-[#D4AF37]/80 font-medium">Dr. {appt.doctorName}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-8">
                <div className="text-right">
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Token No</p>
                  <p className="text-xl font-black text-white tracking-widest">{appt.token}</p>
                </div>
                <div className="flex items-center space-x-2 px-4 py-1.5 rounded-full bg-green-500/10 text-green-500 border border-green-500/20">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">{appt.status}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Booking Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="glass-panel w-full max-w-lg p-8 shadow-2xl relative">
            <h2 className="text-2xl font-black text-white mb-6 uppercase tracking-tight">New Appointment</h2>
            <form onSubmit={handleBook} className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Patient Full Name</label>
                  <input 
                    required
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                    placeholder="e.g. Alexander Pierce"
                    onChange={(e) => setNewAppt({...newAppt, patientName: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Select Physician</label>
                    <select 
                      required
                      className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                      onChange={(e) => setNewAppt({...newAppt, doctorId: e.target.value})}
                    >
                      <option value="">Choose Doctor</option>
                      {doctors.map(d => <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Service Slot</label>
                    <input 
                      required
                      type="time" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                      onChange={(e) => setNewAppt({...newAppt, time: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Appointment Date</label>
                  <input 
                    required
                    type="date" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                    onChange={(e) => setNewAppt({...newAppt, date: e.target.value})}
                  />
                </div>
              </div>

              <div className="flex space-x-4 pt-4">
                <button 
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-6 py-3 rounded-xl font-bold text-gray-400 hover:bg-white/5 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black px-6 py-3 rounded-xl font-bold hover:opacity-90 transition-all font-black uppercase tracking-widest"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Appointments;
