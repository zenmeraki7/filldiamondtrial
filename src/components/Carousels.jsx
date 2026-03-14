import React from 'react'
import { Carousel } from 'react-bootstrap';
import disp1 from '../assets/disp1.jpg';
import disp2 from '../assets/disp2.jpg';
import disp3 from '../assets/disp3.jpg';

function Carousels() {
  return (
    <Carousel fade interval={4000} style={{ backgroundColor: '#0a0a0a' }}>
      {[
        {
          img: disp1,
          label: 'Timeless Diamonds',
          desc: 'Discover our exclusive collection of handcrafted diamond jewellery',
        },
        {
          img: disp2,
          label: 'Pure Gold Collection',
          desc: 'Elegance redefined with our finest gold pieces',
        },
        {
          img: disp3,
          label: 'Crafted for Royalty',
          desc: 'Where luxury meets artistry — explore our signature range',
        },
      ].map((slide, i) => (
        <Carousel.Item key={i}>
          {/* Image wrapper */}
          <div
            style={{
              width: '100%',
              height: 'clamp(320px, 70vh, 680px)',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <img
              src={slide.img}
              alt={slide.label}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
                filter: 'brightness(0.6)',
              }}
            />
            {/* Gradient overlay */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)',
              }}
            />
          </div>

          {/* Caption */}
          <Carousel.Caption
            style={{
              bottom: '10%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '80%',
              textAlign: 'center',
            }}
          >
            <p
              style={{
                fontSize: 'clamp(10px, 1.2vw, 14px)',
                letterSpacing: '4px',
                textTransform: 'uppercase',
                color: '#d4af37',
                fontWeight: '500',
                marginBottom: '10px',
              }}
            >
              Premium Collection
            </p>
            <h3
              style={{
                fontSize: 'clamp(22px, 4vw, 52px)',
                fontWeight: '700',
                color: '#ffffff',
                letterSpacing: '1px',
                marginBottom: '12px',
                textShadow: '0 2px 10px rgba(0,0,0,0.4)',
              }}
            >
              {slide.label}
            </h3>
            <p
              style={{
                fontSize: 'clamp(12px, 1.4vw, 16px)',
                color: 'rgba(255,255,255,0.8)',
                fontWeight: '300',
                marginBottom: '24px',
                letterSpacing: '0.5px',
              }}
            >
              {slide.desc}
            </p>
            <button
              style={{
                backgroundColor: 'transparent',
                border: '1px solid #d4af37',
                color: '#d4af37',
                padding: 'clamp(8px, 1.2vw, 12px) clamp(20px, 3vw, 36px)',
                fontSize: 'clamp(11px, 1vw, 13px)',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={e => {
                e.target.style.backgroundColor = '#d4af37';
                e.target.style.color = '#000';
              }}
              onMouseLeave={e => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = '#d4af37';
              }}
            >
              Explore Now
            </button>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  )
}

export default Carousels