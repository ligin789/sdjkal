import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const roles = [
  'evtol operator',
  'home',
  'ground handler',
  'vertiports',
  'customer portal'
];

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');

  const handleRegister = () => {
    if (name && email && role) {
      navigate('/home');
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', backgroundColor: '#1a2332' }}>
      <div style={{ backgroundColor: '#2c3e5f', padding: '40px', borderRadius: '8px', width: '400px', boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>
        <h2 style={{ color: '#fff', marginBottom: '30px', textAlign: 'center', fontSize: '24px' }}>Register</h2>
        
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: '#a0aec0', marginBottom: '8px', fontSize: '14px' }}>
            Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '4px',
              border: '1px solid #4a6080',
              backgroundColor: '#1a2332',
              color: '#fff',
              fontSize: '14px'
            }}
            placeholder="Enter your name"
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: '#a0aec0', marginBottom: '8px', fontSize: '14px' }}>
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '4px',
              border: '1px solid #4a6080',
              backgroundColor: '#1a2332',
              color: '#fff',
              fontSize: '14px'
            }}
            placeholder="Enter your email"
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: '#a0aec0', marginBottom: '8px', fontSize: '14px' }}>
            Role
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '4px',
              border: '1px solid #4a6080',
              backgroundColor: '#1a2332',
              color: '#fff',
              fontSize: '14px'
            }}
          >
            <option value="">Select a role</option>
            {roles.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        <button
          onClick={handleRegister}
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: '#5dd3b3',
            color: '#1a2332',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: '500',
            fontSize: '16px'
          }}
        >
          Register
        </button>

        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <button
            onClick={() => navigate('/')}
            style={{
              color: '#5dd3b3',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '14px',
              textDecoration: 'underline'
            }}
          >
            Back to Welcome
          </button>
        </div>
      </div>
    </div>
  );
}
