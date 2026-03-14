import React, { useState, useEffect, useCallback } from 'react';
import { X, Send, CheckCircle } from 'lucide-react';
import './ContactModal.css';

const initialForm = { name: '', phone: '', email: '', company: '', message: '' };

export default function ContactModal({ open, onClose }) {
  const [form, setForm] = useState(initialForm);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    // Simulate submission — replace with real API call
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 1200);
  };

  const handleClose = useCallback(() => {
    onClose();
    // Reset after animation
    setTimeout(() => {
      setForm(initialForm);
      setSent(false);
    }, 300);
  }, [onClose]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && open) handleClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, handleClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <div
      className={`modal-overlay${open ? ' modal-overlay--open' : ''}`}
      onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
    >
      <div className="modal" role="dialog" aria-modal="true">
        <button className="modal__close" onClick={handleClose} aria-label="Close">
          <X size={20} />
        </button>

        {sent ? (
          <div className="modal__success">
            <div className="modal__success-icon"><CheckCircle size={28} /></div>
            <h3>Message Sent!</h3>
            <p>
              Thank you for reaching out. Our team will get back to you within 24 hours.
            </p>
          </div>
        ) : (
          <>
            <h2 className="modal__title">Connect with an Expert</h2>
            <p className="modal__subtitle">
              Submit the form to connect with our team and start selling
            </p>

            <form onSubmit={handleSubmit}>
              <div className="modal__row">
                <div className="modal__field">
                  <label className="modal__label">Full Name <span>*</span></label>
                  <input
                    className="modal__input"
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    required
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>
                <div className="modal__field">
                  <label className="modal__label">Mobile Phone <span>*</span></label>
                  <input
                    className="modal__input"
                    type="tel"
                    name="phone"
                    placeholder="+1 (555) 123-4567"
                    required
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="modal__row">
                <div className="modal__field">
                  <label className="modal__label">Email <span>*</span></label>
                  <input
                    className="modal__input"
                    type="email"
                    name="email"
                    placeholder="john@company.com"
                    required
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="modal__field">
                  <label className="modal__label">Company <span>*</span></label>
                  <input
                    className="modal__input"
                    type="text"
                    name="company"
                    placeholder="Your Company"
                    required
                    value={form.company}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="modal__field modal__field--full">
                <label className="modal__label">Message <span>*</span></label>
                <textarea
                  className="modal__textarea"
                  name="message"
                  placeholder="Tell us about your ticket selling business and how we can help..."
                  required
                  value={form.message}
                  onChange={handleChange}
                />
              </div>

              <button className="modal__submit" type="submit" disabled={sending}>
                {sending ? 'Sending...' : <><Send size={16} /> Send Message</>}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
