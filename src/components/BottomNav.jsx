import { Link, useLocation } from 'react-router-dom';
import { Home, Map as MapIcon, ShieldAlert, Bell, User, Phone } from 'lucide-react';

const BottomNav = ({ user, triggerEmergency }) => {
  const location = useLocation();
  const isAdmin = user?.role === 'admin';

  const NavItem = ({ to, icon: Icon, label }) => {
    const isActive = location.pathname === to || (to === '/guest' && location.pathname === '/') || (to === '/dashboard' && location.pathname === '/');
    return (
      <Link to={to} style={{ 
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem', 
        color: isActive ? 'var(--accent-blue)' : 'var(--text-secondary)',
        textDecoration: 'none', width: '60px'
      }}>
        <Icon size={24} />
        <span style={{ fontSize: '0.7rem', fontWeight: isActive ? '600' : '500' }}>{label}</span>
      </Link>
    );
  };

  return (
    <nav style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', padding: '0.5rem 1.5rem',
      background: 'var(--panel-bg)', borderTop: '1px solid var(--panel-border)',
      position: 'sticky', bottom: 0, zIndex: 50, paddingBottom: 'calc(0.5rem + env(safe-area-inset-bottom))'
    }}>
      <NavItem to={isAdmin ? "/dashboard" : "/guest"} icon={Home} label="Home" />
      <NavItem to="/contacts" icon={Phone} label="Contacts" />
      
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', top: '-15px' }}>
        <button 
          onClick={() => triggerEmergency && triggerEmergency('Medical', 'Current Location')}
          style={{
            background: 'var(--accent-red)', color: 'white', border: 'none', borderRadius: '50%',
            width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 15px var(--accent-red-glow)', cursor: 'pointer'
          }}
        >
          <ShieldAlert size={28} />
        </button>
        <span style={{ fontSize: '0.7rem', color: 'var(--text-primary)', marginTop: '0.25rem', fontWeight: '600' }}>SOS</span>
      </div>

      <NavItem to="/notifications" icon={Bell} label="Alerts" />
      <NavItem to="/settings" icon={User} label="Profile" />
    </nav>
  );
};

export default BottomNav;
