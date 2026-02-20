import { useNavigate } from 'react-router-dom';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', backgroundColor: '#1a2332', color: '#fff' }}>
      <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '20px' }}>Velos</h1>
      <p style={{ fontSize: '18px', marginBottom: '40px', color: '#a0aec0' }}>Workflow Management System</p>
      
      <div style={{ display: 'flex', gap: '20px' }}>
        <button
          onClick={() => navigate('/login')}
          style={{
            padding: '12px 32px',
            fontSize: '16px',
            backgroundColor: '#5dd3b3',
            color: '#1a2332',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: '500'
          }}
        >
          Login
        </button>
        
        <button
          onClick={() => navigate('/register')}
          style={{
            padding: '12px 32px',
            fontSize: '16px',
            backgroundColor: 'transparent',
            color: '#5dd3b3',
            border: '2px solid #5dd3b3',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: '500'
          }}
        >
          Register
        </button>
      </div>
    </div>
  );
}
