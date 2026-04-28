import { Link, useNavigate } from 'react-router-dom';
import { Bell, Menu, Shield } from 'lucide-react';

const Header = ({ user, onLogout }) => {
  const navigate = useNavigate();

  return (
    <header style={{ 
      padding: '1rem 1.5rem', 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      borderBottom: '1px solid var(--panel-border)',
      background: 'var(--panel-bg)',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button 
          onClick={() => navigate('/settings')}
          style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', display: 'flex', padding: 0 }}
        >
          <Menu size={24} />
        </button>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
          <div style={{ 
            background: 'var(--accent-red)', 
            padding: '0.4rem', 
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
          }}>
            <Shield size={18} />
          </div>
          <h1 style={{ fontSize: '1.1rem', margin: 0, color: 'var(--text-primary)', letterSpacing: '-0.02em', fontWeight: '700' }}>
            Vanguard
          </h1>
        </Link>
      </div>
      
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <Link to="/notifications" style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', position: 'relative', display: 'flex' }}>
          <Bell size={22} />
          <span style={{ position: 'absolute', top: 0, right: 0, width: '8px', height: '8px', background: 'var(--accent-red)', borderRadius: '50%', border: '2px solid white' }}></span>
        </Link>
        <button 
          onClick={onLogout}
          style={{ background: 'var(--bg-color)', border: 'none', color: 'var(--text-secondary)', padding: '0.4rem 0.8rem', borderRadius: '8px', fontSize: '0.75rem', fontWeight: '600', cursor: 'pointer' }}
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
