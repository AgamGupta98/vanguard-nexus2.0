import { ArrowLeft, Phone, User, ShieldCheck, HeartPulse, Flame, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Contacts = () => {
  const navigate = useNavigate();

  const emergencyContacts = [
    { id: 1, name: 'Main Security', role: 'HQ Command', phone: '911-001', icon: ShieldCheck, color: 'var(--accent-red)' },
    { id: 2, name: 'Medical Station', role: 'East Wing', phone: '911-002', icon: HeartPulse, color: 'var(--accent-green)' },
    { id: 3, name: 'Fire Response', role: 'City Unit 4', phone: '911-003', icon: Flame, color: 'var(--accent-orange)' },
  ];

  const personalContacts = [
    { id: 4, name: 'Supervisor Sarah', role: 'Ops Lead', phone: '+1 555-0102' },
    { id: 5, name: 'Maintenance Desk', role: 'Facility Support', phone: '+1 555-0105' },
  ];

  const handleCall = (number) => {
    window.location.href = `tel:${number}`;
  };

  return (
    <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#f8fafc' }}>
      <div style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid var(--panel-border)', background: 'white' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}>
          <ArrowLeft size={24} />
        </button>
        <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Important Contacts</h2>
      </div>

      <div style={{ padding: '1rem' }}>
        <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', padding: '0.75rem 1rem', gap: '0.75rem', background: 'white', marginBottom: '1.5rem' }}>
          <Search size={18} color="var(--text-secondary)" />
          <input 
            type="text" 
            placeholder="Search contacts..." 
            style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '0.875rem' }}
          />
        </div>

        <section style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>SOS Direct Lines</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {emergencyContacts.map(contact => (
              <div key={contact.id} className="glass-panel" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white', borderLeft: `4px solid ${contact.color}` }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ color: contact.color, background: `${contact.color}15`, padding: '0.5rem', borderRadius: '10px' }}>
                    <contact.icon size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{contact.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{contact.role}</div>
                  </div>
                </div>
                <button onClick={() => handleCall(contact.phone)} style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent-blue-bg)', color: 'var(--accent-blue)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Phone size={18} />
                </button>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Personnel</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {personalContacts.map(contact => (
              <div key={contact.id} className="glass-panel" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ background: '#f1f5f9', padding: '0.5rem', borderRadius: '10px', color: 'var(--text-secondary)' }}>
                    <User size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{contact.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{contact.role}</div>
                  </div>
                </div>
                <button onClick={() => handleCall(contact.phone)} style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#f1f5f9', color: 'var(--text-primary)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Phone size={18} />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contacts;
