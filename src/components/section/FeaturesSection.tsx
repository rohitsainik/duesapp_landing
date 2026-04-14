"use client";

import { FEATURES } from "@/lib/constants";
import { useEffect, useRef } from "react";
import { Feature } from "@/types/page";

function FeatureCard({ icon: Icon, title, description, gradient }: Feature) {
  return (
    <div className="feature-card group">
      <div className={`feature-icon-wrap bg-gradient-to-br ${gradient}`}>
        <Icon />
      </div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-desc">{description}</p>
      <div className="feature-glow" />
    </div>
  );
}

export default function FeaturesSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("features-visible");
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

#features {
  font-family: 'Noto Sans', sans-serif;
  background: #ffffff;
  position: relative;
  padding: 100px 56px;
  overflow: hidden;
}

.features-bg-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(24,95,165,0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(24,95,165,0.06) 1px, transparent 1px);
  background-size: 48px 48px;
  pointer-events: none;
  z-index: 0;
}

.features-orb-left {
  position: absolute;
  width: 480px; height: 480px; border-radius: 50%;
  background: radial-gradient(circle, rgba(24,95,165,0.10) 0%, transparent 70%);
  top: -100px; left: -80px;
  pointer-events: none; z-index: 0;
}

.features-orb-right {
  position: absolute;
  width: 380px; height: 380px; border-radius: 50%;
  background: radial-gradient(circle, rgba(55,138,221,0.07) 0%, transparent 70%);
  bottom: -60px; right: -60px;
  pointer-events: none; z-index: 0;
}

.features-inner {
  position: relative; z-index: 5;
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
}

.features-badge {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 6px 16px;
  background: rgba(24,95,165,0.08);
  border: 0.5px solid rgba(24,95,165,0.25);
  border-radius: 100px;
  font-size: 12px; color: #185FA5; font-weight: 500;
  margin-bottom: 20px; letter-spacing: 0.5px;
}
.badge-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: #185FA5;
  animation: feat-pulse 1.8s ease-in-out infinite;
}
@keyframes feat-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.65); }
}

.features-title {
  font-family: 'Syne', sans-serif;
  font-size: 45px; font-weight: 700;
  color: #0C1A2E;
  letter-spacing: -1.5px;
  line-height: 1.1;
  margin-bottom: 16px;
}
.features-title .hl-blue  { color: #185FA5; }
.features-title .hl-light { color: #378ADD; }

.features-sub {
  font-size: 16px; line-height: 1.75;
  color: #6B7C93;
  max-width: 520px; margin: 0 auto 64px;
}
.features-sub strong { color: #3A4D63; font-weight: 600; }

/* ── Card Grid ── */
.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  opacity: 0;
  transform: translateY(32px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.features-visible {
  opacity: 1 !important;
  transform: translateY(0) !important;
}

/* staggered children */
.features-grid .feature-card:nth-child(1) { transition-delay: 0s;    }
.features-grid .feature-card:nth-child(2) { transition-delay: 0.08s; }
.features-grid .feature-card:nth-child(3) { transition-delay: 0.16s; }
.features-grid .feature-card:nth-child(4) { transition-delay: 0.24s; }
.features-grid .feature-card:nth-child(5) { transition-delay: 0.32s; }
.features-grid .feature-card:nth-child(6) { transition-delay: 0.40s; }

.feature-card {
  position: relative;
  background: #F5F9FF;
  border: 0.5px solid rgba(24,95,165,0.13);
  border-radius: 18px;
  padding: 32px 26px 28px;
  text-align: left;
  cursor: default;
  transition: border-color 0.25s, transform 0.25s, background 0.25s;
  overflow: hidden;
}
.feature-card:hover {
  background: #EBF3FD;
  border-color: rgba(24,95,165,0.32);
  transform: translateY(-4px);
}

.feature-icon-wrap {
  width: 48px; height: 48px; border-radius: 12px;
  display: flex; align-items: center; justify-content: center;
  font-size: 20px;
  margin-bottom: 20px;
  flex-shrink: 0;
  background: rgba(24,95,165,0.10);
  border: 0.5px solid rgba(24,95,165,0.18);
  color: #185FA5;
}

.feature-title {
  font-family: 'Syne', sans-serif;
  font-size: 16px; font-weight: 700;
  color: #0C1A2E; margin-bottom: 10px;
  letter-spacing: -0.2px;
}

.feature-desc {
  font-size: 13.5px; line-height: 1.72;
  color: #6B7C93;
}

.feature-glow {
  position: absolute;
  inset: 0; border-radius: 18px;
  background: linear-gradient(135deg, rgba(24,95,165,0.06), rgba(55,138,221,0.04));
  opacity: 0;
  transition: opacity 0.3s;
  pointer-events: none;
}
.feature-card:hover .feature-glow { opacity: 1; }

/* ── Bottom CTA strip ── */
.features-cta-strip {
  margin-top: 64px;
  display: flex; align-items: center;
  justify-content: center; gap: 16px;
  flex-wrap: wrap;
}
.cta-strip-text {
  font-size: 15px; color: #6B7C93;
}
.cta-strip-text strong { color: #3A4D63; font-weight: 600; }

.btn-strip-primary {
  padding: 12px 26px;
  background: #185FA5; border: none; border-radius: 9px;
  color: #fff; font-size: 14px; font-weight: 600;
  cursor: pointer; font-family: 'Noto Sans', sans-serif;
  transition: background 0.2s, transform 0.15s;
}
.btn-strip-primary:hover { background: #1266B3; transform: translateY(-1px); }

.btn-strip-ghost {
  padding: 12px 26px;
  border: 0.5px solid rgba(24,95,165,0.25);
  border-radius: 9px; background: transparent;
  color: #185FA5; font-size: 14px; font-weight: 500;
  cursor: pointer; font-family: 'Noto Sans', sans-serif;
  transition: all 0.2s;
}
.btn-strip-ghost:hover {
  background: rgba(24,95,165,0.07);
  border-color: rgba(24,95,165,0.4);
  color: #0C447C;
}

/* ── Divider line ── */
.section-divider {
  position: absolute; bottom: 0; left: 0; right: 0;
  height: 0.5px;
  background: linear-gradient(90deg, transparent, rgba(24,95,165,0.15), transparent);
}

@media (max-width: 900px) {
  #features { padding: 72px 24px; }
  .features-title { font-size: 32px; }
  .features-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 560px) {
  .features-grid { grid-template-columns: 1fr; }
}
      `}</style>

      <section id="features">
        <div className="features-bg-grid" />
        <div className="features-orb-left" />
        <div className="features-orb-right" />

        <div className="features-inner">

          {/* Badge */}
          <div className="features-badge">
            <span className="badge-dot" />
            Admin ke liye banaya gaya
          </div>

          {/* Title */}
          <h2 className="features-title">
            Sab kuch ek jagah —{" "}
            <span className="hl-purple">powerful</span> aur{" "}
            <span className="hl-green">fast</span>
          </h2>

          {/* Subtitle */}
          <p className="features-sub">
            Users manage karo, loans assign karo, repayments track karo.{" "}
            <strong>Admin dashboard</strong> mein sab kuch ready hai — simple
            aur secure.
          </p>

          {/* Cards */}
          <div className="features-grid" ref={gridRef}>
            {FEATURES.map((feature, idx) => (
              <FeatureCard key={idx} {...feature} />
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="features-cta-strip">
            <p className="cta-strip-text">
              <strong>Ready ho?</strong> Abhi apna account banao aur shuru karo.
            </p>
            <button className="btn-strip-primary">Get Started — Free</button>
            <button className="btn-strip-ghost">Demo dekhein</button>
          </div>

        </div>

        <div className="section-divider" />
      </section>
    </>
  );
}