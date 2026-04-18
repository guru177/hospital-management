import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { getTable } from '../../utils/db';
import { usePatient } from './hooks/usePatient';
import { 
  Shield, User, Phone, Mail, MapPin, 
  AlertCircle, Activity, Calendar, FileText, 
  Download, Heart, ShieldCheck, Beaker, Pill, ArrowLeft, Fingerprint,
  Users, Plus, Printer, FilePlus
} from 'lucide-react';
import DocumentUploadModal from '../../components/DocumentUploadModal';
import ClinicalSummaryPrint from './components/ClinicalSummaryPrint';
import { patientApi } from './services/patientApi';

const PatientProfile = () => {
  const { uhid } = useParams();
  const navigate = useNavigate();
  const { currentPatient, fetchPatientById, loading } = usePatient();
  const [activeTab, setActiveTab] = useState('summary');
  const [visits, setVisits] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const fetchDocuments = async () => {
    const response = await patientApi.getPatientDocuments(uhid);
    setDocuments(response.data.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt)));
  };

  useEffect(() => {
    fetchPatientById(uhid);
    const allVisits = getTable('visits');
    const pVisits = allVisits.filter(v => v.patientUhid === uhid);
    setVisits(pVisits.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    fetchDocuments();
  }, [uhid, fetchPatientById]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) return (
     <Layout activeId="patients">
        <div className="h-[60vh] flex flex-col items-center justify-center space-y-4">
           <div className="w-16 h-16 border-4 border-[#D4AF37]/20 border-t-[#D4AF37] rounded-full animate-spin"></div>
           <p className="text-gray-500 font-black uppercase tracking-[0.4em] text-[10px]">Accessing clinical node...</p>
        </div>
     </Layout>
  );

  if (!currentPatient) return null;

  const tabs = [
    { id: 'summary', label: 'Clinical Summary', icon: Activity },
    { id: 'timeline', label: 'Visit History', icon: Calendar },
    { id: 'insurance', label: 'Coverage Node', icon: ShieldCheck },
    { id: 'documents', label: 'Archived Docs', icon: FileText }
  ];

  return (
    <Layout activeId="patients">
      <div className="space-y-8 print:bg-white print:text-black min-h-screen">
        
        {/* Main Screen Content - Hidden during Print */}
        <div className="print:hidden space-y-8">
           {/* Navigation & Actions */}
           <div className="flex items-center justify-between">
           <div className="flex items-center space-x-6">
              <button 
                onClick={() => navigate('/patients')}
                className="p-4 rounded-2xl bg-white/5 border border-white/5 text-gray-500 hover:text-white transition-all group"
              >
                 <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </button>
              <div>
                 <h1 className="text-3xl font-black text-white uppercase tracking-tighter mb-1">
                    {currentPatient.name}
                 </h1>
                 <p className="text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.3em]">Patient Clinical ID: {uhid}</p>
              </div>
           </div>
           
           <div className="flex items-center space-x-4">
              <button 
                onClick={handlePrint}
                className="p-4 rounded-xl bg-white/5 border border-white/5 text-gray-500 hover:text-[#D4AF37] transition-all group"
                title="Print Clinical Summary"
              >
                 <Printer className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </button>
              <button 
                onClick={() => navigate(`/patient/edit/${uhid}`)}
                className="px-6 py-3 rounded-xl bg-white/5 border border-white/5 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white hover:bg-white/10 transition-all"
              >
                 Modify Bio Node
              </button>
              <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black text-xs font-black uppercase tracking-widest hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all transform active:scale-95 shadow-xl">
                 Clinical Discharge
              </button>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
           
           {/* LEFT: Quick Stats Card */}
           <div className="lg:col-span-1 space-y-6">
              <div className="glass-panel p-8 text-center relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-20 h-20 bg-[#D4AF37]/5 rounded-bl-full"></div>
                 <div className="w-24 h-24 rounded-3xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] mx-auto mb-6 shadow-2xl relative overflow-hidden">
                    {currentPatient.picture ? <img src={currentPatient.picture} className="w-full h-full object-cover" alt="Profile" /> : <User className="w-10 h-10" />}
                 </div>
                 <h2 className="text-2xl font-black text-white uppercase tracking-tight leading-tight">{currentPatient.name}</h2>
                 <p className="text-sm font-bold text-gray-500 mt-3">{currentPatient.age}Y • {currentPatient.maritalStatus} • {currentPatient.sex}</p>
                 
                 <div className="mt-10 pt-10 border-t border-white/5 space-y-7 text-left">
                    <div className="flex items-center space-x-5 text-gray-400 group/item">
                       <Phone className="w-6 h-6 text-gray-700 group-hover/item:text-[#D4AF37] transition-colors" />
                       <div className="flex flex-col">
                          <span className="text-sm font-black text-white tracking-widest">{currentPatient.mobile}</span>
                          <span className="text-[10px] font-black uppercase text-gray-600 tracking-widest mt-0.5">Mobile Registry</span>
                       </div>
                    </div>
                    <div className="flex items-center space-x-5 text-gray-400 group/item">
                       <Mail className="w-6 h-6 text-gray-700 group-hover/item:text-[#D4AF37] transition-colors" />
                       <div className="flex flex-col">
                          <span className="text-sm font-black text-white tracking-tight truncate max-w-[200px]">{currentPatient.email || 'N/A'}</span>
                          <span className="text-[10px] font-black uppercase text-gray-600 tracking-widest mt-0.5">Secure Email Node</span>
                       </div>
                    </div>
                    <div className="flex items-start space-x-5 text-gray-400 group/item">
                       <MapPin className="w-6 h-6 text-gray-700 mt-1 group-hover/item:text-[#D4AF37] transition-colors" />
                       <div className="flex flex-col">
                          <span className="text-sm font-black text-white leading-relaxed">{currentPatient.address || 'Address pending index'}</span>
                          <span className="text-[10px] font-black uppercase text-gray-600 tracking-widest mt-1">Residential Archive</span>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="glass-panel p-8 border-red-500/10 bg-red-500/[0.02]">
                 <h4 className="text-[11px] font-black text-red-500 uppercase tracking-[0.4em] mb-6 flex items-center space-x-3">
                    <AlertCircle className="w-4 h-4" />
                    <span>Clinical Bio-Alerts</span>
                 </h4>
                 <div className="space-y-4">
                    <div className="p-5 bg-red-500/5 border border-red-500/10 rounded-2xl">
                       <p className="text-[10px] font-black text-red-500 uppercase tracking-widest mb-3 border-b border-red-500/10 pb-2">Drug / Food Allergies</p>
                       <p className="text-sm font-bold text-gray-300 leading-relaxed">{currentPatient.allergies || 'NO ADVERSE REACTIONS DETECTED'}</p>
                    </div>
                 </div>
              </div>
           </div>

           {/* RIGHT: Tabbed Content Area */}
           <div className="lg:col-span-3 space-y-8">
              
              {/* Tab Navigation */}
              <div className="flex items-center space-x-3 overflow-x-auto pb-6 scrollbar-none">
                 {tabs.map(tab => (
                    <button 
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center space-x-4 px-10 py-6 rounded-3xl font-black uppercase tracking-[0.2em] text-[11px] transition-all whitespace-nowrap border ${activeTab === tab.id ? 'bg-[#D4AF37] border-[#D4AF37] text-black shadow-[0_0_50px_rgba(212,175,55,0.3)]' : 'bg-white/5 border-white/5 text-gray-500 hover:text-white hover:bg-white/10'}`}
                    >
                       <tab.icon className="w-4 h-4" />
                       <span>{tab.label}</span>
                    </button>
                 ))}
              </div>

              {/* Tab Content Rendering */}
              <div className="min-h-[500px]">
                 {activeTab === 'summary' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                       
                       {/* Demographic Node */}
                       <div className="glass-panel p-10 space-y-8">
                           <h4 className="text-[11px] font-black text-[#D4AF37] uppercase tracking-[0.4em] flex items-center space-x-3 mb-2">
                             <User className="w-5 h-5" />
                             <span>Demographic Index</span>
                          </h4>
                          <div className="grid grid-cols-2 gap-y-10 gap-x-6">
                             <div>
                                <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em]">Date of Birth</p>
                                <p className="text-base font-black text-white mt-1 border-b border-white/5 pb-3">{currentPatient.dob || 'NA'}</p>
                             </div>
                             <div>
                                <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em]">Age Node</p>
                                <p className="text-base font-black text-white mt-1 border-b border-white/5 pb-3">{currentPatient.age} Solar Years</p>
                             </div>
                             <div>
                                <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em]">Biological Sex</p>
                                <p className="text-base font-black text-white mt-1 border-b border-white/5 pb-3">{currentPatient.sex || 'NA'}</p>
                             </div>
                             <div>
                                <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em]">Marital Status</p>
                                <p className="text-base font-black text-white mt-1 border-b border-white/5 pb-3">{currentPatient.maritalStatus || 'NA'}</p>
                             </div>
                          </div>
                       </div>

                       {/* Vitals Node */}
                       <div className="glass-panel p-10 space-y-8">
                          <h4 className="text-[11px] font-black text-[#D4AF37] uppercase tracking-[0.4em] flex items-center space-x-3 mb-2">
                             <Heart className="w-5 h-5 font-normal" />
                             <span>Clinical Vitals Snapshot</span>
                          </h4>
                          <div className="grid grid-cols-2 gap-6">
                             <div className="p-8 rounded-[2rem] bg-[#D4AF37]/5 border border-[#D4AF37]/10 flex flex-col justify-between">
                                <p className="text-[10px] font-black text-[#D4AF37] uppercase tracking-widest">Blood Type</p>
                                <p className="text-5xl font-black text-red-500 mt-3">{currentPatient.bloodGroup || 'O+'}</p>
                             </div>
                             <div className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/5">
                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Base BPM</p>
                                <p className="text-5xl font-black text-white mt-3">72 <span className="text-sm text-gray-600 font-bold tracking-tighter">AVG</span></p>
                             </div>
                          </div>
                       </div>

                       {/* Verification Node */}
                       <div className="glass-panel p-10 space-y-8">
                           <h4 className="text-[11px] font-black text-[#D4AF37] uppercase tracking-[0.4em] flex items-center space-x-3 mb-2">
                             <Fingerprint className="w-5 h-5" />
                             <span>Verification Node Details</span>
                          </h4>
                          <div className="space-y-8">
                             <div className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/5">
                                <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-2">Aadhaar / National ID Card</p>
                                <p className="text-2xl font-black text-white mt-2 tracking-[0.4em] font-mono leading-none">{currentPatient.aadhaarNumber || 'NOT SYNCHRONIZED'}</p>
                             </div>
                          </div>
                       </div>

                       {/* Emergency Lifecycle */}
                       <div className="glass-panel p-10 space-y-8 border-red-500/5">
                           <h4 className="text-[11px] font-black text-red-500 uppercase tracking-[0.4em] flex items-center space-x-3 mb-2">
                             <Users className="w-5 h-5" />
                             <span>Emergency Contact Registry</span>
                          </h4>
                          <div className="p-8 rounded-[2rem] bg-red-500/[0.02] border border-red-500/10 space-y-8">
                             <div>
                                <p className="text-[10px] font-black text-gray-700 uppercase tracking-widest">Contact Name</p>
                                <p className="text-xl font-black text-white mt-2">{currentPatient.emergencyName || 'UNDISCLOSED'}</p>
                             </div>
                             <div className="grid grid-cols-2 gap-6 pt-6 border-t border-red-500/5">
                                <div>
                                   <p className="text-[10px] font-black text-gray-700 uppercase tracking-widest">Relationship</p>
                                   <p className="text-sm font-black text-gray-400 mt-2 uppercase tracking-wider">{currentPatient.emergencyRelation || 'N/A'}</p>
                                </div>
                                <div>
                                   <p className="text-[10px] font-black text-gray-700 uppercase tracking-widest">Verification No</p>
                                   <p className="text-sm font-black text-gray-400 mt-2 tracking-widest">{currentPatient.emergencyPhone || 'UNAVAILABLE'}</p>
                                </div>
                             </div>
                          </div>
                       </div>
                    </div>
                 )}

                 {activeTab === 'timeline' && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                       {visits.length === 0 ? (
                          <div className="glass-panel p-32 text-center opacity-40">
                             <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-8">
                                <Calendar className="w-12 h-12 text-gray-600" />
                             </div>
                             <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-4">Timeline Void</h3>
                             <p className="text-[11px] font-black uppercase tracking-[0.4em] text-gray-500">No events found in clinical history</p>
                          </div>
                       ) : (
                          visits.map((visit) => (
                             <div key={visit.visitId} className="glass-panel p-10 flex items-center justify-between group hover:border-[#D4AF37]/30 transition-all">
                                <div className="flex items-center space-x-10">
                                   <div className="w-20 h-20 rounded-3xl bg-[#D4AF37]/5 flex items-center justify-center text-[#D4AF37] group-hover:scale-110 transition-transform shadow-2xl shadow-black/40">
                                      <Activity className="w-10 h-10" />
                                   </div>
                                   <div>
                                      <div className="flex items-center space-x-6 mb-3">
                                         <span className="text-base font-black text-white uppercase tracking-tight">{visit.type} ENCOUNTER</span>
                                         <span className="px-4 py-1.5 bg-green-500/10 text-green-500 text-[10px] font-black rounded-xl uppercase border border-green-500/20 shadow-lg shadow-green-500/10">{visit.visitId}</span>
                                      </div>
                                      <p className="text-xs font-bold text-gray-500 uppercase tracking-widest leading-loose">{visit.date} • CLINICAL FINDING: <span className="text-gray-300">{visit.diagnosis}</span></p>
                                   </div>
                                </div>
                                <button className="p-5 rounded-3xl bg-white/5 text-gray-600 hover:text-white hover:bg-white/10 transition-all group-hover:translate-x-1">
                                   <FileText className="w-6 h-6" />
                                </button>
                             </div>
                          ))
                       )}
                    </div>
                 )}

                 {activeTab === 'insurance' && (
                    <div className="glass-panel p-20 text-center animate-in fade-in slide-in-from-bottom-4 duration-500 border-blue-500/5">
                       <ShieldCheck className="w-24 h-24 text-blue-500 mx-auto mb-10 opacity-40" />
                       <h3 className="text-4xl font-black text-white uppercase tracking-tighter mb-6">Financial Coverage Registry</h3>
                       {currentPatient.insuranceProvider ? (
                          <div className="max-w-3xl mx-auto mt-12 p-12 rounded-[3.5rem] bg-blue-500/[0.03] border border-blue-500/10 backdrop-blur-3xl relative overflow-hidden">
                             <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/5 rounded-bl-[12rem]"></div>
                             <div className="space-y-12 text-left relative z-10">
                                <div>
                                   <p className="text-[11px] font-black text-blue-500 uppercase tracking-[0.4em] mb-3">Primary Provider Node</p>
                                   <p className="text-4xl font-black text-white tracking-tighter leading-none">{currentPatient.insuranceProvider}</p>
                                </div>
                                <div className="h-px bg-white/5 w-full"></div>
                                <div className="grid grid-cols-2 gap-12">
                                   <div>
                                      <p className="text-[11px] font-black text-blue-500 uppercase tracking-[0.4em] mb-3">Universal Policy ID</p>
                                      <p className="text-xl font-black text-white tracking-widest font-mono">{currentPatient.insurancePolicyNumber}</p>
                                   </div>
                                   <div>
                                      <p className="text-[11px] font-black text-blue-500 uppercase tracking-[0.4em] mb-3">Coverage Termination</p>
                                      <p className="text-xl font-black text-white tracking-tight">{currentPatient.insuranceValidity || 'LIFE COVERAGE'}</p>
                                   </div>
                                </div>
                             </div>
                          </div>
                       ) : (
                          <div className="max-w-xl mx-auto mt-12 p-12 border border-dashed border-white/5 rounded-[3.5rem]">
                             <p className="text-gray-600 font-bold uppercase tracking-[0.6em] text-[11px] leading-loose">No active insurance coverage indexed for this patient node. Reverting to Self-Paid protocol.</p>
                          </div>
                       )}
                    </div>
                 )}

                 {activeTab === 'documents' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                       {documents.length > 0 ? (
                         documents.map((doc, idx) => (
                          <div key={idx} className="glass-panel p-8 group hover:bg-white/[0.03] transition-all cursor-pointer relative overflow-hidden">
                             <div className={`w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 transition-all group-hover:scale-110 shadow-2xl ${
                               doc.category === 'Radiology' ? 'text-amber-500' : 
                               doc.category === 'Pathology' ? 'text-red-500' : 
                               doc.category === 'Laboratory' ? 'text-blue-500' : 'text-emerald-500'
                             }`}>
                                {doc.category === 'Radiology' ? <Beaker className="w-8 h-8" /> : 
                                 doc.category === 'Pharmacy' ? <Pill className="w-8 h-8" /> : <FileText className="w-8 h-8" />}
                             </div>
                             <p className="text-sm font-black text-white uppercase tracking-tight truncate mb-2">{doc.title}</p>
                             <p className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.3em]">{doc.category} Node • {doc.date}</p>
                             <div className="mt-8 flex items-center justify-between pt-6 border-t border-white/5 relative z-10">
                                <span className="text-[9px] font-black text-[#D4AF37] uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0">{doc.fileSize} Indexed</span>
                                <div className="p-3 bg-white/5 rounded-xl hover:bg-[#D4AF37]/20 hover:text-white transition-all">
                                   <Download className="w-4 h-4" />
                                </div>
                             </div>
                          </div>
                         ))
                       ) : (
                          <div className="lg:col-span-3 glass-panel p-20 text-center opacity-40 border-dashed">
                             <FileText className="w-16 h-16 mx-auto mb-6 text-gray-700" />
                             <p className="text-[11px] font-black uppercase tracking-[0.4em] text-gray-500">No clinical documents archived for this patient</p>
                          </div>
                       )}
                       <button 
                         onClick={() => setIsUploadModalOpen(true)}
                         className="glass-panel border-dashed border-white/10 flex flex-col items-center justify-center p-8 text-gray-600 hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-all hover:bg-[#D4AF37]/5"
                       >
                          <Plus className="w-10 h-10 mb-4 opacity-20" />
                          <span className="text-[10px] font-black uppercase tracking-[0.4em]">Index New Document</span>
                       </button>
                    </div>
                 )}
              </div>
           </div>
        </div>
      </div>

        {/* Global Components */}
        <div className="print:hidden">
          <DocumentUploadModal 
            isOpen={isUploadModalOpen}
            onClose={() => setIsUploadModalOpen(false)}
            patientUhid={uhid}
            onUploadSuccess={fetchDocuments}
          />
        </div>
        
        {/* Print Only Component */}
        <ClinicalSummaryPrint 
          patient={currentPatient}
          visits={visits}
        />

      </div>
    </Layout>
  );
};

export default PatientProfile;
