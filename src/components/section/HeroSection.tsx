"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const loanRows = [
  {
    initials: "RS",
    name: "Rahul Sharma",
    type: "Personal Loan",
    amount: "₹50,000",
    status: "Active",
    avatarClass: "av-blue",
  },
  {
    initials: "PK",
    name: "Priya Kumari",
    type: "Business Loan",
    amount: "₹1,20,000",
    status: "Active",
    avatarClass: "av-teal",
  },
  {
    initials: "AM",
    name: "Anil Mehta",
    type: "Home Loan",
    amount: "₹2,50,000",
    status: "Pending",
    avatarClass: "av-amber",
  },
];

export default function HeroSection() {
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = notifRef.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(-12px)";
    const t = setTimeout(() => {
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Noto+Sans:wght@400;500;600&display=swap');

        .hero-section * { box-sizing: border-box; margin: 0; padding: 0; }

        .hero-section {
          font-family: 'Noto Sans', sans-serif;
          background: #ffffff;
          min-height: 100vh;
          width: 100%;
          color: #0C1A2E;
          position: relative;
          overflow: hidden;
        }

        .hero-bg-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(24,95,165,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(24,95,165,0.06) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
          z-index: 0;
        }

        .hero-orb-1 {
          position: absolute;
          width: 560px; height: 560px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(24,95,165,0.10) 0%, transparent 70%);
          top: -140px; left: -120px;
          pointer-events: none;
          z-index: 0;
        }

        .hero-orb-2 {
          position: absolute;
          width: 400px; height: 400px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(55,138,221,0.08) 0%, transparent 70%);
          bottom: -60px; right: -80px;
          pointer-events: none;
          z-index: 0;
        }

        /* ── HERO BODY ── */
        .hero-body {
          position: relative; z-index: 5;
          display: flex; align-items: center;
          justify-content: space-between;
          gap: 56px;
          padding: 80px 56px 100px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .hero-left { flex: 1; max-width: 560px; }

        .hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 6px 14px;
          background: rgba(24,95,165,0.08);
          border: 0.5px solid rgba(24,95,165,0.25);
          border-radius: 100px;
          font-size: 12px; color: #185FA5; font-weight: 500;
          margin-bottom: 24px; letter-spacing: 0.4px;
        }
        .badge-pulse {
          width: 7px; height: 7px; border-radius: 50%;
          background: #185FA5;
          animation: hero-pulse 1.8s ease-in-out infinite;
        }
        @keyframes hero-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.45; transform: scale(0.65); }
        }

        .hero-title {
          font-family: 'Syne', sans-serif;
          font-size: 50px; font-weight: 700;
          line-height: 1.18;
          letter-spacing: -1px;
          color: #0C1A2E;
          margin-bottom: 20px;
        }
        .hl-blue  { color: #185FA5; }
        .hl-light { color: #378ADD; }

        @media (max-width: 1100px) {
          .hero-title { font-size: 36px; letter-spacing: -0.8px; }
        }
        @media (max-width: 900px) {
          .hero-title { font-size: 30px; letter-spacing: -0.5px; }
        }

        .hero-sub {
          font-size: 16px; line-height: 1.78;
          color: #6B7C93;
          margin-bottom: 36px;
          max-width: 460px;
        }
        .hero-sub strong { color: #3A4D63; font-weight: 600; }

        .hero-actions {
          display: flex; gap: 14px;
          align-items: center; flex-wrap: wrap;
          margin-bottom: 52px;
        }

        .btn-cta-primary {
          padding: 14px 30px;
          background: #185FA5; border: none; border-radius: 10px;
          color: #fff; font-size: 15px; font-weight: 600;
          cursor: pointer;
          font-family: 'Noto Sans', sans-serif;
          display: flex; align-items: center; gap: 10px;
          transition: background 0.2s, transform 0.15s;
          text-decoration: none;
        }
        .btn-cta-primary:hover { background: #1266B3; transform: translateY(-2px); }

        .cta-arrow {
          width: 20px; height: 20px; border-radius: 50%;
          background: rgba(255,255,255,0.22);
          display: flex; align-items: center;
          justify-content: center; font-size: 12px;
        }

        .btn-cta-ghost {
          padding: 14px 30px;
          border: 0.5px solid rgba(24,95,165,0.25);
          border-radius: 10px; background: transparent;
          color: #185FA5;
          font-size: 15px; font-weight: 500;
          cursor: pointer;
          font-family: 'Noto Sans', sans-serif;
          transition: all 0.2s;
          text-decoration: none;
        }
        .btn-cta-ghost:hover {
          background: rgba(24,95,165,0.07);
          border-color: rgba(24,95,165,0.4);
          color: #0C447C;
        }

        .hero-stats {
          display: flex; gap: 0; flex-wrap: wrap;
        }
        .stat-item {
          padding-right: 28px;
          margin-right: 28px;
          border-right: 0.5px solid rgba(24,95,165,0.15);
        }
        .stat-item:last-child { border-right: none; margin-right: 0; padding-right: 0; }
        .stat-num {
          font-family: 'Syne', sans-serif;
          font-size: 26px; font-weight: 700; color: #0C1A2E;
          letter-spacing: -0.5px; line-height: 1;
        }
        .stat-lbl {
          font-size: 12px; color: #8FA3BA;
          margin-top: 4px; font-weight: 400;
        }

        /* ── DASHBOARD CARD ── */
        .hero-right {
          flex: 1; max-width: 490px; position: relative;
        }

        .floating-notif {
          position: absolute;
          top: -18px; left: -20px; z-index: 10;
          background: #ffffff;
          border: 0.5px solid rgba(24,95,165,0.25);
          border-radius: 12px;
          padding: 11px 15px;
          box-shadow: 0 4px 24px rgba(24,95,165,0.10);
          display: flex; align-items: center; gap: 10px;
          min-width: 196px;
        }
        .notif-icon {
          width: 32px; height: 32px; border-radius: 8px;
          background: rgba(24,95,165,0.10);
          border: 0.5px solid rgba(24,95,165,0.20);
          display: flex; align-items: center;
          justify-content: center; font-size: 14px;
          flex-shrink: 0; color: #185FA5;
        }
        .notif-title { font-size: 12px; color: #1A2B3C; font-weight: 500; }
        .notif-time { font-size: 10px; color: #8FA3BA; margin-top: 2px; }

        .dashboard-card {
          background: #F5F9FF;
          border: 0.5px solid rgba(24,95,165,0.15);
          border-radius: 18px;
          padding: 22px;
          box-shadow: 0 2px 32px rgba(24,95,165,0.07);
        }

        .dc-header {
          display: flex; align-items: center;
          justify-content: space-between;
          margin-bottom: 18px;
        }
        .dc-title {
          font-family: 'Syne', sans-serif;
          font-size: 11px; font-weight: 600;
          color: #8FA3BA;
          text-transform: uppercase; letter-spacing: 1.2px;
        }
        .dc-live {
          display: flex; align-items: center; gap: 5px;
          font-size: 11px; color: #0F6E56; font-weight: 500;
        }
        .live-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #1D9E75;
          animation: hero-pulse 1.8s ease-in-out infinite;
        }

        .metrics-grid {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 10px; margin-bottom: 16px;
        }
        .metric-box {
          background: #ffffff;
          border: 0.5px solid rgba(24,95,165,0.12);
          border-radius: 10px; padding: 13px;
        }
        .metric-val {
          font-family: 'Syne', sans-serif;
          font-size: 18px; font-weight: 700; color: #0C1A2E;
          letter-spacing: -0.3px; line-height: 1;
        }
        .metric-lbl { font-size: 11px; color: #8FA3BA; margin-top: 4px; }
        .metric-tag {
          font-size: 10px; font-weight: 500;
          margin-top: 5px;
        }
        .tag-green { color: #0F6E56; }
        .tag-amber { color: #854F0B; }

        .loan-list { display: flex; flex-direction: column; gap: 8px; }
        .loan-row {
          display: flex; align-items: center;
          justify-content: space-between;
          padding: 10px 13px;
          background: #ffffff;
          border: 0.5px solid rgba(24,95,165,0.10);
          border-radius: 9px;
          transition: background 0.15s, border-color 0.15s;
        }
        .loan-row:hover {
          background: #EBF3FD;
          border-color: rgba(24,95,165,0.22);
        }
        .loan-info { display: flex; align-items: center; gap: 10px; }
        .loan-avatar {
          width: 30px; height: 30px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; font-weight: 600; flex-shrink: 0;
        }
        .av-blue  { background: rgba(24,95,165,0.12);  color: #185FA5; }
        .av-teal  { background: rgba(15,110,86,0.12);  color: #0F6E56; }
        .av-amber { background: rgba(133,79,11,0.12);  color: #854F0B; }
        .loan-name { font-size: 13px; color: #1A2B3C; font-weight: 500; }
        .loan-type { font-size: 11px; color: #8FA3BA; margin-top: 1px; }
        .loan-right { text-align: right; }
        .loan-amount {
          font-family: 'Syne', sans-serif;
          font-size: 14px; font-weight: 700; color: #0C1A2E;
          letter-spacing: -0.2px;
        }
        .loan-status {
          display: inline-block;
          font-size: 10px; padding: 2px 8px;
          border-radius: 100px; font-weight: 500;
          margin-top: 3px;
        }
        .status-active {
          background: rgba(15,110,86,0.10); color: #0F6E56;
          border: 0.5px solid rgba(15,110,86,0.25);
        }
        .status-pending {
          background: rgba(133,79,11,0.10); color: #854F0B;
          border: 0.5px solid rgba(133,79,11,0.25);
        }

        .floating-receipt {
          position: absolute;
          bottom: -22px; right: -22px; z-index: 10;
          background: #ffffff;
          border: 0.5px solid rgba(24,95,165,0.18);
          border-radius: 13px;
          padding: 15px 18px;
          box-shadow: 0 4px 24px rgba(24,95,165,0.10);
          min-width: 175px;
        }
        .receipt-lbl { font-size: 11px; color: #8FA3BA; margin-bottom: 6px; }
        .receipt-amount {
          font-family: 'Syne', sans-serif;
          font-size: 24px; font-weight: 700; color: #185FA5;
          letter-spacing: -0.5px; margin-bottom: 10px;
        }
        .receipt-row {
          display: flex; justify-content: space-between;
          font-size: 11px; color: #8FA3BA;
          margin-bottom: 4px;
        }
        .receipt-row span:last-child { color: #3A4D63; }
        .receipt-paid { color: #0F6E56 !important; font-weight: 600; }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .hero-body { flex-direction: column; padding: 40px 24px 64px; gap: 40px; }
          .hero-title { font-size: 38px; letter-spacing: -1px; }
          .hero-right { max-width: 100%; width: 100%; }
          .floating-notif { display: none; }
          .floating-receipt { right: 0; bottom: -28px; }
        }
      `}</style>

      <section className="hero-section">
        <div className="hero-bg-grid" />
        <div className="hero-orb-1" />
        <div className="hero-orb-2" />

        <div className="hero-body">

          {/* Left: Text */}
          <div className="hero-left">
            <div className="hero-badge">
              <span className="badge-pulse" />
              1000+ admins ka bharosa
            </div>

            <h1 className="hero-title">
              Loan manage karo,<br />
              <span className="hl-blue">aasaan</span> aur<br />
              <span className="hl-light">secure</span> tarike se
            </h1>

            <p className="hero-sub">
              Borrowers banao, loans create karo, repayments track karo —{" "}
              <strong>sab kuch ek hi jagah.</strong> Admin ke liye designed,
              simple aur fast.
            </p>

            <div className="hero-actions">
              <Link href="/register" className="btn-cta-primary">
                Abhi shuru karein
                <span className="cta-arrow">→</span>
              </Link>
              <a href="#features" className="btn-cta-ghost">
                Features dekhein
              </a>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-num">₹2.4Cr+</div>
                <div className="stat-lbl">Total loans managed</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">5,000+</div>
                <div className="stat-lbl">Receipts generated</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">99.9%</div>
                <div className="stat-lbl">Uptime guaranteed</div>
              </div>
            </div>
          </div>

          {/* Right: Dashboard preview */}
          <div className="hero-right">

            <div className="floating-notif" ref={notifRef}>
              <div className="notif-icon">✓</div>
              <div>
                <div className="notif-title">Receipt generate ho gayi!</div>
                <div className="notif-time">Abhi abhi · Rahul Sharma</div>
              </div>
            </div>

            <div className="dashboard-card">
              <div className="dc-header">
                <span className="dc-title">Loan Dashboard</span>
                <span className="dc-live">
                  <span className="live-dot" />
                  Live
                </span>
              </div>

              <div className="metrics-grid">
                <div className="metric-box">
                  <div className="metric-val">42</div>
                  <div className="metric-lbl">Active Loans</div>
                  <div className="metric-tag tag-green">+3 is maah</div>
                </div>
                <div className="metric-box">
                  <div className="metric-val">₹8.2L</div>
                  <div className="metric-lbl">Outstanding</div>
                  <div className="metric-tag tag-amber">Pending</div>
                </div>
                <div className="metric-box">
                  <div className="metric-val">18</div>
                  <div className="metric-lbl">Receipts Aaj</div>
                  <div className="metric-tag tag-green">Collected</div>
                </div>
              </div>

              <div className="loan-list">
                {loanRows.map((loan) => (
                  <div className="loan-row" key={loan.initials}>
                    <div className="loan-info">
                      <div className={`loan-avatar ${loan.avatarClass}`}>
                        {loan.initials}
                      </div>
                      <div>
                        <div className="loan-name">{loan.name}</div>
                        <div className="loan-type">{loan.type}</div>
                      </div>
                    </div>
                    <div className="loan-right">
                      <div className="loan-amount">{loan.amount}</div>
                      <span
                        className={`loan-status ${
                          loan.status === "Active"
                            ? "status-active"
                            : "status-pending"
                        }`}
                      >
                        {loan.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="floating-receipt">
              <div className="receipt-lbl">Latest Receipt</div>
              <div className="receipt-amount">₹12,500</div>
              <div className="receipt-row">
                <span>Borrower</span>
                <span>Rahul S.</span>
              </div>
              <div className="receipt-row">
                <span>Date</span>
                <span>Aaj</span>
              </div>
              <div className="receipt-row">
                <span>Status</span>
                <span className="receipt-paid">Paid ✓</span>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}