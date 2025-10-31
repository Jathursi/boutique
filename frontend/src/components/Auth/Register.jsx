// src/components/Auth/Register.jsx
import React, { useEffect, useRef, useState } from 'react';
import Login from './Login';
import axios from 'axios';
// import './Login.css'; // ← Uncomment this!

function Register({ onClose }) {
  const modalRef = useRef(null);
  const [showLogin, setShowLogin] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    role: 'user', // default role
  });
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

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

  // Switch to Login
  if (showLogin) {
    return (
      <Login
        onClose={() => {
          setShowLogin(false);
          onClose();
        }}
      />
    );
  }

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError(''); // Clear error on change
    setSuccess('');
  };

  const handleConfirmPasswordChange = (e) => {
    setConfirmPassword(e.target.value);
    setError('');
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validate password match
    if (formData.password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!formData.full_name || !formData.email || !formData.password) {
      setError('All fields are required');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        'http://localhost:8081/api/users/signup',
        formData,
        { headers: { 'Content-Type': 'application/json' } }
      );

      setSuccess('Signup successful! Redirecting to login...');
      setTimeout(() => {
        setShowLogin(true); // Switch to Login modal
      }, 1500);

    } catch (err) {
      const msg = err.response?.data?.error || err.message || 'Signup failed';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-modal-backdrop" onClick={handleBackdropClick}>
      <div className="login-modal" ref={modalRef}>
        <h2 className="login-modal__title">Create Account</h2>

        {/* Success / Error Messages */}
        {success && <p className="login-modal__success">{success}</p>}
        {error && <p className="login-modal__error">{error}</p>}

        <form className="login-modal__form" onSubmit={handleSubmit}>
          <label className="login-modal__label">Full Name</label>
          <input
            type="text"
            name="full_name"
            placeholder="John Doe"
            className="login-modal__input"
            value={formData.full_name}
            onChange={handleChange}
            required
            autoFocus
          />

          <label className="login-modal__label">Email</label>
          <input
            type="email"
            name="email"
            placeholder="john@example.com"
            className="login-modal__input"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label className="login-modal__label">Password</label>
          <input
            type="password"
            name="password"
            placeholder="••••••••"
            className="login-modal__input"
            value={formData.password}
            onChange={handleChange}
            required
            minLength="6"
          />

          <label className="login-modal__label">Confirm Password</label>
          <input
            type="password"
            placeholder="••••••••"
            className="login-modal__input"
            value={confirmPassword}
            onChange={handleConfirmPasswordChange}
            required
          />

          <button
            type="submit"
            className="login-modal__submit"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <p className="login-modal__footer">
          Already have an account?{' '}
          <a
            href="#"
            className="login-modal__link"
            onClick={(e) => {
              e.stopPropagation();
              setShowLogin(true);
            }}
          >
            Login
          </a>
        </p>
      </div>
    </div>
  );
}

export default Register;