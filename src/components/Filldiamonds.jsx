import React, { useEffect, useRef } from 'react'

const diamonds = [
  {
    src: 'https://images.pexels.com/photos/2735970/pexels-photo-2735970.jpeg',
    label: 'Solitaire Cut',
  },
  {
    src: 'https://images.pexels.com/photos/3641059/pexels-photo-3641059.jpeg',
    label: 'Halo Design',
  },
  {
    src: 'https://tse3.mm.bing.net/th/id/OIP.OdpHHWBW2qYc1dUtLtMtdwHaE8?pid=Api&P=0&h=180',
    label: 'Pave Setting',
  },
//   {
//     src: 'https://images.pexels.com/photos/8398839/pexels-photo-8398839.jpeg',
//     label: 'Eternity Band',
//   },
]

function Filldiamonds() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120)
            })
          }
        })
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap');

        .fd-section {
          background: #fdfcf8;
          padding: clamp(60px, 8vw, 110px) clamp(20px, 5vw, 80px);
          overflow: hidden;
        }

        .fd-inner {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(30px, 5vw, 80px);
          align-items: center;
        }

        @media (max-width: 900px) {
          .fd-inner {
            grid-template-columns: 1fr;
          }
          .fd-text-col { order: 2; text-align: center; }
          .fd-img-col  { order: 1; }
          .fd-divider  { margin: 0 auto; }
          .fd-features { justify-content: center; }
        }

        /* ── Image grid ── */
        .fd-img-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-template-rows: 1fr 1fr;
          gap: clamp(8px, 1.2vw, 16px);
          aspect-ratio: 1 / 1;
          
        }

        .fd-img-wrap {
          position: relative;
          overflow: hidden;
          border-radius: 2px;
          cursor: pointer;
          border-radius: 10px;
        }

        .fd-img-wrap:first-child {
          grid-row: span 2;
        }

        .fd-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94),
                      filter 0.5s ease;
          filter: brightness(0.92) saturate(0.95);
        }

        .fd-img-wrap:hover img {
          transform: scale(1.07);
          filter: brightness(0.9) saturate(1.1);
        }

        .fd-img-label {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          padding: 28px 14px 12px;
          background: linear-gradient(to top, rgba(0,0,0,0.75), transparent);
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(9px, 0.9vw, 11px);
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.85);
          font-weight: 500;
          transition: opacity 0.3s;
        }

        /* gold shimmer on hover */
        .fd-img-wrap::after {
          content: '';
          position: absolute;
          inset: 0;
          border: 1px solid transparent;
          transition: border-color 0.4s;
          pointer-events: none;
          border-radius: 2px;
        }
        .fd-img-wrap:hover::after {
          border-color: rgba(212,175,55,0.45);
        }

        /* ── Text column ── */
        .fd-text-col {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .fd-eyebrow {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(9px, 0.9vw, 11px);
          letter-spacing: 5px;
          text-transform: uppercase;
          color: #d4af37;
          font-weight: 500;
          margin-bottom: 18px;
        }

        .fd-heading {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(34px, 4.5vw, 64px);
          font-weight: 300;
          line-height: 1.1;
          color: #1a1a1a;
          margin-bottom: 0;
          letter-spacing: -0.5px;
        }

        .fd-heading em {
          font-style: italic;
         color: #d4af37;
        }

        .fd-divider {
          width: 48px;
          height: 1px;
          background: linear-gradient(to right, #d4af37, transparent);
          margin: 28px 0;
        }

        .fd-body {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(13px, 1.1vw, 15px);
          line-height: 1.85;
         color: rgba(0,0,0,0.5);
          font-weight: 300;
          margin-bottom: 32px;
          max-width: 420px;
        }

        .fd-features {
          display: flex;
          gap: 28px;
          flex-wrap: wrap;
          margin-bottom: 44px;
        }

        .fd-feat {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .fd-feat-number {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(28px, 3vw, 40px);
          font-weight: 300;
          color: #d4af37;
          line-height: 1;
        }

        .fd-feat-label {
          font-family: 'Montserrat', sans-serif;
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(0,0,0,0.4);
          font-weight: 400;
        }

        .fd-feat-sep {
          width: 1px;
          height: 48px;
          background: rgba(0,0,0,0.1);
          align-self: center;
        }

        .fd-btn {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          background: transparent;
          border: 1px solid #d4af37;
          color: #d4af37;
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(10px, 0.9vw, 12px);
          letter-spacing: 4px;
          text-transform: uppercase;
          padding: clamp(12px, 1.5vw, 16px) clamp(28px, 3vw, 44px);
          cursor: pointer;
          transition: background 0.35s ease, color 0.35s ease, gap 0.3s ease;
          align-self: flex-start;
          font-weight: 500;
        }

        .fd-btn:hover {
          background: #d4af37;
          color: #080808;
          gap: 20px;
        }

        .fd-btn-arrow {
          font-size: 16px;
          transition: transform 0.3s ease;
        }

        .fd-btn:hover .fd-btn-arrow {
          transform: translateX(4px);
        }

        /* ── Reveal animations ── */
        .reveal {
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 0.75s cubic-bezier(0.25, 0.46, 0.45, 0.94),
                      transform 0.75s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      <section className="fd-section" ref={sectionRef}>
        <div className="fd-inner">

          {/* ── Left: 2×2 image grid ── */}
          <div className="fd-img-col">
            {diamonds.map((d, i) => (
              <div className="fd-img-wrap reveal" key={i}>
                <img src={d.src} alt={d.label} />
                <div className="fd-img-label">{d.label}</div>
              </div>
            ))}
          </div>

          {/* ── Right: Text ── */}
          <div className="fd-text-col">
            <p className="fd-eyebrow reveal">The Diamond Difference</p>
            <h2 className="fd-heading reveal">
              Forged in <em>Brilliance,</em><br />Worn Forever
            </h2>
            <div className="fd-divider reveal" />
            <p className="fd-body reveal">
              Each diamond we select undergoes rigorous GIA certification — graded for cut,
              clarity, colour and carat with uncompromising precision. Our master craftsmen
              then set every stone by hand, ensuring a lifetime of unrivalled brilliance.
            </p>

            <div className="fd-features reveal">
              <div className="fd-feat">
                <span className="fd-feat-number">4C's</span>
                <span className="fd-feat-label">Certified</span>
              </div>
              <div className="fd-feat-sep" />
              <div className="fd-feat">
                <span className="fd-feat-number">100%</span>
                <span className="fd-feat-label">Conflict Free</span>
              </div>
              <div className="fd-feat-sep" />
              <div className="fd-feat">
                <span className="fd-feat-number">∞</span>
                <span className="fd-feat-label">Lifetime Care</span>
              </div>
            </div>

            <button className="fd-btn reveal">
              Shop Collection
              <span className="fd-btn-arrow">→</span>
            </button>
          </div>

        </div>
      </section>
    </>
  )
}

export default Filldiamonds