import { useState, useCallback } from 'react';
import { patientApi } from '../services/patientApi';

export const usePatient = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [patients, setPatients] = useState([]);
  const [currentPatient, setCurrentPatient] = useState(null);

  const fetchPatients = useCallback(async () => {
    setLoading(true);
    try {
      const response = await patientApi.getPatients();
      setPatients(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchPatientById = useCallback(async (uhid) => {
    setLoading(true);
    try {
      const response = await patientApi.getPatientById(uhid);
      setCurrentPatient(response.data);
      return response.data;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const addPatient = async (data) => {
    setLoading(true);
    try {
      const response = await patientApi.createPatient(data);
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updatePatient = async (uhid, data) => {
    setLoading(true);
    try {
      const response = await patientApi.updatePatient(uhid, data);
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const removePatient = async (id) => {
    setLoading(true);
    try {
      await patientApi.deletePatient(id);
      await fetchPatients();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    patients,
    currentPatient,
    loading,
    error,
    fetchPatients,
    fetchPatientById,
    addPatient,
    updatePatient,
    removePatient
  };
};
