import { useState } from 'react';
import { User, Bell, Shield, Smartphone, Database, Save, CheckCircle, ChevronRight, History, Newspaper, MessageSquare } from 'lucide-react';

const Settings = ({ user }) => {
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState('general');

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const menuItems = [
    { id: 'general', label: 'Profile Settings', icon: User },
    { id: 'history', label: 'Activity History', icon: History },
    { id: 'news', label: 'Emergency News', icon: Newspaper },
    { id: 'chats', label: 'Chat Logs', icon: MessageSquare },
    { id: 'notifications', label: 'Alert Prefs', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    ...(user.role === 'admin' ? [{ id: 'system', label: 'Control Center', icon: Database }] : [])
  ];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '0 1rem 4rem 1rem' }}>
      
      <div style={{ marginBottom: '0.5rem' }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Account Hub</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Manage your Vanguard Nexus identity and preferences.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(200px, 280px) 1fr', gap: '2rem' }}>
        
        {/* Left Sidebar Menu */}
        <div className="glass-panel" style={{ padding: '0.75rem', height: 'fit-content', border: 'none', background: 'white', borderRadius: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            {menuItems.map((item) => (
              <button 
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="btn" 
                style={{ 
                  justifyContent: 'space-between', 
                  background: activeTab === item.id ? 'var(--accent-blue)' : 'transparent', 
                  color: activeTab === item.id ? 'white' : 'var(--text-secondary)',
                  border: 'none',
                  padding: '0.85rem 1.25rem',
                  borderRadius: '16px',
                  boxShadow: activeTab === item.id ? '0 8px 16px rgba(37, 99, 235, 0.2)' : 'none'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <item.icon size={18} />
                  <span style={{ fontSize: '0.9rem' }}>{item.label}</span>
                </div>
                {activeTab === item.id && <ChevronRight size={16} />}
              </button>
            ))}
          </div>
        </div>

        {/* Right Settings Form */}
        <div className="glass-panel animate-slide-up" style={{ padding: '2.5rem', background: 'white', borderRadius: '24px', border: 'none' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2.5rem', paddingBottom: '2.5rem', borderBottom: '1px solid var(--panel-border)' }}>
            <div style={{ width: '90px', height: '90px', borderRadius: '30px', background: 'linear-gradient(135deg, var(--accent-blue), #1e40af)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 'bold', color: 'white', boxShadow: '0 10px 20px rgba(37, 99, 235, 0.15)' }}>
              {user.name.charAt(0)}
            </div>
            <div>
              <h3 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{user.name}</h3>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <span className={`badge ${user.role === 'admin' ? 'badge-red' : 'badge-blue'}`} style={{ padding: '0.4rem 1rem', fontSize: '0.75rem' }}>{user.role.toUpperCase()}</span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>ID: {user.id}</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {activeTab === 'general' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: '600' }}>Full Name</label>
                    <input type="text" defaultValue={user.name} style={{ background: '#f8fafc', border: '1px solid var(--panel-border)', padding: '1rem', borderRadius: '12px', outline: 'none' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: '600' }}>Email Address</label>
                    <input type="email" defaultValue={`${user.name.toLowerCase().replace(' ', '.')}@vanguard.com`} style={{ background: '#f8fafc', border: '1px solid var(--panel-border)', padding: '1rem', borderRadius: '12px', outline: 'none' }} />
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '600' }}>Contact Number</label>
                  <input type="text" defaultValue="+1 (555) 012-3456" style={{ background: '#f8fafc', border: '1px solid var(--panel-border)', padding: '1rem', borderRadius: '12px', outline: 'none' }} />
                </div>
              </div>
            )}

            {activeTab === 'history' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <h4 style={{ marginBottom: '1rem' }}>Recent Activity</h4>
                {[1, 2, 3].map(i => (
                  <div key={i} style={{ padding: '1rem', border: '1px solid var(--panel-border)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontWeight: '600' }}>System Login</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Successfully logged in from mobile device.</div>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{i}h ago</div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'news' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <h4 style={{ marginBottom: '1rem' }}>Vanguard News Feed</h4>
                <div style={{ padding: '1.25rem', background: 'var(--accent-blue-bg)', borderRadius: '16px', color: 'var(--accent-blue)' }}>
                  <div style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>New Safety Protocols Released</div>
                  <p style={{ fontSize: '0.85rem', margin: 0 }}>Review the latest fire safety measures in the document center.</p>
                </div>
                <div style={{ padding: '1.25rem', background: '#f8fafc', borderRadius: '16px' }}>
                  <div style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Community Spotlight</div>
                  <p style={{ fontSize: '0.85rem', margin: 0 }}>Vanguard Nexus expanded to 10 new city sectors this month.</p>
                </div>
              </div>
            )}

            {activeTab === 'chats' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <h4 style={{ marginBottom: '1rem' }}>Chat History</h4>
                <div style={{ textAlign: 'center', padding: '3rem', opacity: 0.5 }}>
                  <MessageSquare size={48} style={{ marginBottom: '1rem' }} />
                  <p>No past conversations found.</p>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem', background: '#f8fafc', borderRadius: '16px' }}>
                  <div>
                    <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Push Notifications</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Critical alerts directly to screen.</div>
                  </div>
                  <div style={{ width: '44px', height: '24px', background: 'var(--accent-blue)', borderRadius: '22px', position: 'relative' }}>
                    <div style={{ position: 'absolute', right: '2px', top: '2px', width: '20px', height: '20px', background: 'white', borderRadius: '50%' }}></div>
                  </div>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--panel-border)' }}>
              {saved ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-green)', fontWeight: '600' }}>
                  <CheckCircle size={18} /> Profile successfully updated.
                </div>
              ) : (
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Last saved: Just now</div>
              )}
              <button type="submit" className="btn btn-primary" style={{ padding: '1rem 2.5rem', borderRadius: '14px' }}>
                <Save size={18} /> Update Profile
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Settings;
