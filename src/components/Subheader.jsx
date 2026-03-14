import React from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import './styles.css'

function Subheader() {
  return (
    <Navbar expand="lg" className="py-2 sub-header">
      <Container>

        {/* Mobile Toggle Button */}
        <Navbar.Toggle aria-controls="subheader-nav" />

        {/* Collapsible Menu */}
        <Navbar.Collapse id="subheader-nav">
          <Nav className="w-100 d-flex justify-content-between align-items-lg-center flex-column flex-lg-row names">

            {['Diamond', 'Gold', 'Rings', 'Ear Rings', 'Pendants', 'Bracelets', 'Necklaces', 'All Jewellery'].map((item) => (
              <Nav.Link
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="px-0"
                style={{
                  fontSize: '14px',
                  fontWeight: '500',
                  letterSpacing: '0.5px',
                  whiteSpace: 'nowrap',
                  opacity: 0.85,
                  transition: 'opacity 0.2s',
                  color: '#d4af37'
                }}
                onMouseEnter={e => e.target.style.opacity = 1}
                onMouseLeave={e => e.target.style.opacity = 0.85}
              >
                {item}
              </Nav.Link>
            ))}

          </Nav>
        </Navbar.Collapse>

      </Container>
    </Navbar>
  )
}

export default Subheader