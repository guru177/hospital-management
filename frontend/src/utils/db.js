const DB_KEY = 'medas_hims_data';

const defaultData = {
  appointments: [],
  patients: [],
  visits: [],
  doctors: [
    { id: 1, name: 'Dr. Sarah Connor', specialty: 'Cardiology', availability: ['09:00', '10:00', '11:00'] },
    { id: 2, name: 'Dr. John Doe', specialty: 'Neurology', availability: ['14:00', '15:00', '16:00'] },
  ],
  inventory: [],
  lab_tests: [],
  documents: [],
};

export const getDB = () => {
  const data = localStorage.getItem(DB_KEY);
  return data ? JSON.parse(data) : defaultData;
};

export const saveDB = (data) => {
  localStorage.setItem(DB_KEY, JSON.stringify(data));
};

export const addToDB = (table, item) => {
  const db = getDB();
  if (!db[table]) db[table] = [];
  const newItem = { ...item, id: Date.now(), createdAt: new Date().toISOString() };
  db[table].push(newItem);
  saveDB(db);
  return newItem;
};

export const getTable = (table) => {
  return getDB()[table] || [];
};
