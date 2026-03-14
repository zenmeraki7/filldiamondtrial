import React, { useEffect, useRef } from 'react'

const categories = [
  {
    title: 'For Her',
    subtitle: 'Feminine Grace',
    desc: 'Delicate designs that celebrate the modern woman — from everyday elegance to evening opulence.',
    tag: "Women's Collection",
    img: 'https://images.pexels.com/photos/16440010/pexels-photo-16440010.jpeg',
    accent: '#c9a0dc',
    stats: [
      { number: '240+', label: 'Designs' },
      { number: '18K', label: 'Gold' },
      { number: 'GIA', label: 'Certified' },
    ],
  },
  {
    title: 'For Him',
    subtitle: 'Bold Distinction',
    desc: 'Refined masculine jewellery — powerful chains, sophisticated rings, and statement cufflinks.',
    tag: "Men's Collection",
    img: 'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?w=800&q=80',
    accent: '#d4af37',
    stats: [
      { number: '180+', label: 'Designs' },
      { number: 'PT950', label: 'Platinum' },
      { number: 'BIS', label: 'Hallmark' },
    ],
  },
  {
    title: 'For Couples',
    subtitle: 'Together Forever',
    desc: 'Matching sets and promise rings crafted for two — symbols of a bond that lasts a lifetime.',
    tag: "Couples' Collection",
    img: 'https://images.pexels.com/photos/34576832/pexels-photo-34576832.jpeg',
    accent: '#e8a0a0',
    stats: [
      { number: '120+', label: 'Designs' },
      { number: 'His', label: '& Hers' },
      { number: 'Custom', label: 'Engraving' },
    ],
  },
  {
    title: 'For Children',
    subtitle: 'Pure & Playful',
    desc: 'Safe, hypoallergenic pieces crafted with love — tiny treasures for your little ones to cherish.',
    tag: "Kids' Collection",
    img: 'https://images.pexels.com/photos/277149/pexels-photo-277149.jpeg',
    accent: '#f4a261',
    stats: [
      { number: '90+', label: 'Designs' },
      { number: '100%', label: 'Safe' },
      { number: 'Pure', label: 'Silver' },
    ],
  },
]

function Category() {
  const sectionRef = useRef(null)

  useEffect(() => {
    // Observe EACH reveal element individually instead of the parent
    const reveals = sectionRef.current?.querySelectorAll('.cat-reveal') || []

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('cat-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.05, rootMargin: '0px 0px -40px 0px' }
    )

    reveals.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap');

        .cat-section {
          background: #fdfcf8;
          padding: clamp(60px, 8vw, 110px) clamp(20px, 5vw, 80px);
          overflow: hidden;
        }

        .cat-header {
          max-width: 1280px;
          margin: 0 auto clamp(40px, 5vw, 64px);
          text-align: center;
        }

        .cat-eyebrow {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(9px, 0.85vw, 11px);
          letter-spacing: 5px;
          text-transform: uppercase;
          color: #d4af37;
          font-weight: 500;
          margin-bottom: 14px;
        }

        .cat-heading {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(32px, 4vw, 56px);
          font-weight: 300;
          color: #1a1a1a;
          line-height: 1.1;
          margin: 0 auto 16px;
        }

        .cat-heading em { font-style: italic; color: #d4af37;}

        .cat-subtext {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(12px, 1vw, 14px);
          color: rgba(0,0,0,0.45);
          font-weight: 300;
          letter-spacing: 0.5px;
          max-width: 480px;
          margin: 0 auto;
          line-height: 1.8;
        }

        .cat-grid {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: clamp(12px, 1.5vw, 22px);
          border-radius: 10px;
        }

        @media (max-width: 1100px) {
          .cat-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 560px) {
          .cat-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; }
        }

        .cat-card {
          position: relative;
          border-radius: 4px;
          overflow: hidden;
          cursor: pointer;
          background: #111;
          display: flex;
          flex-direction: column;
          min-width: 0;
          border-radius: 10px;
        }

        .cat-img-wrap {
          position: relative;
          width: 100%;
          height: clamp(200px, 22vw, 340px);
          overflow: hidden;
          flex-shrink: 0;
          border-radius: 10px;
        }

        .cat-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          display: block;
          transition: transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94), filter 0.5s ease;
          filter: brightness(0.7) saturate(0.85);
        }

        .cat-card:hover .cat-img-wrap img {
          transform: scale(1.06);
          filter: brightness(0.5) saturate(0.7);
        }

        .cat-img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 60%);
        }

        .cat-top-line {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94);
          z-index: 2;
        }

        .cat-card:hover .cat-top-line { transform: scaleX(1); }

        .cat-tag {
          position: absolute;
          top: 14px; right: 14px;
          font-family: 'Montserrat', sans-serif;
          font-size: 8px;
          letter-spacing: 2px;
          text-transform: uppercase;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 2px;
          z-index: 2;
          opacity: 0;
          transform: translateY(-6px);
          transition: opacity 0.35s ease, transform 0.35s ease;
        }

        .cat-card:hover .cat-tag { opacity: 1; transform: translateY(0); }

        .cat-img-title {
          position: absolute;
          bottom: 14px; left: 16px;
          z-index: 2;
        }

        .cat-img-sub {
          font-family: 'Montserrat', sans-serif;
          font-size: 9px;
          letter-spacing: 3px;
          text-transform: uppercase;
          font-weight: 500;
          margin-bottom: 4px;
          display: block;
        }

        .cat-img-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(20px, 2vw, 30px);
          font-weight: 300;
          color: #f5f0e8;
          line-height: 1;
          display: block;
          transition: transform 0.4s ease;
        }

        .cat-card:hover .cat-img-name { transform: translateY(-3px); }

        .cat-info {
          background: #fff;
          padding: clamp(14px, 1.5vw, 20px);
          border: 1px solid rgba(0,0,0,0.07);
          border-top: none;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 12px;
          transition: border-color 0.4s;
        }

        .cat-card:hover .cat-info { border-color: rgba(255,255,255,0.1); }

        .cat-desc {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(10px, 0.85vw, 12px);
          line-height: 1.8;
          color: rgba(0, 0, 0, 0.75);
          font-weight: 300;
          margin: 0;
        }

        .cat-stats {
          display: flex;
          border-top: 1px solid rgba(0,0,0,0.06);
          padding-top: 12px;
        }

        .cat-stat {
          flex: 1;
          text-align: center;
          padding: 0 4px;
          position: relative;
        }

        .cat-stat + .cat-stat::before {
          content: '';
          position: absolute;
          left: 0; top: 20%; bottom: 20%;
          width: 1px;
          background: rgba(255,255,255,0.08);
        }

        .cat-stat-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(16px, 1.6vw, 22px);
          font-weight: 400;
          line-height: 1;
          display: block;
          margin-bottom: 4px;
        }

        .cat-stat-label {
          font-family: 'Montserrat', sans-serif;
          font-size: 8px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(0,0,0,0.35);
          font-weight: 400;
          display: block;
        }

        .cat-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: transparent;
          border: none;
         border-top: 1px solid rgba(0,0,0,0.06);
          padding: 12px 0 0;
          cursor: pointer;
          width: 100%;
          transition: border-color 0.3s;
        }

        .cat-card:hover .cat-btn { border-color: rgba(255,255,255,0.15); }

        .cat-btn-text {
          font-family: 'Montserrat', sans-serif;
          font-size: 9px;
          letter-spacing: 3px;
          text-transform: uppercase;
          font-weight: 600;
        }

        .cat-btn-arrow {
          width: 28px; height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          transition: transform 0.3s;
        }

        .cat-card:hover .cat-btn-arrow { transform: translateX(4px); }

        /* ── Reveal: start hidden, animate in when observed ── */
        .cat-reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        .cat-reveal.cat-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* stagger delays for cards */
        .cat-card:nth-child(1) { transition-delay: 0ms; }
        .cat-card:nth-child(2) { transition-delay: 100ms; }
        .cat-card:nth-child(3) { transition-delay: 200ms; }
        .cat-card:nth-child(4) { transition-delay: 300ms; }
      `}</style>

      <section className="cat-section" ref={sectionRef}>

        <div className="cat-header cat-reveal">
          <p className="cat-eyebrow">Jewellery For Everyone</p>
          <h2 className="cat-heading">Shop by <em>Collection</em></h2>
          <p className="cat-subtext">
            Handcrafted pieces for every soul — celebrating femininity, masculine strength, everlasting bonds, and childhood wonder.
          </p>
        </div>

        <div className="cat-grid">
          {categories.map((cat, i) => (
            <div className="cat-card cat-reveal" key={i}>
              <div className="cat-top-line" style={{ background: cat.accent }} />
              <div className="cat-img-wrap">
                <img src={cat.img} alt={cat.title} />
                <div className="cat-img-overlay" />
                <div
                  className="cat-tag"
                  style={{
                    background: cat.accent + '22',
                    color: cat.accent,
                    border: '1px solid ' + cat.accent + '55',
                  }}
                >
                  {cat.tag}
                </div>
                <div className="cat-img-title">
                  <span className="cat-img-sub" style={{ color: cat.accent }}>{cat.subtitle}</span>
                  <span className="cat-img-name">{cat.title}</span>
                </div>
              </div>

              <div className="cat-info">
                <p className="cat-desc">{cat.desc}</p>
                <div className="cat-stats">
                  {cat.stats.map((s, j) => (
                    <div className="cat-stat" key={j}>
                      <span className="cat-stat-num" style={{ color: cat.accent }}>{s.number}</span>
                      <span className="cat-stat-label">{s.label}</span>
                    </div>
                  ))}
                </div>
                <button className="cat-btn">
                  <span className="cat-btn-text" style={{ color: cat.accent }}>Explore Collection</span>
                  <span
                    className="cat-btn-arrow"
                    style={{ borderColor: cat.accent + '44', color: cat.accent, background: cat.accent + '11', border: '1px solid ' + cat.accent + '44' }}
                  >
                    →
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </section>
    </>
  )
}

export default Category