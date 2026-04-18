import React, { useState } from 'react';
import { X, Upload, FileText, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { patientApi } from '../Pages/Patients/services/patientApi';
import Swal from 'sweetalert2';

const DocumentUploadModal = ({ isOpen, onClose, patientUhid, onUploadSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Laboratory',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });
  const [file, setFile] = useState(null);

  if (!isOpen) return null;

  const categories = ['Laboratory', 'Radiology', 'Pathology', 'Pharmacy', 'Insurance', 'Discharge Summary', 'Other'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      Swal.fire({
        title: 'Missing Node',
        text: 'Please select a clinical document to index.',
        icon: 'error',
        background: '#141414',
        color: '#fff'
      });
      return;
    }

    setLoading(true);
    try {
      const docData = {
        ...formData,
        patientUhid,
        fileName: file.name,
        fileSize: (file.size / 1024).toFixed(2) + ' KB',
        fileUrl: URL.createObjectURL(file), // Mock URL
        uploadedAt: new Date().toISOString()
      };

      await patientApi.uploadDocument(docData);
      
      Swal.fire({
        title: 'Archive Success',
        text: 'Document has been safely indexed in the clinical registry.',
        icon: 'success',
        background: '#141414',
        color: '#fff',
        timer: 2000,
        showConfirmButton: false
      });

      onUploadSuccess();
      onClose();
      // Reset state
      setFormData({ title: '', category: 'Laboratory', date: new Date().toISOString().split('T')[0], notes: '' });
      setFile(null);
    } catch (error) {
       Swal.fire({
        title: 'Sync Error',
        text: 'Failed to archive document. Please check clinical connectivity.',
        icon: 'error',
        background: '#141414',
        color: '#fff'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-xl animate-in fade-in duration-300"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative w-full max-w-xl bg-[#0a0a0a] border border-white/5 rounded-[2.5rem] shadow-[0_0_100px_rgba(0,0,0,0.5)] overflow-hidden animate-in zoom-in-95 fade-in duration-300">
        
        {/* Header */}
        <div className="p-8 border-b border-white/5 flex items-center justify-between bg-gradient-to-r from-[#D4AF37]/5 to-transparent">
          <div className="flex items-center space-x-5">
            <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37]">
              <Upload className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white uppercase tracking-tight">Index Clinical Archive</h2>
              <p className="text-[10px] font-black text-[#D4AF37] uppercase tracking-[0.3em] mt-1">Patient Node: {patientUhid}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-3 rounded-xl bg-white/5 text-gray-500 hover:text-white transition-all shadow-xl"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-10 space-y-8">
          
          {/* File Selector Zone */}
          <div className="relative group">
            <input 
              type="file" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              onChange={(e) => setFile(e.target.files[0])}
            />
            <div className={`p-10 border-2 border-dashed rounded-[2rem] transition-all flex flex-col items-center justify-center text-center group-hover:bg-[#D4AF37]/5 ${file ? 'border-[#D4AF37]/50 bg-[#D4AF37]/5' : 'border-white/10'}`}>
              <div className={`w-16 h-16 rounded-3xl flex items-center justify-center mb-4 shadow-2xl transition-all ${file ? 'bg-[#D4AF37] text-black scale-110' : 'bg-white/5 text-gray-600 group-hover:scale-110'}`}>
                {file ? <CheckCircle className="w-8 h-8" /> : <Upload className="w-8 h-8" />}
              </div>
              <div>
                <p className="text-sm font-black text-white uppercase tracking-tight mb-1">
                  {file ? file.name : 'Select Clinical Document'}
                </p>
                <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest leading-loose">
                  {file ? `(Size: ${(file.size / 1024 / 1024).toFixed(2)} MB)` : 'Drag & drop clinical reports or click to browse'}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-2">Report Designation</label>
              <input 
                type="text" 
                placeholder="e.g. Chest X-Ray Final Path"
                required
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-sm font-bold text-white placeholder:text-gray-700 focus:outline-none focus:border-[#D4AF37]/50 transition-all shadow-xl"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-2">Clinical Designation</label>
              <select 
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full bg-[#111] border border-white/5 rounded-2xl px-6 py-4 text-sm font-bold text-white focus:outline-none focus:border-[#D4AF37]/50 transition-all shadow-xl"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-2">Archive Date</label>
            <input 
              type="date" 
              required
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
              className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-sm font-bold text-white focus:outline-none focus:border-[#D4AF37]/50 transition-all shadow-xl"
            />
          </div>

          <div className="pt-6">
            <button 
              type="submit"
              disabled={loading}
              className="w-full py-5 rounded-[1.5rem] bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black font-black uppercase tracking-[0.2em] text-[11px] shadow-[0_10px_40px_rgba(212,175,55,0.2)] hover:shadow-[0_15px_60px_rgba(212,175,55,0.4)] transition-all transform active:scale-[0.98] disabled:opacity-50 flex items-center justify-center space-x-3"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Indexing Record...</span>
                </>
              ) : (
                <>
                  <FileText className="w-5 h-5" />
                  <span>Index New Document</span>
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

export default DocumentUploadModal;
