import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Flame, HeartPulse, Map as MapIcon, Bot, BookOpen, Bell, ArrowLeft, CheckCircle2 } from 'lucide-react';

const GuestView = ({ activeIncident, triggerEmergency, user }) => {
  const [sosActive, setSosActive] = useState(false);
  const [silentMode, setSilentMode] = useState(false);
  const navigate = useNavigate();

  const handleSosClick = () => {
    setSosActive(true);
  };

  const confirmSos = (type) => {
    triggerEmergency(type, 'Room 402, 4th Floor');
    setSosActive(false);
  };

  if (activeIncident) {
    return (
      <div className="animate-fade-in" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', minHeight: '100%' }}>
        <div style={{ background: 'var(--accent-red)', color: 'white', padding: '1.5rem', borderRadius: '16px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>EMERGENCY ACTIVE</h2>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', margin: '1rem 0' }}>
            <Flame size={32} />
          </div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{activeIncident.type} Emergency</h3>
          <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>{activeIncident.location}</p>
          <div style={{ marginTop: '1rem', background: 'rgba(255,255,255,0.2)', padding: '0.5rem', borderRadius: '8px', fontSize: '0.875rem' }}>
            Status: <span style={{ fontWeight: 'bold' }}>Help is on the way</span>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h4 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Responders Assigned</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-green)' }}></div> Security Team
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-green)' }}></div> Medical Team
            </li>
          </ul>
          <div style={{ marginTop: '1.5rem', borderTop: '1px solid var(--panel-border)', paddingTop: '1rem' }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Estimated Arrival</p>
            <p style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>2 - 3 min</p>
          </div>
        </div>

        <button className="btn" style={{ background: '#111827', color: 'white', width: '100%', marginTop: 'auto' }}>
          View Live Updates
        </button>
      </div>
    );
  }

  if (sosActive) {
    return (
      <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', minHeight: '100%', padding: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem' }}>
          <button onClick={() => setSosActive(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', display: 'flex', padding: 0 }}>
            <ArrowLeft size={24} />
          </button>
          <h2 style={{ flex: 1, textAlign: 'center', fontSize: '1.25rem', margin: 0 }}>SOS EMERGENCY</h2>
          <div style={{ width: 24 }}></div>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Are you in<br/>Emergency?</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Help will be sent immediately</p>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '3rem' }}>
          <button 
            style={{
              width: '180px', height: '180px', borderRadius: '50%',
              background: 'var(--accent-red)', border: 'none',
              boxShadow: '0 8px 32px var(--accent-red-glow), inset 0 -4px 12px rgba(0,0,0,0.2)',
              color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', transition: 'transform 0.1s'
            }}
            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
            onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <span style={{ fontSize: '1.25rem', fontWeight: 'bold', fontFamily: 'Outfit' }}>TAP TO</span>
            <span style={{ fontSize: '1.5rem', fontWeight: 'bold', fontFamily: 'Outfit' }}>SEND SOS</span>
          </button>
        </div>

        <div>
          <h4 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem', textAlign: 'center' }}>Select Emergency Type</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <button className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', padding: '1rem', background: 'white', borderColor: 'var(--accent-red)' }} onClick={() => confirmSos('Fire')}>
              <Flame size={24} color="var(--accent-red)" style={{ marginRight: '1rem' }} />
              <span style={{ fontWeight: '600' }}>Fire</span>
            </button>
            <button className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', padding: '1rem', background: 'white' }} onClick={() => confirmSos('Medical')}>
              <HeartPulse size={24} color="var(--accent-green)" style={{ marginRight: '1rem' }} />
              <span style={{ fontWeight: '600' }}>Medical</span>
            </button>
            <button className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', padding: '1rem', background: 'white' }} onClick={() => confirmSos('Security')}>
              <ShieldAlert size={24} color="var(--accent-blue)" style={{ marginRight: '1rem' }} />
              <span style={{ fontWeight: '600' }}>Security</span>
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '2rem', padding: '1rem', background: 'white', borderRadius: '12px', border: '1px solid var(--panel-border)' }}>
          <span style={{ fontWeight: '500', fontSize: '0.875rem' }}>Silent SOS</span>
          <div 
            onClick={() => setSilentMode(!silentMode)}
            style={{ 
              width: '44px', height: '24px', background: silentMode ? 'var(--accent-green)' : '#e5e7eb',
              borderRadius: '12px', position: 'relative', cursor: 'pointer', transition: 'background 0.2s'
            }}
          >
            <div style={{
              width: '20px', height: '20px', background: 'white', borderRadius: '50%',
              position: 'absolute', top: '2px', left: silentMode ? '22px' : '2px', transition: 'left 0.2s',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}>
      
      {/* Header Info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--accent-blue-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-blue)', fontSize: '1.25rem', fontWeight: 'bold' }}>
          {user?.name?.charAt(0) || 'G'}
        </div>
        <div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', margin: 0 }}>Good Morning,</p>
          <h2 style={{ fontSize: '1.25rem', margin: 0 }}>{user?.name || 'John Guest'}</h2>
        </div>
      </div>

      {/* System Status Banner */}
      <div style={{ background: 'var(--accent-green)', borderRadius: '16px', padding: '1.25rem', color: 'white', display: 'flex', alignItems: 'center', gap: '1rem', boxShadow: '0 4px 12px rgba(5, 150, 105, 0.2)' }}>
        <CheckCircle2 size={32} />
        <div>
          <h3 style={{ fontSize: '1.1rem', margin: 0 }}>System Status</h3>
          <h2 style={{ fontSize: '1.5rem', margin: 0 }}>SAFE</h2>
          <p style={{ fontSize: '0.75rem', opacity: 0.9, margin: 0 }}>All systems operational</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h4 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Quick Actions</h4>
        
        {/* Main SOS Button */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
          <div style={{ position: 'relative', width: '160px', height: '160px' }}>
            <div className="pulse-animation" style={{ position: 'absolute', inset: -10, borderRadius: '50%', background: 'var(--accent-red-glow)' }}></div>
            <button 
              onClick={handleSosClick}
              style={{
                width: '100%', height: '100%', borderRadius: '50%', background: 'var(--accent-red)', border: 'none',
                boxShadow: '0 8px 24px rgba(230, 57, 70, 0.4), inset 0 -4px 12px rgba(0,0,0,0.2)',
                color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', transition: 'transform 0.1s', position: 'relative', zIndex: 10
              }}
              onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
              onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <h2 style={{ fontSize: '2rem', margin: 0, fontFamily: 'Outfit' }}>SOS</h2>
              <span style={{ fontSize: '0.75rem', opacity: 0.9 }}>Tap for Emergency</span>
            </button>
          </div>
        </div>

        {/* Live AI Guidance Display */}
        <div className="glass-panel animate-slide-up" style={{ padding: '1.25rem', marginBottom: '1.5rem', background: 'linear-gradient(135deg, white, var(--accent-blue-bg))', border: '1px solid var(--accent-blue-bg)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <div style={{ background: 'var(--accent-blue)', color: 'white', padding: '0.5rem', borderRadius: '10px' }}>
              <Bot size={20} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.9rem', margin: 0 }}>Vanguard AI Assistant</h4>
              <span style={{ fontSize: '0.7rem', color: 'var(--accent-blue)', fontWeight: '600' }}>Live Guidance</span>
            </div>
          </div>
          <div style={{ background: 'white', padding: '1rem', borderRadius: '12px', border: '1px solid var(--panel-border)', fontSize: '0.875rem', position: 'relative' }}>
             <p style={{ margin: 0, color: 'var(--text-primary)' }}>"System check complete. All emergency exits in your sector are clear. Head to **Zone B** if you feel unsafe."</p>
             <div style={{ position: 'absolute', bottom: '-8px', left: '20px', width: '16px', height: '16px', background: 'white', transform: 'rotate(45deg)', borderRight: '1px solid var(--panel-border)', borderBottom: '1px solid var(--panel-border)' }}></div>
          </div>
          <button 
            onClick={() => navigate('/chatbot')}
            style={{ width: '100%', marginTop: '1.25rem', padding: '0.75rem', borderRadius: '10px', border: 'none', background: 'var(--accent-blue)', color: 'white', fontWeight: '600', cursor: 'pointer', fontSize: '0.85rem' }}
          >
            Open Full Assistant
          </button>
        </div>

        {/* Action Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <button onClick={() => navigate('/map')} className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', border: 'none', cursor: 'pointer' }}>
            <div style={{ background: 'var(--accent-blue-bg)', padding: '0.75rem', borderRadius: '12px', color: 'var(--accent-blue)' }}><MapIcon size={24} /></div>
            <span style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-primary)' }}>View Map</span>
          </button>
          <button onClick={() => navigate('/chatbot')} className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', border: 'none', cursor: 'pointer' }}>
            <div style={{ background: 'var(--accent-blue-bg)', padding: '0.75rem', borderRadius: '12px', color: 'var(--accent-blue)' }}><Bot size={24} /></div>
            <span style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-primary)' }}>AI Assistant</span>
          </button>
          <button className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', border: 'none', cursor: 'pointer' }}>
            <div style={{ background: '#fffbeb', padding: '0.75rem', borderRadius: '12px', color: 'var(--accent-orange)' }}><BookOpen size={24} /></div>
            <span style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-primary)' }}>Emergency<br/>Contacts</span>
          </button>
          <button className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', border: 'none', cursor: 'pointer' }}>
            <div style={{ background: '#fef2f2', padding: '0.75rem', borderRadius: '12px', color: 'var(--accent-red)' }}><Bell size={24} /></div>
            <span style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-primary)' }}>Notifications</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GuestView;
