import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [contact, setContact] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOtp = () => {
    if (contact) {
      setOtpSent(true);
    }
  };

  const handleVerify = () => {
    if (otp) {
      navigate('/home');
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', backgroundColor: '#1a2332' }}>
      <div style={{ backgroundColor: '#2c3e5f', padding: '40px', borderRadius: '8px', width: '400px', boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>
        <h2 style={{ color: '#fff', marginBottom: '30px', textAlign: 'center', fontSize: '24px' }}>Login</h2>
        
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: '#a0aec0', marginBottom: '8px', fontSize: '14px' }}>
            Mobile / Email
          </label>
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            disabled={otpSent}
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '4px',
              border: '1px solid #4a6080',
              backgroundColor: '#1a2332',
              color: '#fff',
              fontSize: '14px'
            }}
            placeholder="Enter mobile or email"
          />
        </div>

        {!otpSent ? (
          <button
            onClick={handleSendOtp}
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
            Send OTP
          </button>
        ) : (
          <>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', color: '#a0aec0', marginBottom: '8px', fontSize: '14px' }}>
                Enter OTP
              </label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '4px',
                  border: '1px solid #4a6080',
                  backgroundColor: '#1a2332',
                  color: '#fff',
                  fontSize: '14px'
                }}
                placeholder="Enter 6-digit OTP"
                maxLength={6}
              />
            </div>
            
            <button
              onClick={handleVerify}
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
              Verify
            </button>
          </>
        )}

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
