// src/components/Auth/ForgetPass.jsx
import React, { useEffect, useRef } from 'react';
// import './Login.css'; // Reuses Login.css

function ForgetPass({ onClose, onBackToLogin }) {
  const modalRef = useRef(null);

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

  return (
    <div className="login-modal-backdrop" onClick={handleBackdropClick}>
      <div className="login-modal" ref={modalRef}>
        <h2 className="login-modal__title">Reset Password</h2>

        <p className="login-modal__subtitle">
          Enter your email and we'll send you a link to reset your password.
        </p>

        <form className="login-modal__form" onSubmit={(e) => e.preventDefault()}>
          <label className="login-modal__label">Email</label>
          <input
            type="email"
            placeholder="your@email.com"
            className="login-modal__input"
            required
            autoFocus
          />

          <button type="submit" className="login-modal__submit">
            Send Reset Link
          </button>
        </form>

        <p className="login-modal__footer">
          <a
            href="#"
            className="login-modal__link"
            onClick={(e) => {
              e.stopPropagation();
              onBackToLogin(); // Go back to Login
            }}
          >
            Back to Login
          </a>
        </p>
      </div>
    </div>
  );
}

export default ForgetPass;