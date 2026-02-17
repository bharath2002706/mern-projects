import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [step, setStep] = useState('register'); // "register" or "verify"
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:3001/api/auth/register', {
        name,
        email,
        password
      });
      alert(res.data.message); // "OTP sent to email"
      setStep('verify');
    } catch (err) {
      alert(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:3001/api/auth/verify-otp', {
        email,
        otp
      });
      alert(res.data.message); // "Verification successful"
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.error || 'OTP verification failed');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    try {
      await axios.post('http://localhost:3001/api/auth/login-with-otp', { email });
      alert('OTP resent to your email');
    } catch (err) {
      alert('Failed to resend OTP');
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={step === 'register' ? handleRegister : handleOtpVerify} style={styles.form}>
        <h2 style={styles.title}>{step === 'register' ? 'Register' : 'Verify OTP'}</h2>

        {step === 'register' && (
          <>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
              style={styles.input}
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              style={styles.input}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              style={styles.input}
            />
          </>
        )}

        {step === 'verify' && (
          <>
            <p style={{ textAlign: 'center' }}>
              We sent an OTP to <strong>{email}</strong>. Enter it below.
            </p>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={e => setOtp(e.target.value)}
              required
              style={styles.input}
            />
            <button
              type="button"
              style={{ ...styles.button, backgroundColor: '#007bff', marginTop: '10px' }}
              onClick={handleResendOtp}
            >
              Resend OTP
            </button>
          </>
        )}

        <button type="submit" disabled={loading} style={styles.button}>
          {loading
            ? (step === 'register' ? 'Registering...' : 'Verifying...')
            : (step === 'register' ? 'Register' : 'Verify OTP')}
        </button>

        {step === 'register' && (
          <p style={styles.linkText}>
            Already have an account? <a href="/login">Login</a>
          </p>
        )}
      </form>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    padding: '50px',
    backgroundColor: '#f7f7f7',
    minHeight: '100vh'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    width: '300px',
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 0 10px rgba(0,0,0,0.1)'
  },
  title: {
    textAlign: 'center',
    marginBottom: '20px',
    color: '#333'
  },
  input: {
    padding: '10px',
    margin: '10px 0',
    borderRadius: '5px',
    border: '1px solid #ccc'
  },
  button: {
    padding: '10px',
    backgroundColor: '#28a745',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  linkText: {
    textAlign: 'center',
    marginTop: '15px',
    fontSize: '14px'
  }
};

export default Register;
