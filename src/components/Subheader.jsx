import React, { useState } from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import './styles.css'

const categories = ['Diamond', 'Gold', 'Rings', 'Ear Rings', 'Pendants', 'Bracelets', 'Necklaces', 'All Jewellery', 'Gifts']

function Subheader() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <style>{`
        .sub-desktop-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          gap: 40px;
        }

        .sub-nav-link {
          font-family: 'Montserrat', sans-serif !important;
          font-size: 12px !important;
          font-weight: 500 !important;
          letter-spacing: 1px !important;
          text-transform: uppercase !important;
          color: #4a4a4a !important;
          text-decoration: none !important;
          padding: 6px 8px !important;
          position: relative;
          transition: color 0.2s !important;
          white-space: nowrap;
        }

        .sub-nav-link::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 1px;
          background: #d4af37;
          transition: width 0.3s ease;
        }

        .sub-nav-link:hover { color: #d4af37 !important; }
        .sub-nav-link:hover::after { width: 100%; }

        .sub-toggle {
          display: none;
          width: 100%;
          background: none;
          border: none;
          color: #4a4a4a;
          font-family: 'Montserrat', sans-serif;
          font-size: 11px;
          letter-spacing: 3px;
          text-transform: uppercase;
          padding: 4px 0;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          transition: color 0.2s;
        }

        .sub-toggle:hover { color: #d4af37; }

        .sub-toggle-icon {
          font-size: 18px;
          line-height: 1;
          transition: transform 0.35s cubic-bezier(0.25,0.46,0.45,0.94);
          color: #d4af37;
        }

        .sub-toggle-icon.open { transform: rotate(45deg); }

        .sub-mobile-nav {
          overflow: hidden;
          max-height: 0;
          transition: max-height 0.4s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.3s ease;
          opacity: 0;
          width: 100%;
        }

        .sub-mobile-nav.open { max-height: 400px; opacity: 1; }

        .sub-mobile-inner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px;
          padding: 12px 0 6px;
          border-top: 1px solid rgba(212,175,55,0.15);
          margin-top: 8px;
        }

        .sub-mobile-link {
          font-family: 'Montserrat', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #4a4a4a;
          text-decoration: none;
          padding: 10px 14px;
          display: block;
          border: 1px solid rgba(212,175,55,0.2);
          border-radius: 2px;
          background: #fdfcfa;
          transition: color 0.2s, border-color 0.2s, background 0.2s;
        }

        .sub-mobile-link:hover {
          color: #d4af37;
          border-color: rgba(212,175,55,0.5);
          background: #fffdf7;
          text-decoration: none;
        }

        @media (max-width: 768px) {
          .sub-desktop-nav { display: none; }
          .sub-toggle { display: flex; }
        }
      `}</style>

      <Navbar className="sub-header py-2">
  <Container>
    <div className="sub-desktop-nav">
      {categories.map((item) => (
        <Nav.Link
          key={item}
          href={'#' + item.toLowerCase().replace(' ', '-')}
          className="sub-nav-link"
        >
          {item}
        </Nav.Link>
      ))}
    </div>

          <button className="sub-toggle" onClick={() => setOpen(o => !o)}>
            <span>Browse Collections</span>
            <span className={'sub-toggle-icon' + (open ? ' open' : '')}>+</span>
          </button>

          <div className={'sub-mobile-nav' + (open ? ' open' : '')}>
            <div className="sub-mobile-inner">
              {categories.map((item) => (
                <a
                  key={item}
                  href={'#' + item.toLowerCase().replace(' ', '-')}
                  className="sub-mobile-link"
                  onClick={() => setOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </Container>
      </Navbar>
    </>
  )
}

export default Subheader