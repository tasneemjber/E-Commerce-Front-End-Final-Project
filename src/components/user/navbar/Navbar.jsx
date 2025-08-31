import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import './Navbar.css';
import { useNavigate } from 'react-router-dom';

export default function CustomNavbar() {
  const location = useLocation();
  const [activeLink, setActiveLink] = useState('/');
  const [username, setUsername] = useState('');
   const navigate = useNavigate();
  useEffect(() => {
    setActiveLink(location.pathname);
    const storedUsername = localStorage.getItem('username');
    if (storedUsername) {
      setUsername(storedUsername);
    }
  }, [location]);

  return (
    <Navbar expand="lg" className="bg-white">
      <Container>
        <Navbar.Brand href="/">
          <i className="fa-solid fa-shop"></i> T-Shop
        </Navbar.Brand>


      

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">

            <div className="nav-links-container">
              <div className="outer-box">
                <div
                  className="active-box"
                  style={{
                    left: `calc(${activeLink === '/' ? 0 : activeLink === '/categories' ? 120 : activeLink === '/products' ? 240 : activeLink === '/auth/login' ? 360 : activeLink === '/auth/register' ? 480 : 0}px)`,
                    display: activeLink ? 'block' : 'none',
                  }}
                >
                  <span className="active-link-text">
                    {activeLink === '/' ? 'Home' : activeLink === '/categories' ? 'Categories' : activeLink === '/products' ? 'Products' : activeLink === '/auth/login' ? 'Login' : 'Register'}
                  </span>
                </div>

                <Nav.Link as={Link} to="/" className={`nav-link ${activeLink === '/' ? 'active' : ''}`} onClick={() => setActiveLink('/')}>
                  <i className="fa-solid fa-house"></i> Home
                </Nav.Link>
                <Nav.Link as={Link} to="/categories" className={`nav-link ${activeLink === '/categories' ? 'active' : ''}`} onClick={() => setActiveLink('/categories')}>
                  <i className="fa-solid fa-list"></i> Categories
                </Nav.Link>
                <Nav.Link as={Link} to="/products" className={`nav-link ${activeLink === '/products' ? 'active' : ''}`} onClick={() => setActiveLink('/products')}>
                  Products
                </Nav.Link>
                <Nav.Link as={Link} to="/cart" className={`nav-link ${activeLink === '/cart' ? 'active' : ''}`} onClick={() => setActiveLink('/cart')}>
                  <i className="fa-solid fa-cart-shopping"></i> Cart
                </Nav.Link>
              </div>
            </div>

      
            <div className="auth-links">
              <Nav.Link as={Link} to="/auth/register" className={`nav-link ${activeLink === '/auth/register' ? 'active' : ''}`} onClick={() => setActiveLink('/auth/register')}>
                <i className="fa-solid fa-user"></i>
              </Nav.Link>
              <Nav.Link as={Link} to="/auth/login" className={`nav-link ${activeLink === '/auth/login' ? 'active' : ''}`} onClick={() => setActiveLink('/auth/login')}>
                <i className="fa-solid fa-right-to-bracket"></i>
              </Nav.Link>
             <Nav.Link
  as="button"
  className={`nav-link btn btn-link ${activeLink === '/auth/logout' ? 'active' : ''}`}
  onClick={() => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setActiveLink('/auth/logout');
    navigate("/auth/login"); 
  }}
>
  <i className="fa-solid fa-arrow-right-from-bracket"></i>
</Nav.Link>

            </div>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
