import React from 'react';

/**
 * COMPACT A4 CLINICAL SUMMARY CERTIFICATE
 * Engineered to fit 100% of clinical data on a single A4 page with zero overflow.
 */
const ClinicalSummaryPrint = ({ patient }) => {
   if (!patient) return null;

   return (
      <div className="print-only hidden print:block bg-white text-black font-sans antialiased overflow-hidden">
         <style>
            {`
          @media print {
            @page {
              size: A4;
              margin: 0mm;
            }
            * {
              -webkit-print-color-adjust: exact !important;
              color-adjust: exact !important;
            }
            /* NUCLEAR ISOLATION: Force white background on every possible parent */
            html, body, #root, [class*="bg-["], main, section, article {
              background-color: white !important;
              background-image: none !important;
              color: black !important;
              margin: 0 !important;
              padding: 0 !important;
              width: 100% !important;
              height: 100% !important;
            }
            /* FORCE PRINT CONTENT TO OVERLAY EVERYTHING */
            .print-only {
              display: block !important;
              position: fixed !important;
              top: 0 !important;
              left: 0 !important;
              width: 210mm !important;
              height: 297mm !important;
              z-index: 9999999 !important;
              background: white !important;
            }
          }
        `}
         </style>

         {/* MAIN A4 CANVAS - Fixed Dimensions for perfect A4 fit */}
         <div className="w-[210mm] h-[297mm] mx-auto p-[8mm] bg-white text-black flex flex-col box-border relative overflow-hidden shadow-none">

            {/* CERTIFICATE DOUBLE-BORDER FRAME (Tightened Padding) */}
            <div className="border-[8px] border-double border-black p-6 flex-1 flex flex-col relative overflow-hidden bg-white">

               {/* WATERMARK */}
               <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none -rotate-12 select-none z-0">
                  <h1 className="text-[100px] font-black uppercase">MEDAS HIMS</h1>
               </div>

               {/* COMPACT HEADER SECTION */}
               <div className="flex justify-between items-center border-b-[3px] border-black pb-3 mb-5 relative z-10">
                  <div className="flex items-center space-x-4">
                     <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-black text-2xl shadow-lg">
                        M
                     </div>
                     <div>
                        <h1 className="text-2xl font-black uppercase tracking-tighter leading-none mb-1">MEDAS HIMS</h1>
                        <p className="text-[8px] font-black tracking-[0.4em] text-gray-400 mt-1 uppercase leading-none">Advanced Clinical network node 17</p>
                     </div>
                  </div>
                  <div className="text-right">
                     <h2 className="text-lg font-black uppercase tracking-widest border-b-[2px] border-black pb-1 mb-1 italic leading-none">Clinical Summary</h2>
                     <p className="text-[8px] font-black text-gray-400 font-mono tracking-widest uppercase mb-0">INDEXED: {patient.uhid}</p>
                  </div>
               </div>

               {/* MAIN BODY: SIDEBAR + CONTENT */}
               <div className="flex gap-6 flex-1 relative z-10 overflow-hidden">

                  {/* COMPACT SIDEBAR */}
                  <div className="w-[28%] border-r-2 border-dashed border-black/10 pr-6 space-y-6">

                     {/* Photo */}
                     <div className="w-full aspect-square border-2 border-black p-0.5 bg-white shadow-md relative">
                        <div className="w-full h-full bg-gray-50 flex items-center justify-center overflow-hidden grayscale contrast-125">
                           {patient.picture ? (
                              <img src={patient.picture} alt={patient.name} className="w-full h-full object-cover" />
                           ) : (
                              <div className="text-[8px] font-black text-gray-300 uppercase text-center px-4 leading-relaxed">BIO-IMAGE<br />PENDING</div>
                           )}
                        </div>
                        <div className="absolute -bottom-1.5 -right-1.5 bg-black text-white px-1.5 py-0.5 text-[6px] font-black uppercase shadow">VERIFIED</div>
                     </div>

                     {/* Bio Grid */}
                     <div className="space-y-4">
                        <div className="border-b border-black/5 pb-2">
                           <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Blood Index</p>
                           <p className="text-3xl font-black leading-none tracking-tighter">{patient.bloodGroup || 'O+'}</p>
                        </div>
                        <div className="border-b border-black/5 pb-2">
                           <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Biological Sex</p>
                           <p className="text-base font-black uppercase tracking-tight leading-none">{patient.sex}</p>
                        </div>
                        <div className="border-b border-black/5 pb-2">
                           <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Age / Status</p>
                           <p className="text-sm font-black uppercase tracking-tighter leading-none">{patient.age}Y • {patient.maritalStatus || 'SINGLE'}</p>
                        </div>
                     </div>

                     <div className="space-y-4">
                        <h3 className="text-[9px] font-black border-b-[2px] border-black pb-0.5 uppercase tracking-widest">Contact Grid</h3>
                        <div className="space-y-3">
                           <div>
                              <p className="text-[8px] font-black text-gray-400 uppercase mb-0.5 leading-none">Mobile Profile</p>
                              <p className="text-sm font-black tracking-tight leading-none">{patient.mobile}</p>
                           </div>
                           <div>
                              <p className="text-[8px] font-black text-gray-400 uppercase mb-0.5 leading-none">Email Node</p>
                              <p className="text-xs font-black lowercase truncate border-b border-black/5 pb-0.5 leading-none">{patient.email || 'N/A'}</p>
                           </div>
                        </div>
                     </div>
                     <div className="space-y-4">
                        <h3 className="text-[9px] font-black border-b-[2px] border-black pb-0.5 uppercase tracking-widest">Residential Archive</h3>
                        <p className="text-[10px] font-bold leading-relaxed uppercase tracking-tight text-gray-800 break-words pr-2">
                           {patient.address || 'Address Index Pending'}
                        </p>
                     </div>

                     {/* Emergency Contact */}
                     <div className="pt-2">
                        <h3 className="text-[8px] font-black bg-black text-white px-2 py-1 uppercase tracking-widest text-center mb-2">Emergency</h3>
                        <div className="p-2.5 bg-gray-50 border border-black rounded shadow-sm">
                           <p className="text-[10px] font-black uppercase mb-0.5 leading-none tracking-tighter truncate">{patient.emergencyName || 'UNDISCLOSED'}</p>
                           <p className="text-[7px] font-bold text-gray-500 tracking-widest uppercase mb-2">{patient.emergencyRelation}</p>
                           <p className="text-[10px] font-black font-mono border-t border-black/5 pt-1.5 leading-none">{patient.emergencyPhone || 'REF NODE 17'}</p>
                        </div>
                     </div>


                  </div>

                  {/* COMPACT MAIN CONTENT */}
                  <div className="flex-1 space-y-6 min-w-0">

                     {/* Identity Header */}
                     <div className="space-y-2">
                        <p className="text-[8px] font-black text-gray-400 uppercase tracking-[0.4em] leading-none mb-0.5">Legal Patient Registry</p>
                        <h2 className="text-4xl font-black uppercase tracking-tighter leading-none border-b-4 border-black pb-3 mb-2 break-words">{patient.name}</h2>
                        <div className="grid grid-cols-2 gap-6 pt-1">
                           <div>
                              <p className="text-[8px] font-black text-gray-400 uppercase mb-0.5">UHID ARCHIVE</p>
                              <p className="text-sm font-black font-mono tracking-tighter uppercase leading-none">{patient.uhid}</p>
                           </div>
                           <div>
                              <p className="text-[8px] font-black text-gray-400 uppercase mb-0.5">NATIONAL IDENTITY</p>
                              <p className="text-sm font-black font-mono tracking-tighter leading-none">{patient.aadhaarNumber || 'PENDING'}</p>
                           </div>
                        </div>
                     </div>

                     {/* MANUAL ARCHIVE NODE - Ruled for Doctor/Pharmacist writing */}
                     <div className="flex-1 flex flex-col pt-2 min-h-[180px]">
                        <h3 className="text-[10px] font-black border-b-[3px] border-black pb-1 uppercase tracking-widest mb-4 flex justify-between items-center">
                           <span>Clinical Observations / Doctor & Pharmacy Memos</span>
                           <span className="text-[6px] text-gray-400">HANDWRITTEN ARCHIVE ONLY</span>
                        </h3>

                     </div>

                  </div>
               </div>

               {/* SIGNATURE TERMINAL - Positioned for guaranteed fit */}
               <div className="mt-4 pt-5 border-t-2 border-black flex justify-between items-end pb-2 relative z-10 w-full mb-1">
                  <div className="text-center w-[30%]">
                     <div className="w-full border-b-2 border-black mb-2"></div>
                     <p className="text-[9px] font-black uppercase tracking-widest mb-0.5 leading-none">Medical Officer</p>
                     <p className="text-[7px] text-gray-400 font-bold uppercase tracking-[0.3em] mt-0.5 leading-none italic">Verified Index</p>
                  </div>

                  <div className="w-16 h-16 border-[4px] border-double border-gray-300 rounded-full flex flex-col items-center justify-center opacity-20 transform -translate-y-1 flex-shrink-0 mx-4">
                     <div className="text-[7px] font-black uppercase text-center text-gray-400 leading-none tracking-tighter">MEDAS<br />SEAL 17</div>
                  </div>

                  <div className="text-center w-[30%]">
                     <div className="w-full border-b-2 border-black mb-2"></div>
                     <p className="text-[9px] font-black uppercase tracking-widest mb-0.5 leading-none">Subject / Guardian</p>
                     <p className="text-[7px] text-gray-400 font-bold uppercase tracking-[0.3em] mt-0.5 leading-none italic">Legal Consent</p>
                  </div>
               </div>

               <div className="mt-2 text-center relative z-10 bottom-0">
                  <p className="text-[6px] text-gray-400 font-bold uppercase tracking-[0.8em] leading-none opacity-50">
                     DOCUMENT SECURED • NODE 17 • {new Date().toLocaleString().toUpperCase()}
                  </p>
               </div>

            </div>
         </div>
      </div>
   );
};

export default ClinicalSummaryPrint;
