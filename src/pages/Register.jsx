import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, User, Lock, Mail, ArrowRight, CheckCircle } from 'lucide-react';

const Register = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    }, 1500);
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '90vh', padding: '1rem', background: 'var(--bg-color)' }}>
      <div className="glass-panel animate-slide-up" style={{ padding: '3rem 2rem', width: '100%', maxWidth: '400px', background: 'white', border: 'none', borderRadius: '32px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ display: 'inline-flex', background: 'var(--accent-blue)', padding: '1rem', borderRadius: '20px', marginBottom: '1.25rem', boxShadow: '0 10px 20px rgba(37, 99, 235, 0.2)' }}>
            <Shield size={32} color="white" />
          </div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Create Account</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Join the Vanguard Nexus network</p>
        </div>

        {success ? (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <CheckCircle size={64} color="var(--accent-green)" style={{ marginBottom: '1rem' }} />
            <h2 style={{ fontSize: '1.25rem' }}>Registration Successful!</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Redirecting to login...</p>
          </div>
        ) : (
          <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', top: '50%', left: '1.25rem', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}>
                <User size={18} />
              </div>
              <input 
                type="text" 
                placeholder="Full Name"
                required
                style={{ width: '100%', padding: '1.1rem 1.1rem 1.1rem 3rem', borderRadius: '16px', background: '#f8fafc', border: '1px solid var(--panel-border)', outline: 'none', fontSize: '0.9rem' }}
              />
            </div>

            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', top: '50%', left: '1.25rem', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}>
                <Mail size={18} />
              </div>
              <input 
                type="email" 
                placeholder="Email Address"
                required
                style={{ width: '100%', padding: '1.1rem 1.1rem 1.1rem 3rem', borderRadius: '16px', background: '#f8fafc', border: '1px solid var(--panel-border)', outline: 'none', fontSize: '0.9rem' }}
              />
            </div>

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

            <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', padding: '1.1rem', fontSize: '1rem', marginTop: '1rem', borderRadius: '16px', background: 'var(--accent-blue)', border: 'none' }}>
              {loading ? 'Creating Account...' : 'Sign Up'}
            </button>
          </form>
        )}

        <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.9rem' }}>
          <span style={{ color: 'var(--text-secondary)' }}>Already have an account? </span>
          <Link to="/login" style={{ color: 'var(--accent-blue)', fontWeight: '600', textDecoration: 'none' }}>Log In</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
