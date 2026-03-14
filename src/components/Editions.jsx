import React, { useEffect, useRef } from 'react'

const editions = [
  {
    title: 'Daily Wear',
    subtitle: 'Effortless Elegance',
    desc: 'Lightweight, durable pieces designed for the woman who adorns herself every single day.',
    tag: 'Everyday Luxury',
    img: 'https://images.pexels.com/photos/9671580/pexels-photo-9671580.jpeg',
    accent: '#c9a84c',
  },
  {
    title: 'Minimal',
    subtitle: 'Less. Perfect.',
    desc: 'Clean lines and quiet confidence. Jewellery that speaks in whispers, not shouts.',
    tag: 'Modern Classic',
    img: 'https://images.pexels.com/photos/7541805/pexels-photo-7541805.jpeg',
    accent: '#a8a8a8',
  },
  {
    title: 'Statement',
    subtitle: 'Wear the Room',
    desc: 'Bold, architectural forms crafted for those who make every entrance unforgettable.',
    tag: 'Avant-Garde',
    img: 'https://images.pexels.com/photos/19646999/pexels-photo-19646999.jpeg',
    accent: '#d4af37',
  },
  {
    title: 'Gifts',
    subtitle: 'Gifted with Love',
    desc: 'Curated sets and bespoke packaging — turning precious jewellery into timeless memories.',
    tag: 'For Her & Him',
    img: 'https://images.pexels.com/photos/5486845/pexels-photo-5486845.jpeg',
    accent: '#b07d62',
  },
]

function Editions() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.ed-reveal') || []
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.ed-reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('ed-visible'), i * 100)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap');

        .ed-section {
          background: #060606;
          padding: clamp(60px, 8vw, 110px) clamp(20px, 5vw, 80px);
          overflow: hidden;
        }

        /* ── Header ── */
        .ed-header {
          max-width: 1280px;
          margin: 0 auto clamp(40px, 5vw, 70px);
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }

        .ed-eyebrow {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(9px, 0.85vw, 11px);
          letter-spacing: 5px;
          text-transform: uppercase;
          color: #d4af37;
          font-weight: 500;
          margin-bottom: 14px;
        }

        .ed-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(32px, 4vw, 58px);
          font-weight: 300;
          color: #f5f0e8;
          line-height: 1.1;
          margin: 0;
        }

        .ed-title em {
          font-style: italic;
          color: #d4af37;
        }

        .ed-view-all {
          font-family: 'Montserrat', sans-serif;
          font-size: 11px;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 0;
          transition: color 0.3s;
          white-space: nowrap;
          margin-bottom: 6px;
        }

        .ed-view-all:hover { color: #d4af37; }

        /* ── Grid ── */
        .ed-grid {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: clamp(12px, 1.5vw, 20px);
        }

        @media (max-width: 1024px) {
          .ed-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 560px) {
          .ed-grid { grid-template-columns: 1fr 1fr; gap: 10px; }
        }

        /* ── Card ── */
        .ed-card {
          position: relative;
          overflow: hidden;
          cursor: pointer;
          border-radius: 3px;
          aspect-ratio: 3 / 4;
          background: #111;
        }

        .ed-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94),
                      filter 0.6s ease;
          filter: brightness(0.55) saturate(0.8);
          transform-origin: center bottom;
        }

        .ed-card:hover img {
          transform: scale(1.08);
          filter: brightness(0.35) saturate(0.6);
        }

        /* base gradient */
        .ed-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(0,0,0,0.88) 0%,
            rgba(0,0,0,0.3) 50%,
            transparent 100%
          );
          transition: opacity 0.5s ease;
        }

        /* hover color wash */
        .ed-card-wash {
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 0.6s ease;
        }

        .ed-card:hover .ed-card-wash {
          opacity: 0.18;
        }

        /* accent top line */
        .ed-card-line {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .ed-card:hover .ed-card-line {
          transform: scaleX(1);
        }

        /* ── Card content ── */
        .ed-card-content {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: clamp(16px, 2vw, 28px);
        }

        .ed-card-tag {
          display: inline-block;
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(8px, 0.7vw, 9px);
          letter-spacing: 3px;
          text-transform: uppercase;
          font-weight: 600;
          padding: 5px 10px;
          border-radius: 1px;
          margin-bottom: 12px;
          align-self: flex-start;
          opacity: 0;
          transform: translateY(8px);
          transition: opacity 0.4s ease 0.1s, transform 0.4s ease 0.1s;
        }

        .ed-card:hover .ed-card-tag {
          opacity: 1;
          transform: translateY(0);
        }

        .ed-card-subtitle {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(9px, 0.85vw, 11px);
          letter-spacing: 3px;
          text-transform: uppercase;
          font-weight: 400;
          margin-bottom: 6px;
          transition: color 0.4s;
        }

        .ed-card-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(24px, 2.8vw, 38px);
          font-weight: 300;
          color: #f5f0e8;
          line-height: 1.1;
          margin-bottom: 0;
          transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .ed-card:hover .ed-card-title {
          transform: translateY(-4px);
        }

        .ed-card-desc {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(10px, 0.9vw, 12px);
          line-height: 1.7;
          color: rgba(255,255,255,0.6);
          font-weight: 300;
          margin-top: 10px;
          max-height: 0;
          overflow: hidden;
          opacity: 0;
          transition: max-height 0.5s ease, opacity 0.4s ease 0.1s, margin 0.4s ease;
        }

        .ed-card:hover .ed-card-desc {
          max-height: 80px;
          opacity: 1;
        }

        .ed-card-cta {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(9px, 0.8vw, 10px);
          letter-spacing: 3px;
          text-transform: uppercase;
          font-weight: 500;
          margin-top: 0;
          max-height: 0;
          overflow: hidden;
          opacity: 0;
          transition: max-height 0.5s ease 0.05s, opacity 0.4s ease 0.15s, margin 0.4s ease;
        }

        .ed-card:hover .ed-card-cta {
          max-height: 40px;
          opacity: 1;
          margin-top: 14px;
        }

        .ed-cta-line {
          height: 1px;
          width: 28px;
          transition: width 0.4s ease;
        }

        .ed-card:hover .ed-cta-line {
          width: 40px;
        }

        /* ── Reveal ── */
        .ed-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        .ed-visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>

      <section className="ed-section" ref={sectionRef}>

        {/* Header */}
        <div className="ed-header ed-reveal">
          <div>
            <p className="ed-eyebrow">Curated For You</p>
            <h2 className="ed-title">Shop by <em>Edition</em></h2>
          </div>
          <button className="ed-view-all">
            View All Collections <span>→</span>
          </button>
        </div>

        {/* Cards */}
        <div className="ed-grid">
          {editions.map((ed, i) => (
            <div className="ed-card ed-reveal" key={i} style={{ transitionDelay: `${i * 80}ms` }}>

              <img src={ed.img} alt={ed.title} />
              <div className="ed-card-overlay" />

              {/* colour wash on hover */}
              <div className="ed-card-wash" style={{ background: ed.accent }} />

              {/* top accent line */}
              <div className="ed-card-line" style={{ background: ed.accent }} />

              <div className="ed-card-content">
                {/* tag badge */}
                <div
                  className="ed-card-tag"
                  style={{ background: `${ed.accent}22`, color: ed.accent, border: `1px solid ${ed.accent}55` }}
                >
                  {ed.tag}
                </div>

                <p className="ed-card-subtitle" style={{ color: ed.accent }}>{ed.subtitle}</p>
                <h3 className="ed-card-title">{ed.title}</h3>
                <p className="ed-card-desc">{ed.desc}</p>

                <div className="ed-card-cta" style={{ color: ed.accent }}>
                  <div className="ed-cta-line" style={{ background: ed.accent }} />
                  Explore
                </div>
              </div>

            </div>
          ))}
        </div>

      </section>
    </>
  )
}

export default Editions