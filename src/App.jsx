import { useState, useEffect } from 'react';
import { Route, Routes, Navigate, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import GuestView from './pages/GuestView';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Settings from './pages/Settings';
import MapPage from './pages/MapPage';
import ChatbotPage from './pages/ChatbotPage';
import Notifications from './pages/Notifications';
import Contacts from './pages/Contacts';
import { initDB, getUser, getActiveIncident, createIncident, resolveIncident, logoutUser } from './utils/db';
import BottomNav from './components/BottomNav';
import './index.css';

initDB();

function App() {
  const [user, setUser] = useState(() => getUser());
  const [activeIncident, setActiveIncident] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    
    // Polling database for Live sync effect (simulating Firebase realtime)
    const pollDB = setInterval(() => {
      setActiveIncident(getActiveIncident());
    }, 1000);
    return () => clearInterval(pollDB);
  }, []);

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    navigate('/login');
  };

  const triggerEmergency = (type, location) => {
    // Haptic feedback (vibration)
    if (window.navigator.vibrate) {
      window.navigator.vibrate([100, 50, 100, 50, 300]);
    }
    const newInc = createIncident(type, location, 'High');
    setActiveIncident(newInc);
  };

  const handleResolveEmergency = (id) => {
    resolveIncident(id);
    setActiveIncident(null);
  };

  return (
    <div style={{ backgroundColor: '#e2e8f0', minHeight: '100vh', display: 'flex', justifyContent: 'center' }}>
      <div className="mobile-app-container" style={{ width: '100%' }}>
        {user && <Header user={user} onLogout={handleLogout} />}
        <main style={{ flex: 1, padding: user ? '1rem' : '0', width: '100%', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>

          <Routes>
            <Route path="/" element={<Navigate to={user ? (user.role === 'admin' ? '/dashboard' : '/guest') : '/login'} replace />} />
            <Route path="/login" element={!user ? <Login setUser={setUser} /> : <Navigate to="/" replace />} />
            <Route path="/register" element={!user ? <Register /> : <Navigate to="/" replace />} />
            <Route 
              path="/guest" 
              element={user && user.role === 'guest' ? <GuestView activeIncident={activeIncident} triggerEmergency={triggerEmergency} user={user} /> : <Navigate to="/login" replace />} 
            />
            <Route 
              path="/dashboard" 
              element={user && user.role === 'admin' ? <AdminDashboard activeIncident={activeIncident} resolveEmergency={() => handleResolveEmergency(activeIncident?.id)} /> : <Navigate to="/login" replace />} 
            />
            <Route 
              path="/settings" 
              element={user ? <Settings user={user} /> : <Navigate to="/login" replace />} 
            />
            <Route 
              path="/map" 
              element={user ? <MapPage /> : <Navigate to="/login" replace />} 
            />
            <Route 
              path="/chatbot" 
              element={user ? <ChatbotPage /> : <Navigate to="/login" replace />} 
            />
            <Route 
              path="/notifications" 
              element={user ? <Notifications /> : <Navigate to="/login" replace />} 
            />
            <Route 
              path="/contacts" 
              element={user ? <Contacts /> : <Navigate to="/login" replace />} 
            />
          </Routes>
        </main>
        {user && <BottomNav user={user} triggerEmergency={triggerEmergency} />}
      </div>
    </div>
  );
}

export default App;
