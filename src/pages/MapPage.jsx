import { ArrowLeft, Navigation, MapPin, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MapPage = () => {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid var(--panel-border)', background: 'white' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}>
          <ArrowLeft size={24} />
        </button>
        <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Interactive Map</h2>
      </div>

      <div style={{ flex: 1, position: 'relative', background: '#f3f4f6', overflow: 'hidden' }}>
        {/* Placeholder for Map - Beautifully Styled */}
        <div style={{ 
          position: 'absolute', inset: 0, 
          backgroundImage: 'radial-gradient(#d1d5db 1px, transparent 1px)', 
          backgroundSize: '20px 20px',
          opacity: 0.5
        }}></div>
        
        {/* Search Bar on Map */}
        <div style={{ position: 'absolute', top: '1rem', left: '1rem', right: '1rem', zIndex: 10 }}>
          <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', padding: '0.75rem 1rem', gap: '0.75rem', background: 'var(--glass-bg)' }}>
            <Search size={18} color="var(--text-secondary)" />
            <input 
              type="text" 
              placeholder="Search safe zones, hospitals..." 
              style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '0.875rem' }}
            />
          </div>
        </div>

        {/* Map Pins */}
        <div style={{ position: 'absolute', top: '40%', left: '30%', textAlign: 'center' }}>
          <div className="pulse-animation" style={{ background: 'var(--accent-red)', width: '16px', height: '16px', borderRadius: '50%', border: '3px solid white', boxShadow: '0 0 10px rgba(0,0,0,0.2)' }}></div>
          <div style={{ background: 'white', padding: '2px 8px', borderRadius: '4px', fontSize: '10px', fontWeight: 'bold', marginTop: '4px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>FIRE</div>
        </div>

        {/* Helpers / Responders */}
        <div style={{ position: 'absolute', top: '55%', left: '45%', textAlign: 'center', transition: 'all 2s ease-in-out' }}>
           <div style={{ background: 'var(--accent-blue)', padding: '4px', borderRadius: '50%', border: '2px solid white', boxShadow: '0 0 10px var(--accent-blue-bg)' }}>
              <Navigation size={12} color="white" style={{ transform: 'rotate(45deg)' }} />
           </div>
           <div style={{ background: 'var(--accent-blue)', color: 'white', padding: '1px 6px', borderRadius: '4px', fontSize: '8px', fontWeight: 'bold', marginTop: '2px' }}>HELPER-01</div>
        </div>

        <div style={{ position: 'absolute', top: '35%', left: '60%', textAlign: 'center' }}>
           <div style={{ background: 'var(--accent-blue)', padding: '4px', borderRadius: '50%', border: '2px solid white', boxShadow: '0 0 10px var(--accent-blue-bg)' }}>
              <Navigation size={12} color="white" style={{ transform: 'rotate(180deg)' }} />
           </div>
           <div style={{ background: 'var(--accent-blue)', color: 'white', padding: '1px 6px', borderRadius: '4px', fontSize: '8px', fontWeight: 'bold', marginTop: '2px' }}>HELPER-02</div>
        </div>

        <div style={{ position: 'absolute', top: '65%', left: '75%', textAlign: 'center' }}>
          <div style={{ background: 'var(--accent-green)', width: '16px', height: '16px', borderRadius: '50%', border: '3px solid white', boxShadow: '0 0 10px rgba(0,0,0,0.2)' }}></div>
          <div style={{ background: 'white', padding: '2px 8px', borderRadius: '4px', fontSize: '10px', fontWeight: 'bold', marginTop: '4px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>SAFE ZONE</div>
        </div>

        {/* Location Controls */}
        <div style={{ position: 'absolute', bottom: '2rem', right: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <button className="glass-panel" style={{ width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer', background: 'white' }}>
            <Navigation size={20} color="var(--accent-blue)" />
          </button>
          <button className="glass-panel" style={{ width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer', background: 'white' }}>
            <MapPin size={20} color="var(--accent-red)" />
          </button>
        </div>

        {/* Info Card at Bottom */}
        <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', right: '5rem' }}>
           <div className="glass-panel animate-slide-up" style={{ padding: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div className="pulse-animation" style={{ background: 'var(--accent-blue-bg)', padding: '0.75rem', borderRadius: '12px', color: 'var(--accent-blue)' }}>
                <Navigation size={24} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.875rem', margin: 0 }}>Helper-01 (Davis)</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--accent-green)', margin: 0, fontWeight: 'bold' }}>Tracking • 250m away</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default MapPage;
