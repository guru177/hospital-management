import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import PatientTable from './components/PatientTable';
import { usePatient } from './hooks/usePatient';
import { Search, Plus, Filter, Download, UserPlus, Fingerprint } from 'lucide-react';
import Swal from 'sweetalert2';

const PatientList = () => {
  const navigate = useNavigate();
  const { patients, loading, fetchPatients, removePatient } = usePatient();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  const filteredPatients = patients.filter(p =>
    p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.uhid?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.mobile?.includes(searchTerm)
  );

  const handleDelete = async (id, name) => {
    Swal.fire({
      title: 'De-register Patient?',
      text: `Purging ${name} from clinical index. This cannot be undone.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#1f2937',
      confirmButtonText: 'Confirm Purge',
      background: '#141414',
      color: '#fff'
    }).then((result) => {
      if (result.isConfirmed) {
        removePatient(id);
        Swal.fire({
          title: 'Purged',
          text: 'Clinical record removed.',
          icon: 'success',
          background: '#141414',
          color: '#fff'
        });
      }
    });
  };

  return (
    <Layout activeId="patients">
      <div className="space-y-10">

        {/* Header Module */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-5xl font-black text-white uppercase tracking-tighter leading-none">
              Patient <span className="text-[#D4AF37]">Registry</span>
            </h1>
            <div className="flex items-center space-x-3 text-gray-600 text-[10px] font-black uppercase tracking-[0.4em]">
              <Fingerprint className="w-3 h-3" />
              <span>Clinical Identity Index Management</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-4 rounded-2xl bg-white/5 border border-white/5 text-gray-500 hover:text-white transition-all">
              <Download className="w-5 h-5" />
            </button>
            <button
              onClick={() => navigate('/patient/registration')}
              className="bg-gradient-to-r from-[#D4AF37] via-[#F1D37E] to-[#B8860B] text-black px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center space-x-3 hover:shadow-[0_0_40px_rgba(212,175,55,0.3)] transition-all transform active:scale-95 shadow-xl"
            >
              <UserPlus className="w-4 h-4" />
              <span>New Registry Entry</span>
            </button>
          </div>
        </div>

        {/* Filters and Utilities */}
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="relative flex-1 group w-full">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-[#D4AF37] transition-colors" />
            <input
              className="w-full bg-[#111] border border-white/5 rounded-2xl pl-14 pr-8 py-5 text-white placeholder-gray-700 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/30 transition-all font-bold tracking-wide"
              placeholder="Search by Clinical ID, Full Name, or Verification No..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <button className="flex items-center space-x-3 px-8 py-5 bg-white/5 border border-white/5 rounded-2xl text-gray-500 font-bold uppercase tracking-widest text-[10px] hover:text-[#D4AF37] transition-all whitespace-nowrap">
            <Filter className="w-4 h-4" />
            <span>Advanced Filters</span>
          </button>
        </div>

        {/* Data Display Module */}
        {loading ? (
          <div className="py-24 text-center">
            <div className="w-12 h-12 border-4 border-[#D4AF37]/20 border-t-[#D4AF37] rounded-full animate-spin mx-auto mb-6"></div>
            <p className="text-gray-500 font-black uppercase tracking-[0.3em] text-[10px]">Accessing Database Nodes...</p>
          </div>
        ) : (
          <PatientTable
            patients={filteredPatients}
            onView={(uhid) => navigate(`/patient/profile/${uhid}`)}
            onEdit={(uhid) => navigate(`/patient/edit/${uhid}`)}
            onDelete={handleDelete}
          />
        )}

      </div>
    </Layout>
  );
};

export default PatientList;
