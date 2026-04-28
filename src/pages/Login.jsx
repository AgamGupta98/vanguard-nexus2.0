import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../utils/db';
import { Shield, Lock, Phone, Fingerprint, ArrowRight } from 'lucide-react';

const Login = ({ setUser }) => {
  const [role, setRole] = useState('guest');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const u = loginUser(role);
      setUser(u);
      if (role === 'admin') navigate('/dashboard');
      else navigate('/guest');
    }, 1200);
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '90vh', padding: '1rem', background: 'var(--bg-color)' }}>
      <div className="glass-panel animate-slide-up" style={{ padding: '3rem 2rem', width: '100%', maxWidth: '400px', background: 'white', border: 'none', borderRadius: '32px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ display: 'inline-flex', background: 'var(--accent-red)', padding: '1rem', borderRadius: '20px', marginBottom: '1.25rem', boxShadow: '0 10px 20px rgba(230, 57, 70, 0.2)' }}>
            <Shield size={32} color="white" />
          </div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Vanguard Nexus</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Secure Emergency Orchestration</p>
        </div>

        <div style={{ display: 'flex', background: '#f1f5f9', borderRadius: '16px', padding: '0.4rem', marginBottom: '2rem' }}>
          <button 
            onClick={() => setRole('guest')}
            style={{ flex: 1, padding: '0.8rem', borderRadius: '12px', border: 'none', background: role === 'guest' ? 'white' : 'transparent', boxShadow: role === 'guest' ? '0 4px 12px rgba(0,0,0,0.05)' : 'none', color: role === 'guest' ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: '600', transition: 'all 0.3s', cursor: 'pointer' }}
          >
            Guest
          </button>
          <button 
            onClick={() => setRole('admin')}
            style={{ flex: 1, padding: '0.8rem', borderRadius: '12px', border: 'none', background: role === 'admin' ? 'white' : 'transparent', boxShadow: role === 'admin' ? '0 4px 12px rgba(0,0,0,0.05)' : 'none', color: role === 'admin' ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: '600', transition: 'all 0.3s', cursor: 'pointer' }}
          >
            Responder
          </button>
        </div>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', top: '50%', left: '1.25rem', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}>
              {role === 'admin' ? <Fingerprint size={18} /> : <Phone size={18} />}
            </div>
            <input 
              type={role === 'admin' ? 'password' : 'text'} 
              placeholder={role === 'admin' ? 'Access Code' : 'Mobile Number'}
              required
              style={{ width: '100%', padding: '1.1rem 1.1rem 1.1rem 3rem', borderRadius: '16px', background: '#f8fafc', border: '1px solid var(--panel-border)', outline: 'none', fontSize: '0.9rem' }}
            />
          </div>

          {role === 'admin' && (
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', top: '50%', left: '1.25rem', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}>
                <Lock size={18} />
              </div>
              <input 
                type="password" 
                placeholder="Password"
                required
                style={{ width: '100%', padding: '1.1rem 1.1rem 1.1rem 3rem', borderRadius: '16px', background: '#f8fafc', border: '1px solid var(--panel-border)', outline: 'none', fontSize: '0.9rem' }}
              />
            </div>
          )}

          <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', padding: '1.1rem', fontSize: '1rem', marginTop: '0.5rem', borderRadius: '16px', border: 'none' }}>
            {loading ? 'Authenticating...' : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Login <ArrowRight size={18} />
              </div>
            )}
          </button>
        </form>

        <div style={{ marginTop: '2.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
          <span style={{ color: 'var(--text-secondary)' }}>New to Vanguard? </span>
          <Link to="/register" style={{ color: 'var(--accent-red)', fontWeight: '600', textDecoration: 'none' }}>Create Account</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
