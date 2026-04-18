import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import PatientForm from './components/PatientForm';
import { usePatient } from './hooks/usePatient';
import { ArrowLeft, UserPlus } from 'lucide-react';
import Swal from 'sweetalert2';

const PatientCreate = () => {
  const navigate = useNavigate();
  const { addPatient, loading } = usePatient();

  const generateUHID = () => {
    const year = new Date().getFullYear();
    const ts = Date.now().toString().slice(-4);
    const random = Math.floor(Math.random() * 100);
    return `MED-${year}-${ts}${random}`;
  };

  const handleCreate = async (formData) => {
    try {
      const uhid = generateUHID();
      const patientData = {
        ...formData,
        uhid,
        name: `${formData.firstName} ${formData.lastName}`,
        lastVisit: 'Initial Registration',
      };

      await addPatient(patientData);

      Swal.fire({
        title: 'Registry Created',
        html: `Patient UHID Generated: <b class="text-[#D4AF37]">${uhid}</b>`,
        icon: 'success',
        background: '#141414',
        color: '#fff',
        confirmButtonColor: '#D4AF37'
      }).then(() => navigate('/patients'));
    } catch (err) {
      Swal.fire('Error', 'Failed to synchronize registry node.', 'error');
    }
  };

  return (
    <Layout activeId="patients">
      <div className="max-w-9xl mx-auto py-10 space-y-12">

        <div className="flex items-center space-x-6">
          <button
            onClick={() => navigate('/patients')}
            className="p-4 rounded-2xl bg-white/5 border border-white/5 text-gray-500 hover:text-white transition-all group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <h1 className="text-4xl font-black text-white uppercase tracking-tighter leading-none mb-1">
              New Admissions <span className="text-[#D4AF37]">Entry</span>
            </h1>
            <p className="text-gray-600 text-[10px] font-black uppercase tracking-[0.4em]">Initialize Longitudinal Medical Profile</p>
          </div>
        </div>

        <div className="glass-panel p-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent"></div>
          <PatientForm onSubmit={handleCreate} loading={loading} />
        </div>

      </div>
    </Layout>
  );
};

export default PatientCreate;
