import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './Pages/Login';
import Dashboard from './Pages/Dashboard';
import Appointments from './Pages/Appointments';
import OPManagement from './Pages/OPManagement';
import IPManagement from './Pages/IPManagement';
import Emergency from './Pages/Emergency';
import DoctorWorkbench from './Pages/DoctorWorkbench';
import NurseWorkbench from './Pages/NurseWorkbench';
import Pharmacy from './Pages/Pharmacy';
import Laboratory from './Pages/Laboratory';
import Radiology from './Pages/Radiology';
import Billing from './Pages/Billing';
import WardManagement from './Pages/WardManagement';
import Inventory from './Pages/Inventory';
import Insurance from './Pages/Insurance';
import BloodBank from './Pages/BloodBank';
import OTManagement from './Pages/OTManagement';
import MRD from './Pages/MRD';
import Canteen from './Pages/Canteen';
import Housekeeping from './Pages/Housekeeping';
import Biomedical from './Pages/Biomedical';
import HRManagement from './Pages/HRManagement';
import Accounts from './Pages/Accounts';
import MISReports from './Pages/MISReports';
import PatientList from './Pages/Patients/PatientList';
import PatientProfile from './Pages/Patients/PatientProfile';
import PatientCreate from './Pages/Patients/PatientCreate';
import PatientEdit from './Pages/Patients/PatientEdit';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/appointments" element={<Appointments />} />
      <Route path="/patients" element={<PatientList />} />
      <Route path="/patient/registration" element={<PatientCreate />} />
      <Route path="/patient/edit/:uhid" element={<PatientEdit />} />
      <Route path="/patient/profile/:uhid" element={<PatientProfile />} />
      <Route path="/op" element={<OPManagement />} />
      <Route path="/ip" element={<IPManagement />} />
      <Route path="/emergency" element={<Emergency />} />
      <Route path="/doctor-workbench" element={<DoctorWorkbench />} />
      <Route path="/nurse-workbench" element={<NurseWorkbench />} />
      <Route path="/pharmacy" element={<Pharmacy />} />
      <Route path="/lab" element={<Laboratory />} />
      <Route path="/radiology" element={<Radiology />} />
      <Route path="/billing" element={<Billing />} />
      <Route path="/ward" element={<WardManagement />} />
      <Route path="/inventory" element={<Inventory />} />
      <Route path="/insurance" element={<Insurance />} />
      <Route path="/blood-bank" element={<BloodBank />} />
      <Route path="/ot" element={<OTManagement />} />
      <Route path="/mrd" element={<MRD />} />
      <Route path="/canteen" element={<Canteen />} />
      <Route path="/housekeeping" element={<Housekeeping />} />
      <Route path="/biomedical" element={<Biomedical />} />
      <Route path="/hr" element={<HRManagement />} />
      <Route path="/accounts" element={<Accounts />} />
      <Route path="/mis" element={<MISReports />} />
      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
