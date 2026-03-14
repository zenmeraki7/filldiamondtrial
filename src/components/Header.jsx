import React from 'react'
import { Container, Nav, Navbar, Form, FormControl, Button } from 'react-bootstrap'
import { CgShoppingBag } from 'react-icons/cg';
import { CiHeart, CiUser } from 'react-icons/ci';
import { FaSearch } from "react-icons/fa";

function Header() {
  return (
    <>
      <Navbar expand="lg" className="navbg">
        <Container className="position-relative d-flex align-items-center">

          {/* Left - Logo */}
           <Navbar.Brand href="#home" className='text-light'>Fill Diamonds</Navbar.Brand>

          {/* Middle - Search Bar (absolutely centered) */}
          <Form
            className="d-none d-lg-flex position-absolute start-50 translate-middle-x mt-2"
            style={{ width: '30%' }}
          >
            <FormControl
              type="search"
              placeholder="Search here"
              className="text-light"
              aria-label="Search"
              style={{
                backgroundColor: "transparent",
                borderRadius: "20px",
                fontSize: "14px",
                color: "white",
                border: '1px solid white',
                height: '40px',
                padding: '0 15px'
              }}
            />
            <Button
              style={{
                border: '0',
                backgroundColor: "transparent",
                height: '40px',
                width: '40px',
                borderRadius: "100%",
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <FaSearch className='text-light' size={16} />
            </Button>
          </Form>

          {/* Right - Nav Icons */}
          <Navbar.Toggle aria-controls="basic-navbar-nav" className="ms-auto" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto align-items-center">
              <Nav.Link href="#home" className="text-light px-2">
                <CiUser size={26} strokeWidth={0.5} />
              </Nav.Link>
              <Nav.Link href="#link" className="text-light px-2">
                <CiHeart size={26} strokeWidth={0.5} />
              </Nav.Link>
              <Nav.Link href="#link" className="text-light px-2">
                <CgShoppingBag size={24} />
              </Nav.Link>
            </Nav>

            {/* Search visible only on mobile (inside collapse) */}
            <Form className="d-flex d-lg-none mt-2 mb-2">
              <FormControl
                type="search"
                placeholder="Search"
                className="me-2"
                aria-label="Search"
                style={{
                  backgroundColor: "transparent",
                  border: '1px solid white',
                  color: 'white',
                  borderRadius: '20px'
                }}
              />
              <Button variant="outline-light">Search</Button>
            </Form>
          </Navbar.Collapse>

        </Container>
      </Navbar>
    </>
  )
}

export default Header