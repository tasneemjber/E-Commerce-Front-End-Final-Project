import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import heroimg from './herosection.jpg';

export default function Home() {
  const navigate = useNavigate();

  return (
    <Container className="home-container">
      <section className="hero-section">
        <Row className="align-items-center">
          <Col md={6}>
            <div className="hero-text">
              <h1>Welcome to Our T-Shop</h1>
              <p>
                Discover a wide range of products across various categories. Shop now
                and enjoy great deals and discounts.
              </p>
              <Button onClick={() => navigate('/products')} className="hero-btn">
                Shop Now
              </Button>
            </div>
          </Col>
          <Col md={6}>
            <div className="hero-image">
              <img
                src={heroimg}
                alt="Hero"
                className="img-fluid"
              />
            </div>
          </Col>
        </Row>
      </section>
    </Container>
  );
}
