import { useState, useEffect } from 'react';
import { ShieldAlert, AlertTriangle, Activity, Map, Users, BrainCircuit, CheckSquare, Clock, Database, AlertOctagon } from 'lucide-react';
import { getIncidentHistory } from '../utils/db';

const AdminDashboard = ({ activeIncident, resolveEmergency }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Poll for history updates
    const timer = setInterval(() => {
      setHistory(getIncidentHistory());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}>
      
      {/* Top Status Bar */}
      <div style={{ display: 'flex', gap: '1.5rem' }}>
        <div className="glass-panel" style={{ flex: 1, padding: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Command Center</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>System Operational • DB Sync: Online</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 'bold', fontFamily: 'Outfit' }}>
              {currentTime.toLocaleTimeString()}
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              {currentTime.toLocaleDateString()}
            </div>
          </div>
        </div>
        
        {activeIncident ? (
          <div className="pulse-animation glass-panel" style={{ background: 'rgba(255, 51, 102, 0.1)', border: '1px solid var(--accent-red)', padding: '1.25rem', width: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-red)', fontWeight: 'bold', marginBottom: '0.25rem' }}>
              <AlertTriangle size={20} /> ACTIVE CRISIS
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}>Lockdown procedures initiated.</div>
          </div>
        ) : (
          <div className="glass-panel" style={{ background: 'rgba(0, 230, 118, 0.05)', padding: '1.25rem', width: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-green)', fontWeight: 'bold', marginBottom: '0.25rem' }}>
              <Activity size={20} /> ALL CLEAR
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>No active incidents.</div>
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '1.5rem', flex: 1 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Main Incident Map Area */}
          <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', height: '400px' }}>
            <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--panel-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Map size={20} />
                <h3 style={{ fontSize: '1.1rem' }}>Live Property Map</h3>
              </div>
            </div>
            
            <div style={{ flex: 1, position: 'relative', background: '#0a0e17' }}>
              <div style={{ position: 'absolute', inset: 0, opacity: 0.1, backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
              
              <div style={{ position: 'absolute', top: '10%', left: '10%', width: '30%', height: '40%', border: '2px solid rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                <span style={{ position: 'absolute', top: 5, left: 10, fontSize: '10px', color: 'gray' }}>West Wing</span>
              </div>
              <div style={{ position: 'absolute', top: '10%', right: '10%', width: '40%', height: '80%', border: '2px solid rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                <span style={{ position: 'absolute', top: 5, left: 10, fontSize: '10px', color: 'gray' }}>East Wing</span>
                
                {activeIncident && (
                  <>
                    <div className="pulse-animation" style={{ position: 'absolute', top: '40%', left: '30%', width: '100px', height: '100px', background: 'var(--accent-red-glow)', borderRadius: '50%', filter: 'blur(20px)' }}></div>
                    <div style={{ position: 'absolute', top: '45%', left: '35%', display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 10 }}>
                      <ShieldAlert color="var(--accent-red)" size={32} />
                      <span className="badge badge-red" style={{ marginTop: '0.25rem', background: '#111827' }}>{activeIncident.location}</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Database History Section */}
          <div className="glass-panel" style={{ padding: '1.5rem', flex: 1 }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Database size={20} /> Incident Log History
            </h3>
            {history.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '200px', overflowY: 'auto' }}>
                {history.map((inc) => (
                  <div key={inc.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', borderLeft: `3px solid ${inc.status === 'Active' ? 'var(--accent-red)' : 'var(--accent-green)'}` }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                        <span style={{ fontWeight: 'bold' }}>{inc.type}</span>
                        <span className={`badge ${inc.status === 'Active' ? 'badge-red' : 'badge-green'}`} style={{ fontSize: '0.65rem' }}>{inc.status}</span>
                      </div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>{inc.location} • ID: {inc.id}</div>
                    </div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Clock size={12} /> {new Date(inc.time).toLocaleTimeString()}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>No past incidents recorded in the database.</p>
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* AI Triage Analysis Display */}
          {activeIncident && (
            <div className="glass-panel animate-slide-up" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, white, #fff7ed)', border: '1px solid #ffedd5' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <div style={{ background: 'var(--accent-orange)', color: 'white', padding: '0.5rem', borderRadius: '10px' }}>
                  <BrainCircuit size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1rem', margin: 0 }}>AI Triage Analysis</h3>
                  <span style={{ fontSize: '0.7rem', color: 'var(--accent-orange)', fontWeight: 'bold' }}>SYSTEM PRIORITY: {activeIncident.priority}</span>
                </div>
              </div>
              <div style={{ background: '#111827', color: 'white', padding: '1.25rem', borderRadius: '16px', position: 'relative', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                <div style={{ fontSize: '0.875rem', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
                   Detected: <span style={{ color: 'var(--accent-red)', fontWeight: 'bold' }}>{activeIncident.type} Emergency</span>
                </div>
                <p style={{ margin: 0, fontSize: '0.875rem', opacity: 0.9 }}>
                  "Analyzing thermal signatures and movement patterns. High confidence of structural integrity issues. Dispatching **Medical Team A** to West Wing immediately."
                </p>
                <div style={{ position: 'absolute', top: '-8px', left: '20px', width: '16px', height: '16px', background: '#111827', transform: 'rotate(45deg)' }}></div>
              </div>
            </div>
          )}

          {/* Action Orchestration */}
          <div className="glass-panel" style={{ padding: '1.5rem', flex: 1 }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Users size={20} /> Deployment Status
            </h3>
            
            {activeIncident ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ borderLeft: '2px solid var(--accent-green)', paddingLeft: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                    <h4 style={{ fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><CheckSquare size={14} color="var(--accent-green)" /> First Responders</h4>
                    <span className="badge badge-green">Assigned</span>
                  </div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Security Officer Davis en route.</p>
                </div>
                
                <button 
                  className="btn btn-outline" 
                  style={{ marginTop: 'auto', borderColor: 'var(--accent-red)', color: 'var(--accent-red)' }}
                  onClick={resolveEmergency}
                >
                  Resolve Incident
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '150px', color: 'var(--text-secondary)', textAlign: 'center' }}>
                <AlertOctagon size={32} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                <p>Standing by for anomalies.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
