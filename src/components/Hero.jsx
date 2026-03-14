import React, { useEffect, useRef } from 'react'

function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const els = heroRef.current?.querySelectorAll('.hero-reveal') || []
    els.forEach((el, i) => {
      setTimeout(() => el.classList.add('hero-visible'), 300 + i * 180)
    })
  }, [])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,200;0,300;0,400;1,200;1,300;1,400&family=Montserrat:wght@200;300;400;500&display=swap');

        .hero-section {
          position: relative;
          width: 100%;
          height: 100vh;
          min-height: 600px;
          max-height: 960px;
          overflow: hidden;
          background: #0a0a0a;
        }

        /* ── Background image ── */
        .hero-bg {
          position: absolute;
          inset: 0;
          background-image: url('https://images.pexels.com/photos/10983783/pexels-photo-10983783.jpeg');
          background-size: cover;
          background-position: center 30%;
          filter: brightness(0.52);
          transform: scale(1.04);
          animation: heroZoom 12s ease-out forwards;
        }

        @keyframes heroZoom {
          from { transform: scale(1.08); }
          to   { transform: scale(1.0);  }
        }

        /* ── Gradient overlays ── */
        .hero-overlay-bottom {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(253,252,248,0.92) 0%,
            rgba(253,252,248,0.3)  28%,
            transparent            60%
          );
        }

        .hero-overlay-left {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to right,
            rgba(253,252,248,0.45) 0%,
            transparent            55%
          );
        }

        /* ── Content ── */
        .hero-content {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          padding: 0 clamp(24px, 7vw, 120px);
        }

        .hero-text {
          max-width: clamp(320px, 55vw, 720px);
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        /* eyebrow */
        .hero-eyebrow {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 24px;
        }

        .hero-eyebrow-line {
          width: 36px;
          height: 1px;
          background: #d4af37;
        }

        .hero-eyebrow-text {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(9px, 0.85vw, 11px);
          letter-spacing: 5px;
          text-transform: uppercase;
          color: #d4af37;
          font-weight: 500;
        }

        /* main heading */
        .hero-heading {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(42px, 7vw, 96px);
          font-weight: 200;
          line-height: 1.0;
          color: #fff;
          margin: 0 0 6px;
          letter-spacing: -1px;
        }

        .hero-heading-italic {
          font-style: italic;
          color: #d4af37;
          display: block;
        }

        /* sub heading */
        .hero-subheading {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(18px, 2.5vw, 32px);
          font-weight: 300;
          color: rgba(255,255,255,0.7);
          margin: 10px 0 28px;
          letter-spacing: 0.5px;
          font-style: italic;
        }

        /* divider */
        .hero-divider {
          width: 56px;
          height: 1px;
          background: linear-gradient(to right, #d4af37, transparent);
          margin-bottom: 28px;
        }

        /* body */
        .hero-body {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(12px, 1.1vw, 15px);
          line-height: 1.9;
          color: rgba(255,255,255,0.65);
          font-weight: 300;
          max-width: 460px;
          margin-bottom: 44px;
          letter-spacing: 0.3px;
        }

        /* CTA row */
        .hero-cta-row {
          display: flex;
          align-items: center;
          gap: 24px;
          flex-wrap: wrap;
        }

        .hero-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: #d4af37;
          border: none;
          color: #1a1a1a;
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(10px, 0.85vw, 11px);
          letter-spacing: 3.5px;
          text-transform: uppercase;
          font-weight: 600;
          padding: clamp(14px, 1.6vw, 18px) clamp(28px, 3vw, 44px);
          cursor: pointer;
          transition: background 0.3s, gap 0.3s, box-shadow 0.3s;
        }

        .hero-btn-primary:hover {
          background: #c9a227;
          gap: 18px;
          box-shadow: 0 8px 32px rgba(212,175,55,0.35);
        }

        .hero-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: transparent;
          border: none;
          color: rgba(255,255,255,0.75);
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(10px, 0.85vw, 11px);
          letter-spacing: 3px;
          text-transform: uppercase;
          font-weight: 500;
          cursor: pointer;
          padding: 0;
          transition: color 0.3s, gap 0.3s;
        }

        .hero-btn-secondary:hover {
          color: #fff;
          gap: 16px;
        }

        .hero-btn-secondary-line {
          width: 24px;
          height: 1px;
          background: currentColor;
          transition: width 0.3s;
        }

        .hero-btn-secondary:hover .hero-btn-secondary-line {
          width: 36px;
        }

        /* ── Right side floating badge ── */
        .hero-badge {
          position: absolute;
          right: clamp(24px, 6vw, 100px);
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .hero-badge-ring {
          width: 110px;
          height: 110px;
          border-radius: 50%;
          border: 1px solid rgba(212,175,55,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          animation: rotateBadge 18s linear infinite;
        }

        @keyframes rotateBadge {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }

        .hero-badge-inner {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: rgba(212,175,55,0.1);
          border: 1px solid rgba(212,175,55,0.25);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          animation: rotateBadge 18s linear infinite reverse;
        }

        .hero-badge-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 22px;
          font-weight: 300;
          color: #d4af37;
          line-height: 1;
        }

        .hero-badge-label {
          font-family: 'Montserrat', sans-serif;
          font-size: 7px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
          text-align: center;
          line-height: 1.4;
        }

        /* ── Bottom stats bar ── */
        .hero-stats {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          display: flex;
          align-items: stretch;
          background: rgba(253,252,248,0.96);
          backdrop-filter: blur(12px);
          border-top: 1px solid rgba(212,175,55,0.2);
        }

        .hero-stat {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: clamp(14px, 2vw, 22px) 12px;
          position: relative;
          text-decoration: none;
          transition: background 0.2s;
        }

        .hero-stat:hover { background: rgba(212,175,55,0.05); }

        .hero-stat + .hero-stat::before {
          content: '';
          position: absolute;
          left: 0; top: 20%; bottom: 20%;
          width: 1px;
          background: rgba(212,175,55,0.2);
        }

        .hero-stat-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(22px, 2.5vw, 32px);
          font-weight: 300;
          color: #1a1a1a;
          line-height: 1;
          margin-bottom: 4px;
        }

        .hero-stat-label {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(8px, 0.7vw, 10px);
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: rgba(0,0,0,0.4);
          font-weight: 500;
        }

        .hero-stat-accent {
          position: absolute;
          bottom: 0; left: 50%;
          transform: translateX(-50%) scaleX(0);
          width: 32px; height: 2px;
          background: #d4af37;
          transition: transform 0.3s ease;
        }

        .hero-stat:hover .hero-stat-accent { transform: translateX(-50%) scaleX(1); }

        /* ── Scroll indicator ── */
        .hero-scroll {
          position: absolute;
          bottom: 90px;
          left: clamp(24px, 7vw, 120px);
          display: flex;
          align-items: center;
          gap: 12px;
          opacity: 0.5;
        }

        .hero-scroll-line {
          width: 1px;
          height: 48px;
          background: linear-gradient(to bottom, transparent, #d4af37, transparent);
          animation: scrollPulse 2s ease-in-out infinite;
        }

        @keyframes scrollPulse {
          0%, 100% { opacity: 0.4; transform: scaleY(0.8); }
          50%       { opacity: 1;   transform: scaleY(1);   }
        }

        .hero-scroll-text {
          font-family: 'Montserrat', sans-serif;
          font-size: 9px;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.6);
          writing-mode: vertical-rl;
        }

        /* ── Reveal animations ── */
        .hero-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.9s cubic-bezier(0.25,0.46,0.45,0.94),
                      transform 0.9s cubic-bezier(0.25,0.46,0.45,0.94);
        }

        .hero-reveal.hero-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* ── Responsive ── */
        @media (max-width: 900px) {
          .hero-badge { display: none; }
          .hero-heading { font-size: clamp(38px, 10vw, 64px); }
        }

        @media (max-width: 600px) {
          .hero-stats { display: none; }
          .hero-scroll { display: none; }
          .hero-content { align-items: flex-end; padding-bottom: 60px; }
          .hero-text { max-width: 100%; }
        }
      `}</style>

      <section className="hero-section" ref={heroRef}>

        {/* Background */}
        <div className="hero-bg" />
        <div className="hero-overlay-bottom" />
        <div className="hero-overlay-left" />

        {/* Main content */}
        <div className="hero-content">
          <div className="hero-text">

            <div className="hero-eyebrow hero-reveal">
              <span className="hero-eyebrow-line" />
              <span className="hero-eyebrow-text">New Collection 2025</span>
            </div>

            <h1 className="hero-heading hero-reveal">
              Where Light
              <em className="hero-heading-italic">Becomes Art</em>
            </h1>

            <p className="hero-subheading hero-reveal">
              Handcrafted diamonds, worn for a lifetime
            </p>

            <div className="hero-divider hero-reveal" />

            <p className="hero-body hero-reveal">
              Each piece in our collection is born from the rarest stones and shaped by
              master craftsmen with decades of devotion. Jewellery that carries a story —
              yours, and the generations that follow.
            </p>

            <div className="hero-cta-row hero-reveal">
              <button className="hero-btn-primary">
                Explore Collection <span>→</span>
              </button>
              <button className="hero-btn-secondary">
                <span className="hero-btn-secondary-line" />
                Our Story
              </button>
            </div>

          </div>
        </div>

        {/* Rotating badge */}
        <div className="hero-badge hero-reveal">
          <div className="hero-badge-ring">
            <div className="hero-badge-inner">
              <span className="hero-badge-num">GIA</span>
              <span className="hero-badge-label">Certified<br/>Diamonds</span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hero-scroll">
          <div className="hero-scroll-line" />
          <span className="hero-scroll-text">Scroll</span>
        </div>

        {/* Stats bar */}
        <div className="hero-stats">
          {[
            { num: '5000+', label: 'Designs' },
            { num: '25 Yrs', label: 'Of Craft' },
            { num: 'GIA', label: 'Certified' },
            { num: '100%', label: 'Conflict Free' },
            { num: '∞', label: 'Lifetime Care' },
          ].map((s, i) => (
            <div className="hero-stat" key={i}>
              <span className="hero-stat-num">{s.num}</span>
              <span className="hero-stat-label">{s.label}</span>
              <span className="hero-stat-accent" />
            </div>
          ))}
        </div>

      </section>
    </>
  )
}

export default Hero