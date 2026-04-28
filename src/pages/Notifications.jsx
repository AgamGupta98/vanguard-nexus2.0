import { ArrowLeft, Bell, Info, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Notifications = () => {
  const navigate = useNavigate();
  
  const notifications = [
    { id: 1, type: 'emergency', title: 'System Drill Scheduled', message: 'There will be a routine safety drill tomorrow at 10:00 AM.', time: '2h ago', icon: Info, color: 'var(--accent-blue)' },
    { id: 2, type: 'alert', title: 'Security Alert', message: 'Unauthorized access detected in North Perimeter. Team responding.', time: '5h ago', icon: ShieldAlert, color: 'var(--accent-red)' },
    { id: 3, type: 'status', title: 'System Check Complete', message: 'All mesh network nodes are operating at optimal efficiency.', time: '1d ago', icon: CheckCircle2, color: 'var(--accent-green)' },
  ];

  return (
    <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#f8fafc' }}>
      <div style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid var(--panel-border)', background: 'white' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}>
          <ArrowLeft size={24} />
        </button>
        <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Notifications</h2>
      </div>

      <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {notifications.map((notif) => (
          <div key={notif.id} className="glass-panel" style={{ padding: '1.25rem', display: 'flex', gap: '1rem', alignItems: 'flex-start', background: 'white' }}>
            <div style={{ background: `${notif.color}15`, padding: '0.75rem', borderRadius: '12px', color: notif.color }}>
              <notif.icon size={24} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                <h3 style={{ fontSize: '1rem', margin: 0 }}>{notif.title}</h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{notif.time}</span>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0 }}>{notif.message}</p>
            </div>
          </div>
        ))}

        <div style={{ textAlign: 'center', padding: '2rem', opacity: 0.5 }}>
           <Bell size={48} style={{ marginBottom: '1rem' }} />
           <p style={{ fontSize: '0.875rem' }}>You're all caught up!</p>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
