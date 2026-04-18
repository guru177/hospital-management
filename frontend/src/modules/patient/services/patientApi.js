import { getTable, addToDB, getDB, saveDB } from '../../../utils/db';

export const patientApi = {
  // Create a new patient
  createPatient: async (data) => {
    // Mocking API delay
    return new Promise((resolve) => {
      setTimeout(() => {
        const newItem = addToDB('patients', data);
        resolve({ data: newItem });
      }, 500);
    });
  },

  // Get all patients
  getPatients: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const patients = getTable('patients');
        resolve({ data: patients });
      }, 300);
    });
  },

  // Get patient by UHID
  getPatientById: async (uhid) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const patients = getTable('patients');
        const patient = patients.find(p => p.uhid === uhid);
        if (patient) resolve({ data: patient });
        else reject(new Error('Patient not found'));
      }, 300);
    });
  },

  // Update patient record
  updatePatient: async (uhid, data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const db = getDB();
        const idx = db.patients.findIndex(p => p.uhid === uhid);
        if (idx !== -1) {
          db.patients[idx] = { ...db.patients[idx], ...data };
          saveDB(db);
          resolve({ data: db.patients[idx] });
        }
      }, 500);
    });
  },

  // Delete patient
  deletePatient: async (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const db = getDB();
        db.patients = db.patients.filter(p => p.id !== id);
        saveDB(db);
        resolve({ success: true });
      }, 300);
    });
  }
};
