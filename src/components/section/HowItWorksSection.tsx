"use client";

import { useEffect, useRef } from "react";

const STEPS = [
  {
    number: "01",
    title: "User Banao",
    description:
      "Admin naya user profile create karta hai — saari details, permissions aur verification data ke saath.",
    icon: "👤",
  },
  {
    number: "02",
    title: "Loan Assign Karo",
    description:
      "Eligibility check karne ke baad admin loan issue karta hai — amount, terms aur repayment plan sab set hota hai.",
    icon: "💰",
  },
  {
    number: "03",
    title: "Repayment Karo",
    description:
      "User EMI ya direct payment se loan chukata hai — system mein sab automatically track hota hai.",
    icon: "📲",
  },
  {
    number: "04",
    title: "Monitor Karo",
    description:
      "Admin dashboard se loan status, repayment history aur outstanding balance kabhi bhi dekh sakte ho.",
    icon: "📊",
  },
];

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("hiw-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Noto+Sans:wght@400;500;600&display=swap');

#how-it-works {
  font-family: 'Noto Sans', sans-serif;
  background: #F5F9FF;
  position: relative;
  padding: 100px 56px;
  overflow: hidden;
}

.hiw-bg-grid {
  position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(24,95,165,0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(24,95,165,0.06) 1px, transparent 1px);
  background-size: 48px 48px;
  pointer-events: none; z-index: 0;
}

.hiw-orb-center {
  position: absolute;
  width: 600px; height: 300px; border-radius: 50%;
  background: radial-gradient(circle, rgba(24,95,165,0.08) 0%, transparent 70%);
  top: 50%; left: 50%; transform: translate(-50%, -50%);
  pointer-events: none; z-index: 0;
}

.hiw-inner {
  position: relative; z-index: 5;
  max-width: 1100px; margin: 0 auto; text-align: center;
}

.hiw-badge {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 6px 16px;
  background: rgba(24,95,165,0.08);
  border: 0.5px solid rgba(24,95,165,0.25);
  border-radius: 100px;
  font-size: 12px; color: #185FA5; font-weight: 500;
  margin-bottom: 20px; letter-spacing: 0.5px;
}
.hiw-badge-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: #185FA5;
  animation: hiw-pulse 1.8s ease-in-out infinite;
}
@keyframes hiw-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(0.6); }
}

.hiw-title {
  font-family: 'Syne', sans-serif;
  font-size: 42px; font-weight: 700;
  color: #0C1A2E; letter-spacing: -1.4px;
  line-height: 1.1; margin-bottom: 14px;
}
.hiw-title .hl-blue  { color: #185FA5; }
.hiw-title .hl-light { color: #378ADD; }

.hiw-sub {
  font-size: 15px; line-height: 1.75;
  color: #6B7C93;
  max-width: 480px; margin: 0 auto 72px;
}
.hiw-sub strong { color: #3A4D63; font-weight: 600; }

/* ── Steps row ── */
.hiw-steps {
  display: flex; align-items: flex-start;
  justify-content: center; gap: 0;
  opacity: 0; transform: translateY(28px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.hiw-visible { opacity: 1 !important; transform: translateY(0) !important; }

.hiw-step {
  flex: 1; position: relative;
  display: flex; flex-direction: column; align-items: center;
  padding: 0 16px;
}

/* connector line between steps */
.hiw-step:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 28px;
  left: calc(50% + 36px);
  width: calc(100% - 72px);
  height: 0.5px;
  background: linear-gradient(90deg, rgba(24,95,165,0.35), rgba(24,95,165,0.08));
}

.hiw-num-wrap {
  position: relative; z-index: 2;
  width: 56px; height: 56px; border-radius: 50%;
  background: rgba(24,95,165,0.10);
  border: 0.5px solid rgba(24,95,165,0.28);
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 20px;
  transition: background 0.25s, border-color 0.25s, transform 0.25s;
}
.hiw-step:hover .hiw-num-wrap {
  background: rgba(24,95,165,0.18);
  border-color: rgba(24,95,165,0.55);
  transform: scale(1.08);
}

.hiw-step-icon {
  font-size: 20px; line-height: 1;
}

.hiw-step-num {
  position: absolute;
  top: -8px; right: -8px;
  width: 20px; height: 20px; border-radius: 50%;
  background: #185FA5;
  font-family: 'Syne', sans-serif;
  font-size: 10px; font-weight: 700; color: #fff;
  display: flex; align-items: center; justify-content: center;
}

.hiw-card {
  background: #ffffff;
  border: 0.5px solid rgba(24,95,165,0.12);
  border-radius: 14px;
  padding: 20px 18px;
  text-align: center;
  width: 100%;
  transition: background 0.25s, border-color 0.25s;
  box-shadow: 0 2px 16px rgba(24,95,165,0.05);
}
.hiw-step:hover .hiw-card {
  background: #EBF3FD;
  border-color: rgba(24,95,165,0.28);
}

.hiw-step-title {
  font-family: 'Syne', sans-serif;
  font-size: 15px; font-weight: 700; color: #0C1A2E;
  margin-bottom: 8px; letter-spacing: -0.2px;
}

.hiw-step-desc {
  font-size: 13px; line-height: 1.7;
  color: #6B7C93;
}

/* stagger */
.hiw-step:nth-child(1) { transition-delay: 0s; }
.hiw-step:nth-child(2) { transition-delay: 0.1s; }
.hiw-step:nth-child(3) { transition-delay: 0.2s; }
.hiw-step:nth-child(4) { transition-delay: 0.3s; }

/* ── Bottom note ── */
.hiw-bottom {
  margin-top: 56px;
  display: flex; align-items: center;
  justify-content: center; gap: 8px;
  font-size: 13px; color: #8FA3BA;
}
.hiw-bottom-dot {
  width: 4px; height: 4px; border-radius: 50%;
  background: #185FA5;
}

.section-divider {
  position: absolute; bottom: 0; left: 0; right: 0;
  height: 0.5px;
  background: linear-gradient(90deg, transparent, rgba(24,95,165,0.15), transparent);
}

@media (max-width: 820px) {
  #how-it-works { padding: 72px 24px; }
  .hiw-title { font-size: 30px; }
  .hiw-steps { flex-direction: column; align-items: center; gap: 28px; }
  .hiw-step { max-width: 340px; width: 100%; padding: 0; }
  .hiw-step:not(:last-child)::after { display: none; }
}
      `}</style>

      <section id="how-it-works">
        <div className="hiw-bg-grid" />
        <div className="hiw-orb-center" />

        <div className="hiw-inner">

          <div className="hiw-badge">
            <span className="hiw-badge-dot" />
            Kaise kaam karta hai
          </div>

          <h2 className="hiw-title">
            Sirf <span className="hl-purple">4 steps</span> mein{" "}
            <span className="hl-green">loan manage</span> karo
          </h2>

          <p className="hiw-sub">
            User onboarding se lekar loan tracking tak —{" "}
            <strong>admin dashboard sab handle karta hai</strong>, bilkul
            seamlessly.
          </p>

          <div className="hiw-steps" ref={sectionRef}>
            {STEPS.map((step, idx) => (
              <div className="hiw-step" key={idx}>
                <div className="hiw-num-wrap">
                  <span className="hiw-step-icon">{step.icon}</span>
                  <span className="hiw-step-num">{step.number}</span>
                </div>
                <div className="hiw-card">
                  <div className="hiw-step-title">{step.title}</div>
                  <div className="hiw-step-desc">{step.description}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="hiw-bottom">
            <span className="hiw-bottom-dot" />
            Poora process secure aur automated hai
            <span className="hiw-bottom-dot" />
          </div>

        </div>

        <div className="section-divider" />
      </section>
    </>
  );
}