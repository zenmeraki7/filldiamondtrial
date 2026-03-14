import React from 'react'
import { Container, Nav, Navbar, Form, FormControl, Button } from 'react-bootstrap'
import { CgShoppingBag } from 'react-icons/cg'
import { CiHeart, CiUser } from 'react-icons/ci'
import { FaSearch } from 'react-icons/fa'
import './styles.css'

function Header() {
  return (
    <>
      <style>{`
        .nav-icon-link {
          color: #2c2c2c !important;
          transition: color 0.2s ease !important;
          position: relative;
        }
        .nav-icon-link:hover { color: #d4af37 !important; }

        .search-input {
          background-color: #f5f3ef !important;
          border: 1px solid #e8e0d0 !important;
          border-radius: 24px !important;
          font-size: 13px !important;
          color: #2c2c2c !important;
          height: 40px !important;
          padding: 0 16px !important;
          font-family: 'Montserrat', sans-serif !important;
          letter-spacing: 0.3px !important;
          transition: border-color 0.2s, box-shadow 0.2s !important;
        }
        .search-input:focus {
          border-color: #d4af37 !important;
          box-shadow: 0 0 0 3px rgba(212,175,55,0.12) !important;
          outline: none !important;
          background-color: #fff !important;
        }
        .search-input::placeholder { color: #aaa !important; }

        .search-btn {
          border: none !important;
          background: transparent !important;
          height: 40px !important;
          width: 40px !important;
          border-radius: 50% !important;
          display: flex !important;
          justify-content: center !important;
          align-items: center !important;
          color: #2c2c2c !important;
          transition: color 0.2s, background 0.2s !important;
        }
        .search-btn:hover {
          background: #f5f0e8 !important;
          color: #d4af37 !important;
        }

        .brand-name {
          font-family: 'Cormorant Garamond', serif !important;
          font-size: clamp(18px, 2vw, 24px) !important;
          font-weight: 400 !important;
          color: #1a1a1a !important;
          letter-spacing: 2px !important;
          text-transform: uppercase !important;
          text-decoration: none !important;
        }
        .brand-name span { color: #d4af37; }

        .cart-badge {
          position: absolute;
          top: -4px; right: -4px;
          width: 16px; height: 16px;
          background: #d4af37;
          border-radius: 50%;
          font-size: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-family: 'Montserrat', sans-serif;
          font-weight: 600;
        }

        .mobile-search-input {
          background: #f5f3ef !important;
          border: 1px solid #e8e0d0 !important;
          border-radius: 24px !important;
          color: #2c2c2c !important;
          font-size: 13px !important;
        }
        .mobile-search-input:focus {
          border-color: #d4af37 !important;
          box-shadow: 0 0 0 3px rgba(212,175,55,0.1) !important;
        }

        .navbar-toggler {
          border-color: rgba(212,175,55,0.4) !important;
        }
        .navbar-toggler-icon {
          filter: invert(0.3) !important;
        }
      `}</style>

      <Navbar expand="lg" className="navbg py-3">
        <Container className="position-relative d-flex align-items-center">

          {/* Left — Brand */}
          <Navbar.Brand href="#home" className="brand-name flex-shrink-0">
            Fill <span>Diamonds</span>
          </Navbar.Brand>

          {/* Middle — Search (desktop) */}
          <Form className="d-none d-lg-flex position-absolute start-50 translate-middle-x" style={{ width: '32%' }}>
            <FormControl
              type="search"
              placeholder="Search jewellery..."
              className="search-input me-1"
              aria-label="Search"
            />
            <Button className="search-btn">
              <FaSearch size={14} />
            </Button>
          </Form>

          {/* Right — Icons */}
          <Navbar.Toggle aria-controls="main-navbar-nav" className="ms-auto" />
          <Navbar.Collapse id="main-navbar-nav">
            <Nav className="ms-auto align-items-center gap-1">
              <Nav.Link href="#account" className="nav-icon-link px-2">
                <CiUser size={24} strokeWidth={0.6} />
              </Nav.Link>
              <Nav.Link href="#wishlist" className="nav-icon-link px-2">
                <CiHeart size={24} strokeWidth={0.6} />
              </Nav.Link>
              <Nav.Link href="#cart" className="nav-icon-link px-2" style={{ position: 'relative' }}>
                <CgShoppingBag size={22} />
                <span className="cart-badge">2</span>
              </Nav.Link>
            </Nav>

            {/* Mobile search */}
            <Form className="d-flex d-lg-none mt-3 mb-1 gap-2">
              <FormControl
                type="search"
                placeholder="Search jewellery..."
                className="mobile-search-input"
                aria-label="Search"
              />
              <Button style={{ background: '#d4af37', border: 'none', borderRadius: '20px', padding: '0 16px', fontSize: '12px', letterSpacing: '1px', color: '#fff', fontFamily: 'Montserrat, sans-serif' }}>
                Go
              </Button>
            </Form>
          </Navbar.Collapse>

        </Container>
      </Navbar>
    </>
  )
}

export default Header