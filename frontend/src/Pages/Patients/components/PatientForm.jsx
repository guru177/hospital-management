import React, { useState, useEffect, useRef } from 'react';
import { 
  User, Mail, Lock, Phone, Heart, Calendar, 
  Camera, MapPin, Save, RotateCcw, Image, Trash,
  ShieldCheck, AlertCircle, Fingerprint, Users
} from 'lucide-react';
import Swal from 'sweetalert2';

const PatientForm = ({ initialData, onSubmit, isEditing, loading }) => {
  const fileInputRef = useRef(null);
  
  const InitialForm = {
    firstName: '',
    lastName: '',
    email: '',
    password: 'password123',
    phone: '',
    mobile: '',
    bloodGroup: '',
    sex: 'Male',
    dob: '',
    age: '',
    maritalStatus: 'Single',
    address: '',
    status: 'Active',
    picture: null,
    // Identification
    aadhaarNumber: '',
    idProofFile: null,
    // Emergency Contact
    emergencyName: '',
    emergencyRelation: '',
    emergencyPhone: '',
    // Insurance
    insuranceProvider: '',
    insurancePolicyNumber: '',
    insuranceValidity: ''
  };

  const [formData, setFormData] = useState(initialData || InitialForm);

  useEffect(() => {
    if (initialData) {
      setFormData(prev => ({ ...prev, ...initialData }));
    }
  }, [initialData]);

  // Auto Age Calculation
  useEffect(() => {
    if (formData.dob) {
      const birthDate = new Date(formData.dob);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      if (age >= 0) {
        setFormData(prev => ({ ...prev, age: age.toString() }));
      }
    }
  }, [formData.dob]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        Swal.fire({
          title: 'Invalid Format',
          text: 'Please select a valid identity image (JPG, PNG).',
          icon: 'error',
          background: '#141414',
          color: '#fff'
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, picture: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removePicture = () => {
    setFormData(prev => ({ ...prev, picture: null }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(formData); }} className="space-y-12">
      
      {/* SECTION 1: BASIC DEMOGRAPHICS */}
      <div className="space-y-8">
        <h3 className="text-[10px] font-black text-[#D4AF37] uppercase tracking-[0.4em] flex items-center space-x-3">
           <User className="w-4 h-4" /> <span>Basic Identity Node</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="space-y-3">
            <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest pl-1">First Name *</label>
            <input 
              required
              className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/40 transition-all font-bold"
              value={formData.firstName}
              onChange={(e) => handleInputChange('firstName', e.target.value)}
            />
          </div>
          <div className="space-y-3">
            <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest pl-1">Last Name *</label>
            <input 
              required
              className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/40 transition-all font-bold"
              value={formData.lastName}
              onChange={(e) => handleInputChange('lastName', e.target.value)}
            />
          </div>
          <div className="space-y-3">
            <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest pl-1">Marital Status</label>
            <select 
              className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/40 transition-all font-bold appearance-none"
              value={formData.maritalStatus}
              onChange={(e) => handleInputChange('maritalStatus', e.target.value)}
            >
              {['Single', 'Married', 'Divorced', 'Widowed'].map(s => <option key={s} value={s} className="bg-black">{s}</option>)}
            </select>
          </div>

          <div className="space-y-3">
            <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest pl-1">Date of Birth *</label>
            <input 
              required type="date"
              className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/40 transition-all font-bold custom-calendar"
              value={formData.dob}
              onChange={(e) => handleInputChange('dob', e.target.value)}
            />
          </div>
          <div className="space-y-3">
            <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest pl-1">Age (Calculated)</label>
            <input 
              disabled
              className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-6 py-4 text-gray-400 font-bold italic"
              value={formData.age}
              placeholder="Auto-calculated"
            />
          </div>
          <div className="space-y-3">
            <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest pl-1">Blood Group</label>
            <select 
              className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/40 transition-all font-bold appearance-none"
              value={formData.bloodGroup}
              onChange={(e) => handleInputChange('bloodGroup', e.target.value)}
            >
              <option value="" className="bg-black">Select</option>
              {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => <option key={bg} value={bg} className="bg-black">{bg}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* SECTION 2: CONTACT & IDENTIFICATION */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 border-t border-white/5 pt-10">
        <div className="space-y-8">
           <h3 className="text-[10px] font-black text-[#D4AF37] uppercase tracking-[0.4em] flex items-center space-x-3">
              <Phone className="w-4 h-4" /> <span>Communication Hub</span>
           </h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest pl-1">Mobile No *</label>
                <input 
                  required
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/40 transition-all font-bold"
                  value={formData.mobile}
                  onChange={(e) => handleInputChange('mobile', e.target.value)}
                />
              </div>
              <div className="space-y-3">
                <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest pl-1">Email Address</label>
                <input 
                  type="email"
                  className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/40 transition-all font-bold"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                />
              </div>
              <div className="space-y-3 col-span-2">
                <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest pl-1">Residential Address</label>
                <textarea 
                  className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/40 transition-all font-bold h-24 resize-none"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                />
              </div>
           </div>
        </div>

        <div className="space-y-8">
           <h3 className="text-[10px] font-black text-[#D4AF37] uppercase tracking-[0.4em] flex items-center space-x-3">
              <Fingerprint className="w-4 h-4" /> <span>Verification Node</span>
           </h3>
           <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest pl-1">Aadhaar / ID Number</label>
                <input 
                  placeholder="XXXX-XXXX-XXXX"
                  className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/40 transition-all font-bold tracking-[0.2em]"
                  value={formData.aadhaarNumber}
                  onChange={(e) => handleInputChange('aadhaarNumber', e.target.value)}
                />
              </div>
              <div className="space-y-3">
                <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest pl-1">Photograph Identity</label>
                <div className="flex items-center space-x-6">
                  <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
                  <button 
                    type="button" 
                    onClick={() => fileInputRef.current.click()}
                    className="flex-1 px-6 py-4 border border-dashed border-white/10 rounded-2xl bg-white/[0.02] text-[9px] font-black uppercase text-gray-500 flex items-center justify-center space-x-3 hover:bg-[#D4AF37]/5 transition-all"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Upload biometric photo</span>
                  </button>
                  {formData.picture && (
                    <div className="relative group">
                      <div className="w-14 h-14 rounded-xl overflow-hidden border border-[#D4AF37]/20">
                        <img src={formData.picture} className="w-full h-full object-cover" />
                      </div>
                      <button 
                        type="button" 
                        onClick={removePicture}
                        className="absolute -top-2 -right-2 bg-red-500 rounded-lg p-1 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
           </div>
        </div>
      </div>

      {/* SECTION 3: EMERGENCY & INSURANCE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 border-t border-white/5 pt-10">
        <div className="space-y-8">
           <h3 className="text-[10px] font-black text-red-500 uppercase tracking-[0.4em] flex items-center space-x-3">
              <Users className="w-4 h-4" /> <span>Emergency Lifecycle Node</span>
           </h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest pl-1">Contact Name</label>
                <input 
                  className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-1 focus:ring-red-500/30 transition-all font-bold"
                  value={formData.emergencyName}
                  onChange={(e) => handleInputChange('emergencyName', e.target.value)}
                />
              </div>
              <div className="space-y-3">
                <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest pl-1">Relationship</label>
                <input 
                  placeholder="e.g. Spouse, Parent"
                  className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-1 focus:ring-red-500/30 transition-all font-bold"
                  value={formData.emergencyRelation}
                  onChange={(e) => handleInputChange('emergencyRelation', e.target.value)}
                />
              </div>
              <div className="space-y-3 col-span-2">
                <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest pl-1">Emergency Phone</label>
                <input 
                  className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-1 focus:ring-red-500/30 transition-all font-bold"
                  value={formData.emergencyPhone}
                  onChange={(e) => handleInputChange('emergencyPhone', e.target.value)}
                />
              </div>
           </div>
        </div>

        <div className="space-y-8">
           <h3 className="text-[10px] font-black text-blue-500 uppercase tracking-[0.4em] flex items-center space-x-3">
              <ShieldCheck className="w-4 h-4" /> <span>Insurance Coverage Node</span>
           </h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest pl-1">Provider Name</label>
                <input 
                  className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-1 focus:ring-blue-500/30 transition-all font-bold"
                  value={formData.insuranceProvider}
                  onChange={(e) => handleInputChange('insuranceProvider', e.target.value)}
                />
              </div>
              <div className="space-y-3">
                <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest pl-1">Policy Number</label>
                <input 
                  className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-1 focus:ring-blue-500/30 transition-all font-bold"
                  value={formData.insurancePolicyNumber}
                  onChange={(e) => handleInputChange('insurancePolicyNumber', e.target.value)}
                />
              </div>
              <div className="space-y-3 col-span-2">
                <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest pl-1">Coverage Validity</label>
                <input 
                  type="date"
                  className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-1 focus:ring-blue-500/30 transition-all font-bold"
                  value={formData.insuranceValidity}
                  onChange={(e) => handleInputChange('insuranceValidity', e.target.value)}
                />
              </div>
           </div>
        </div>
      </div>

      <div className="flex items-center justify-start space-x-8 pt-10 border-t border-white/5">
         <button 
           type="button"
           onClick={() => setFormData(InitialForm)}
           className="px-10 py-5 rounded-3xl font-black text-gray-500 bg-white/[0.03] hover:text-white transition-all uppercase tracking-[0.4em] text-[10px]"
         >
           Reset Registry
         </button>
         <button 
           type="submit"
           disabled={loading}
           className="px-24 py-5 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black rounded-3xl font-black uppercase tracking-[0.5em] text-[12px] hover:shadow-[0_0_50px_rgba(212,175,55,0.4)] transition-all transform active:scale-95 disabled:opacity-50"
         >
           {loading ? 'Processing Node...' : isEditing ? 'Sync Clinical Profile' : 'Commit Patient Registry'}
         </button>
      </div>
    </form>
  );
};

export default PatientForm;
