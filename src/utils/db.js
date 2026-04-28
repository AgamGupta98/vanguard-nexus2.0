export const initDB = () => {
  if (!localStorage.getItem('vanguard_incidents')) {
    localStorage.setItem('vanguard_incidents', JSON.stringify([]));
  }
};

export const createIncident = (type, location, priority) => {
  const incidents = JSON.parse(localStorage.getItem('vanguard_incidents') || '[]');
  const newIncident = {
    id: `INC-${Math.floor(Math.random() * 10000)}`,
    type,
    location,
    priority,
    status: 'Active',
    time: new Date().toISOString(),
    logs: [`Crisis triggered by user at ${location}`]
  };
  incidents.unshift(newIncident);
  localStorage.setItem('vanguard_incidents', JSON.stringify(incidents));
  return newIncident;
};

export const updateIncidentLog = (id, logMessage) => {
  const incidents = JSON.parse(localStorage.getItem('vanguard_incidents') || '[]');
  const index = incidents.findIndex(i => i.id === id);
  if (index >= 0) {
    incidents[index].logs.push(logMessage);
    localStorage.setItem('vanguard_incidents', JSON.stringify(incidents));
  }
};

export const resolveIncident = (id) => {
  const incidents = JSON.parse(localStorage.getItem('vanguard_incidents') || '[]');
  const index = incidents.findIndex(i => i.id === id);
  if (index >= 0) {
    incidents[index].status = 'Resolved';
    incidents[index].resolvedAt = new Date().toISOString();
    localStorage.setItem('vanguard_incidents', JSON.stringify(incidents));
  }
};

export const getActiveIncident = () => {
  const incidents = JSON.parse(localStorage.getItem('vanguard_incidents') || '[]');
  return incidents.find(i => i.status === 'Active') || null;
};

export const getIncidentHistory = () => {
  return JSON.parse(localStorage.getItem('vanguard_incidents') || '[]');
};

export const loginUser = (role) => {
  const user = { id: `USR-${Math.random().toString().slice(2, 6)}`, role, name: role === 'admin' ? 'Commander Alpha' : 'Guest 402' };
  localStorage.setItem('vanguard_user', JSON.stringify(user));
  return user;
};

export const logoutUser = () => {
  localStorage.removeItem('vanguard_user');
};

export const getUser = () => {
  const data = localStorage.getItem('vanguard_user');
  return data ? JSON.parse(data) : null;
};
