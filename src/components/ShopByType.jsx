import React, { useEffect, useRef } from 'react'

const jewellery = [
  {
    title: 'Rings',
    subtitle: 'Eternal Circles',
    img: 'https://images.pexels.com/photos/9703958/pexels-photo-9703958.jpeg',
    count: '320+',
  },
  {
    title: 'Pendants',
    subtitle: 'Close to Heart',
    img: 'https://images.pexels.com/photos/12456415/pexels-photo-12456415.jpeg',
    count: '210+',
  },
  {
    title: 'Earrings',
    subtitle: 'Frame Your Face',
    img: 'https://images.pexels.com/photos/10872964/pexels-photo-10872964.jpeg',
    count: '280+',
  },
  {
    title: 'Nose Rings',
    subtitle: 'Subtle Statement',
    img: 'https://images.pexels.com/photos/2697786/pexels-photo-2697786.jpeg',
    count: '95+',
  },
  {
    title: 'Bracelets',
    subtitle: 'Wrist Elegance',
    img: 'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg',
    count: '175+',
  },
  {
    title: 'Necklaces',
    subtitle: 'Graceful Layers',
    img: 'https://images.pexels.com/photos/8285483/pexels-photo-8285483.jpeg',
    count: '240+',
  },
]

function ShopByType() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const reveals = sectionRef.current?.querySelectorAll('.sbt-reveal') || []
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('sbt-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    )
    reveals.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap');

        .sbt-section {
          background: #fdfcf8;
          padding: clamp(60px, 8vw, 110px) clamp(20px, 5vw, 80px);
          overflow: hidden;
        }

        /* ── Header ── */
        .sbt-header {
          max-width: 1280px;
          margin: 0 auto clamp(44px, 6vw, 72px);
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }

        .sbt-eyebrow {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(9px, 0.85vw, 11px);
          letter-spacing: 5px;
          text-transform: uppercase;
          color: #d4af37;
          font-weight: 500;
          margin-bottom: 12px;
        }

        .sbt-heading {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(30px, 3.8vw, 54px);
          font-weight: 300;
          color: #1a1a1a;
          line-height: 1.1;
          margin: 0;
        }

        .sbt-heading em {
          font-style: italic;
          color: #d4af37;
        }

        .sbt-view-all {
          font-family: 'Montserrat', sans-serif;
          font-size: 10px;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: rgba(0,0,0,0.35);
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

        .sbt-view-all:hover { color: #d4af37; }

        /* ── Grid ── */
        .sbt-grid {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: clamp(16px, 2.5vw, 36px);
          align-items: start;
        }

        @media (max-width: 1024px) {
          .sbt-grid { grid-template-columns: repeat(3, 1fr); }
        }

        @media (max-width: 560px) {
          .sbt-grid { grid-template-columns: repeat(3, 1fr); gap: 16px; }
        }

        /* ── Card ── */
        .sbt-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          cursor: pointer;
          text-decoration: none;
        }

        /* Circle image */
        .sbt-circle-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 1 / 1;
        }

        /* spinning dashed ring */
        .sbt-ring-outer {
          position: absolute;
          inset: -6px;
          border-radius: 50%;
          border: 1.5px dashed rgba(212,175,55,0.0);
          transition: border-color 0.4s ease, transform 0.8s ease;
        }

        .sbt-card:hover .sbt-ring-outer {
          border-color: rgba(212,175,55,0.55);
          transform: rotate(30deg);
        }

        /* solid gold ring */
        .sbt-ring-inner {
          position: absolute;
          inset: -2px;
          border-radius: 50%;
          border: 1.5px solid rgba(212,175,55,0);
          transition: border-color 0.4s ease 0.1s;
        }

        .sbt-card:hover .sbt-ring-inner {
          border-color: rgba(212,175,55,0.35);
        }

        .sbt-circle {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          overflow: hidden;
          position: relative;
          background: #f0ece4;
          box-shadow:
            0 4px 20px rgba(0,0,0,0.10),
            0 1px 4px rgba(0,0,0,0.06);
          transition: box-shadow 0.4s ease, transform 0.4s cubic-bezier(0.25,0.46,0.45,0.94);
        }

        .sbt-card:hover .sbt-circle {
          box-shadow:
            0 12px 40px rgba(212,175,55,0.2),
            0 4px 12px rgba(0,0,0,0.1);
          transform: translateY(-6px);
        }

        .sbt-circle img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          transition: transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94),
                      filter 0.5s ease;
          filter: brightness(0.88) saturate(0.9);
        }

        .sbt-card:hover .sbt-circle img {
          transform: scale(1.1);
          filter: brightness(0.78) saturate(0.85);
        }

        /* count badge */
        .sbt-count {
          position: absolute;
          bottom: 8%;
          right: 8%;
          background: rgba(253,252,248,0.92);
          backdrop-filter: blur(6px);
          border: 1px solid rgba(212,175,55,0.3);
          border-radius: 20px;
          padding: 3px 10px;
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(8px, 0.7vw, 9px);
          letter-spacing: 1.5px;
          color: #1a1a1a;
          font-weight: 500;
          opacity: 0;
          transform: translateY(4px);
          transition: opacity 0.35s ease, transform 0.35s ease;
        }

        .sbt-card:hover .sbt-count {
          opacity: 1;
          transform: translateY(0);
        }

        /* shimmer overlay */
        .sbt-shimmer {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background: radial-gradient(
            circle at 35% 35%,
            rgba(212,175,55,0.12) 0%,
            transparent 65%
          );
          opacity: 0;
          transition: opacity 0.4s ease;
          pointer-events: none;
        }

        .sbt-card:hover .sbt-shimmer { opacity: 1; }

        /* ── Text ── */
        .sbt-label {
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .sbt-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(15px, 1.6vw, 20px);
          font-weight: 400;
          color: #1a1a1a;
          line-height: 1.2;
          transition: color 0.3s;
        }

        .sbt-card:hover .sbt-title { color: #d4af37; }

        .sbt-subtitle {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(8px, 0.75vw, 10px);
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(0,0,0,0.38);
          font-weight: 400;
          transition: color 0.3s;
        }

        .sbt-card:hover .sbt-subtitle { color: rgba(212,175,55,0.7); }

        /* explore link */
        .sbt-explore {
          font-family: 'Montserrat', sans-serif;
          font-size: 9px;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: transparent;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: color 0.3s, gap 0.3s;
          margin-top: -4px;
        }

        .sbt-explore-line {
          width: 16px;
          height: 1px;
          background: #d4af37;
          transition: width 0.3s;
          flex-shrink: 0;
        }

        .sbt-card:hover .sbt-explore {
          color: #d4af37;
          gap: 10px;
        }

        .sbt-card:hover .sbt-explore-line { width: 24px; }

        /* ── Reveal ── */
        .sbt-reveal {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        .sbt-reveal.sbt-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .sbt-card:nth-child(1) { transition-delay: 0ms; }
        .sbt-card:nth-child(2) { transition-delay: 80ms; }
        .sbt-card:nth-child(3) { transition-delay: 160ms; }
        .sbt-card:nth-child(4) { transition-delay: 240ms; }
        .sbt-card:nth-child(5) { transition-delay: 320ms; }
        .sbt-card:nth-child(6) { transition-delay: 400ms; }
      `}</style>

      <section className="sbt-section" ref={sectionRef}>

        {/* Header */}
        <div className="sbt-header sbt-reveal">
          <div>
            <p className="sbt-eyebrow">Explore By Type</p>
            <h2 className="sbt-heading">Shop by <em>Jewellery</em></h2>
          </div>
          <button className="sbt-view-all">
            View All <span>→</span>
          </button>
        </div>

        {/* Cards */}
        <div className="sbt-grid">
          {jewellery.map((item, i) => (
            <a href={'#' + item.title.toLowerCase().replace(' ', '-')} className="sbt-card sbt-reveal" key={i}>

              <div className="sbt-circle-wrap">
                <div className="sbt-ring-outer" />
                <div className="sbt-ring-inner" />
                <div className="sbt-circle">
                  <img src={item.img} alt={item.title} />
                  <div className="sbt-shimmer" />
                  <span className="sbt-count">{item.count}</span>
                </div>
              </div>

              <div className="sbt-label">
                <span className="sbt-title">{item.title}</span>
                <span className="sbt-subtitle">{item.subtitle}</span>
                <span className="sbt-explore">
                  <span className="sbt-explore-line" />
                  Explore
                </span>
              </div>

            </a>
          ))}
        </div>

      </section>
    </>
  )
}

export default ShopByType