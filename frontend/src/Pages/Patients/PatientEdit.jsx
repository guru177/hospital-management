import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../../components/Layout';
import PatientForm from './components/PatientForm';
import { usePatient } from './hooks/usePatient';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import Swal from 'sweetalert2';

const PatientEdit = () => {
  const { uhid } = useParams();
  const navigate = useNavigate();
  const { currentPatient, fetchPatientById, updatePatient, loading } = usePatient();

  useEffect(() => {
    fetchPatientById(uhid);
  }, [uhid, fetchPatientById]);

  const handleUpdate = async (formData) => {
    try {
      await updatePatient(uhid, formData);
      Swal.fire({
        title: 'Sync Successful',
        text: 'Patient profile has been synchronized with the master index.',
        icon: 'success',
        background: '#141414',
        color: '#fff',
        confirmButtonColor: '#D4AF37'
      }).then(() => navigate('/patients'));
    } catch (err) {
      Swal.fire('Error', 'Failed to synchronize clinical node.', 'error');
    }
  };

  if (!currentPatient && !loading) return null;

  return (
    <Layout activeId="patients">
      <div className="max-w-9xl mx-auto py-10 space-y-12">

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <button
              onClick={() => navigate('/patients')}
              className="p-4 rounded-2xl bg-white/5 border border-white/5 text-gray-500 hover:text-white transition-all group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </button>
            <div>
              <h1 className="text-4xl font-black text-white uppercase tracking-tighter leading-none mb-1">
                Edit Bio-Medical <span className="text-[#D4AF37]">Profile</span>
              </h1>
              <p className="text-gray-600 text-[10px] font-black uppercase tracking-[0.4em]">Modification of Registry Node: <span className="text-[#D4AF37]">{uhid}</span></p>
            </div>
          </div>

          {loading && (
            <div className="flex items-center space-x-3 text-[#D4AF37]">
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span className="text-[10px] font-black uppercase tracking-widest">Hydrating data...</span>
            </div>
          )}
        </div>

        <div className="glass-panel p-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent"></div>
          <PatientForm initialData={currentPatient} onSubmit={handleUpdate} isEditing={true} loading={loading} />
        </div>

      </div>
    </Layout>
  );
};

export default PatientEdit;
