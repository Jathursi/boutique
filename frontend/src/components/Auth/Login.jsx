// src/components/Auth/Login.jsx
import React, { useEffect, useRef, useState } from 'react';
import Register from './Register';
import ForgetPass from './ForgetPass';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
// import './Login.css'; // ← Uncomment this!

function Login({ onClose }) {
  const modalRef = useRef(null);
  const [showRegister, setShowRegister] = useState(false);
  const [showForgetPass, setShowForgetPass] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Login form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // Close on ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  // Close on outside click
  const handleBackdropClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  // Show Register modal
  if (showRegister) {
    return (
      <Register
        onClose={() => {
          setShowRegister(false);
          onClose();
        }}
      />
    );
  }

  // Show ForgetPass modal
  if (showForgetPass) {
    return (
      <ForgetPass
        onClose={() => {
          setShowForgetPass(false);
          onClose();
        }}
        onBackToLogin={() => setShowForgetPass(false)}
      />
    );
  }

  // Handle login submit
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:8081/api/users/login', { 
        email, 
        password 
      }, {
        withCredentials: true
      });

      if (res && res.data) {
        // Save role (and token if backend sends it)
        localStorage.setItem('role', res.data.role);
        if (res.data.token) {
          localStorage.setItem('token', res.data.token);
        }

        // Implement "Remember me"
        if (rememberMe) {
          localStorage.setItem('rememberMe', 'true');
        } else {
          localStorage.removeItem('rememberMe');
        }

        // Close modal and navigate based on role
        onClose(); // Close modal first

        setTimeout(() => {
          if (res.data.role === 'admin') {
            navigate('/adminpage');
          } else {
            navigate('/userpage');
          }
        }, 300); // Small delay for smooth UX

      } else {
        throw new Error('Invalid response from server');
      }
    } catch (err) {
      console.error('Login error:', err);
      if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else {
        setError('Login failed. Please check your credentials.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-modal-backdrop" onClick={handleBackdropClick}>
      <div className="login-modal" ref={modalRef}>
        <h2 className="login-modal__title">Login</h2>

        {/* Error Message */}
        {error && <p className="login-modal__error">{error}</p>}

        <form className="login-modal__form" onSubmit={handleLogin}>
          <label className="login-modal__label">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="login-modal__input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoFocus
            disabled={loading}
          />

          <label className="login-modal__label">Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            className="login-modal__input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
          />

          {/* Remember Me + Forgot Password */}
          <div className="login-modal__options">
            <label className="login-modal__checkbox-label">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="login-modal__checkbox"
                disabled={loading}
              />
              <span>Remember me</span>
            </label>

            <a
              href="#"
              className="login-modal__link"
              onClick={(e) => {
                e.stopPropagation();
                setShowForgetPass(true);
              }}
            >
              Forgot Password?
            </a>
          </div>

          <button 
            type="submit" 
            className="login-modal__submit"
            disabled={loading || !email || !password}
          >
            {loading ? 'Signing In...' : 'Login'}
          </button>
        </form>

        <p className="login-modal__footer">
          Don't have an account?{' '}
          <a
            href="#"
            className="login-modal__link"
            onClick={(e) => {
              e.stopPropagation();
              setShowRegister(true);
            }}
          >
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;