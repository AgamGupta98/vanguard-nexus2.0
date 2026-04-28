import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, Bot, User, ShieldCheck, Map as MapIcon, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ChatbotPage = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hello! I am Vanguard AI, powered by Google Gemini API. How can I assist with your safety today?' },
    { role: 'bot', text: 'I can help you locate safe zones, check system status, or guide you through emergency protocols.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessages = [...messages, { role: 'user', text: input }];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    // Simulated Google AI (Gemini) Response
    setTimeout(() => {
      let response = "I'm analyzing the current situation using Vanguard's mesh network. Please hold on.";
      let hasMapLink = false;

      if (input.toLowerCase().includes('fire') || input.toLowerCase().includes('smoke')) {
        response = "EMERGENCY ALERT: Fire detected in East Wing. 1. Head to the nearest fire exit. 2. Stay low to avoid smoke. 3. I have marked the safest evacuation route on your map.";
        hasMapLink = true;
      } else if (input.toLowerCase().includes('map') || input.toLowerCase().includes('where') || input.toLowerCase().includes('safe')) {
        response = "The nearest Safe Zone is the Main Courtyard. You can view the live path on the Interactive Map.";
        hasMapLink = true;
      } else if (input.toLowerCase().includes('hello') || input.toLowerCase().includes('hi')) {
        response = "Hello! Vanguard AI is online. I am connected to Google AI Services for real-time triage and guidance. What's on your mind?";
      }

      setMessages(prev => [...prev, { role: 'bot', text: response, hasMapLink }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#f8fafc' }}>
      
      {/* Header */}
      <div style={{ padding: '1.25rem 1rem', display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid var(--panel-border)', background: 'white', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', display: 'flex' }}>
          <ArrowLeft size={24} />
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1 }}>
          <div style={{ background: 'linear-gradient(135deg, #4285F4, #34A853)', color: 'white', padding: '0.6rem', borderRadius: '14px', boxShadow: '0 4px 10px rgba(66, 133, 244, 0.3)' }}>
            <Sparkles size={20} />
          </div>
          <div>
            <h2 style={{ fontSize: '1rem', margin: 0, fontWeight: '700' }}>Vanguard AI</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
               <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-green)' }}></div>
               <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Powered by Google Gemini</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div ref={scrollRef} style={{ flex: 1, padding: '1.5rem 1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ 
            display: 'flex', 
            justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
            alignItems: 'flex-start',
            gap: '0.75rem'
          }}>
            {msg.role === 'bot' && (
              <div style={{ background: 'white', padding: '0.5rem', borderRadius: '12px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)', border: '1px solid var(--panel-border)' }}>
                <Bot size={16} color="#4285F4" />
              </div>
            )}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: '85%' }}>
              <div style={{ 
                padding: '1rem 1.25rem', 
                borderRadius: msg.role === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                background: msg.role === 'user' ? 'var(--accent-blue)' : 'white',
                color: msg.role === 'user' ? 'white' : 'var(--text-primary)',
                fontSize: '0.9rem',
                lineHeight: '1.5',
                boxShadow: msg.role === 'user' ? '0 10px 20px rgba(37, 99, 235, 0.15)' : '0 4px 15px rgba(0,0,0,0.03)',
                border: msg.role === 'bot' ? '1px solid var(--panel-border)' : 'none'
              }}>
                {msg.text}
              </div>
              
              {msg.hasMapLink && (
                <button 
                  onClick={() => navigate('/map')}
                  style={{ 
                    display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1rem', background: 'var(--accent-blue-bg)', color: 'var(--accent-blue)', border: 'none', borderRadius: '12px', fontSize: '0.8rem', fontWeight: '600', cursor: 'pointer', alignSelf: 'flex-start'
                  }}
                >
                  <MapIcon size={14} /> Open Live Map
                </button>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <div style={{ background: 'white', padding: '0.5rem', borderRadius: '12px', border: '1px solid var(--panel-border)' }}>
              <Bot size={16} color="#4285F4" />
            </div>
            <div style={{ display: 'flex', gap: '4px' }}>
              <div className="pulse-animation" style={{ width: '6px', height: '6px', background: '#cbd5e1', borderRadius: '50%' }}></div>
              <div className="pulse-animation" style={{ width: '6px', height: '6px', background: '#cbd5e1', borderRadius: '50%', animationDelay: '0.2s' }}></div>
              <div className="pulse-animation" style={{ width: '6px', height: '6px', background: '#cbd5e1', borderRadius: '50%', animationDelay: '0.4s' }}></div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div style={{ padding: '1.25rem 1rem 2rem 1rem', background: 'white', borderTop: '1px solid var(--panel-border)' }}>
        <form onSubmit={handleSend} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', maxWidth: '800px', margin: '0 auto', width: '100%' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Google AI about safety..." 
              style={{ 
                width: '100%',
                padding: '1.1rem 1.5rem', 
                borderRadius: '20px', 
                border: '1px solid var(--panel-border)',
                background: '#f8fafc',
                outline: 'none',
                fontSize: '0.9rem',
                transition: 'all 0.3s'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--accent-blue)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--panel-border)'}
            />
          </div>
          <button type="submit" disabled={!input.trim()} style={{ 
            width: '52px', height: '52px', borderRadius: '18px', background: 'var(--accent-blue)', color: 'white', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 16px rgba(37, 99, 235, 0.2)', transition: 'all 0.3s'
          }}>
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatbotPage;
