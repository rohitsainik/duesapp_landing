"use client";

import { useState } from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Noto+Sans:wght@400;500;600&display=swap');

        #contact {
          font-family: 'Noto Sans', sans-serif;
          background: #ffffff;
          position: relative;
          padding: 100px 56px;
          overflow: hidden;
        }

        .contact-bg-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(24,95,165,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(24,95,165,0.06) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none; z-index: 0;
        }

        .contact-orb-left {
          position: absolute;
          width: 420px; height: 420px; border-radius: 50%;
          background: radial-gradient(circle, rgba(24,95,165,0.10) 0%, transparent 70%);
          top: -80px; left: -80px;
          pointer-events: none; z-index: 0;
        }
        .contact-orb-right {
          position: absolute;
          width: 320px; height: 320px; border-radius: 50%;
          background: radial-gradient(circle, rgba(55,138,221,0.08) 0%, transparent 70%);
          bottom: -60px; right: -40px;
          pointer-events: none; z-index: 0;
        }

        .contact-inner {
          position: relative; z-index: 5;
          max-width: 1100px; margin: 0 auto;
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 64px; align-items: start;
        }

        /* ── LEFT ── */
        .contact-left {}

        .contact-badge {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 6px 16px;
          background: rgba(24,95,165,0.08);
          border: 0.5px solid rgba(24,95,165,0.25);
          border-radius: 100px;
          font-size: 12px; color: #185FA5; font-weight: 500;
          margin-bottom: 20px; letter-spacing: 0.5px;
        }
        .contact-badge-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #185FA5;
          animation: contact-pulse 1.8s ease-in-out infinite;
        }
        @keyframes contact-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.6); }
        }

        .contact-title {
          font-family: 'Syne', sans-serif;
          font-size: 50px; font-weight: 700;
          color: #0C1A2E; letter-spacing: -1.3px;
          line-height: 1.12; margin-bottom: 16px;
        }
        .contact-title .hl-blue  { color: #185FA5; }
        .contact-title .hl-dark  { color: #0C1A2E; }

        .contact-sub {
          font-size: 15px; line-height: 1.75;
          color: #6B7C93;
          max-width: 400px; margin-bottom: 40px;
        }
        .contact-sub strong { color: #3A4D63; font-weight: 600; }

        /* info items */
        .contact-info { display: flex; flex-direction: column; gap: 16px; }

        .contact-info-item {
          display: flex; align-items: center; gap: 14px;
          padding: 14px 18px;
          background: #F5F9FF;
          border: 0.5px solid rgba(24,95,165,0.15);
          border-radius: 12px;
          transition: background 0.2s, border-color 0.2s;
        }
        .contact-info-item:hover {
          background: #EBF3FD;
          border-color: rgba(24,95,165,0.35);
        }

        .info-icon-wrap {
          width: 38px; height: 38px; border-radius: 10px;
          background: rgba(24,95,165,0.10);
          border: 0.5px solid rgba(24,95,165,0.20);
          display: flex; align-items: center; justify-content: center;
          color: #185FA5; font-size: 15px; flex-shrink: 0;
        }

        .info-label { font-size: 11px; color: #8FA3BA; margin-bottom: 2px; }
        .info-value { font-size: 13.5px; color: #1A2B3C; font-weight: 600; }

        /* ── RIGHT FORM ── */
        .contact-form-card {
          background: #F5F9FF;
          border: 0.5px solid rgba(24,95,165,0.18);
          border-radius: 20px;
          padding: 36px 32px;
        }

        .form-title {
          font-family: 'Syne', sans-serif;
          font-size: 18px; font-weight: 700; color: #0C1A2E;
          margin-bottom: 6px; letter-spacing: -0.3px;
        }
        .form-sub {
          font-size: 13px; color: #7A90A8;
          margin-bottom: 28px; line-height: 1.6;
        }

        .form-group { margin-bottom: 18px; }

        .form-label {
          display: block;
          font-size: 12px; font-weight: 500;
          color: #5A7290;
          margin-bottom: 7px; letter-spacing: 0.3px;
        }

        .form-input,
        .form-textarea {
          width: 100%;
          background: #ffffff;
          border: 0.5px solid rgba(24,95,165,0.20);
          border-radius: 10px;
          padding: 12px 14px;
          font-size: 14px; color: #0C1A2E;
          font-family: 'Noto Sans', sans-serif;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
          box-sizing: border-box;
        }
        .form-input::placeholder,
        .form-textarea::placeholder { color: #A8BECC; }
        .form-input:focus,
        .form-textarea:focus {
          border-color: #185FA5;
          background: #F0F7FF;
        }
        .form-textarea { resize: none; height: 110px; }

        .btn-submit {
          width: 100%;
          padding: 13px;
          background: #185FA5;
          border: none; border-radius: 10px;
          color: #ffffff; font-size: 14px; font-weight: 600;
          cursor: pointer; font-family: 'Noto Sans', sans-serif;
          transition: background 0.2s, transform 0.15s;
          display: flex; align-items: center;
          justify-content: center; gap: 8px;
          margin-top: 8px;
        }
        .btn-submit:hover { background: #1266B3; transform: translateY(-1px); }
        .btn-submit:active { transform: translateY(0); }

        /* success toast */
        .success-toast {
          display: flex; align-items: center; gap: 10px;
          padding: 12px 16px;
          background: rgba(24,95,165,0.07);
          border: 0.5px solid rgba(24,95,165,0.25);
          border-radius: 10px; margin-bottom: 18px;
          font-size: 13px; color: #185FA5; font-weight: 500;
        }
        .toast-icon {
          width: 22px; height: 22px; border-radius: 50%;
          background: rgba(24,95,165,0.12);
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; flex-shrink: 0; color: #185FA5;
        }

        .section-divider {
          position: absolute; bottom: 0; left: 0; right: 0;
          height: 0.5px;
          background: linear-gradient(90deg, transparent, rgba(24,95,165,0.15), transparent);
        }

        @media (max-width: 860px) {
          #contact { padding: 72px 24px; }
          .contact-inner { grid-template-columns: 1fr; gap: 40px; }
          .contact-title { font-size: 30px; }
          .contact-form-card { padding: 28px 20px; }
        }
      `}</style>

      <section id="contact">
        <div className="contact-bg-grid" />
        <div className="contact-orb-left" />
        <div className="contact-orb-right" />

        <div className="contact-inner">

          {/* ── Left ── */}
          <div className="contact-left">
            <div className="contact-badge">
              <span className="contact-badge-dot" />
              Baat karo hamare saath
            </div>

            <h2 className="contact-title">
              Koi bhi sawaal ho,<br />
              <span className="hl-blue">hum yahan hain</span>
            </h2>

            <p className="contact-sub">
              Platform ke baare mein kuch poochna hai ya demo schedule karna hai?{" "}
              <strong>Form fill karo ya directly contact karo</strong> — reply
              milegi jaldi.
            </p>

            <div className="contact-info">
              <div className="contact-info-item">
                <div className="info-icon-wrap">
                  <FaEnvelope />
                </div>
                <div>
                  <div className="info-label">Email karein</div>
                  <div className="info-value">support@loansathi.com</div>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="info-icon-wrap">
                  <FaPhoneAlt />
                </div>
                <div>
                  <div className="info-label">Call karein</div>
                  <div className="info-value">+91 98765 43210</div>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="info-icon-wrap">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <div className="info-label">Address</div>
                  <div className="info-value">12th Floor, Fintech Hub, Bengaluru</div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right Form ── */}
          <div className="contact-form-card">
            <div className="form-title">Message bhejo</div>
            <div className="form-sub">
              Hum 24 ghante ke andar jawab denge — pakka.
            </div>

            {submitted && (
              <div className="success-toast">
                <div className="toast-icon">✓</div>
                Message mil gaya! Jaldi reply karenge.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Aapka naam
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Poora naam likhein"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="aap@example.com"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Aapka message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Yahan likhein kya poochna hai..."
                  className="form-textarea"
                />
              </div>

              <button type="submit" className="btn-submit">
                Message bhejo →
              </button>
            </form>
          </div>

        </div>

        <div className="section-divider" />
      </section>
    </>
  );
}