'use client';

import { useState, useEffect } from 'react';
import { FaArrowRight, FaPlay } from 'react-icons/fa';
import Link from 'next/link';

export default function Hero() {
  const [currentWord, setCurrentWord] = useState(0);
  const words = ['IT Solutions', 'IT Services', 'IT Products'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-section">
      {/* Animated Background Shapes */}
      <div className="bg-shape" style={{ width: 300, height: 300, top: '-5%', right: '-5%', background: 'var(--primary)' }}></div>
      <div className="bg-shape" style={{ width: 200, height: 200, bottom: '10%', left: '-3%', background: 'var(--accent)', animationDelay: '5s' }}></div>
      <div className="bg-shape" style={{ width: 150, height: 150, top: '40%', right: '20%', background: '#ff6b6b', animationDelay: '10s' }}></div>

      <div className="container">
        <div className="row align-items-center min-vh-100">
          <div className="col-lg-7">
            <div className="hero-content">
              <div className="hero-badge">
                <span className="badge-dot"></span>
                Welcome to Havilah Techno Solutions
              </div>

              <h1 className="hero-title">
                We Provide
                <br />
                <span className="hero-animated-text gradient-text">
                  {words[currentWord]}
                </span>
              </h1>

              <p className="hero-description">
                Reliable source for Network Consulting Services, Enterprise Networking
                Solutions for end-to-end IT solutions such as IT Network &amp;
                Infrastructure and Network Management Services in Hyderabad.
              </p>

              <div className="hero-buttons">
                <Link href="/contact" className="btn-primary-custom">
                  Get Started <FaArrowRight className="ms-2" />
                </Link>
                <Link href="/about" className="btn-outline-custom">
                  Learn More
                </Link>
              </div>

              <div className="hero-stats-mini">
                <div className="mini-stat">
                  <span className="mini-stat-number">25+</span>
                  <span className="mini-stat-label">Professionals</span>
                </div>
                <div className="mini-divider"></div>
                <div className="mini-stat">
                  <span className="mini-stat-number">200+</span>
                  <span className="mini-stat-label">Happy Clients</span>
                </div>
                <div className="mini-divider"></div>
                <div className="mini-stat">
                  <span className="mini-stat-number">4.5★</span>
                  <span className="mini-stat-label">Rating</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-5 d-none d-lg-block">
            <div className="hero-visual">
              <div className="hero-card float-animation">
                <div className="hero-card-icon">🌐</div>
                <h3>Network Solutions</h3>
                <p>Enterprise-grade networking</p>
              </div>
              <div className="hero-card-secondary float-animation" style={{ animationDelay: '1s' }}>
                <div className="hero-card-icon">🔒</div>
                <h3>IT Security</h3>
                <p>Protect your business</p>
              </div>
              <div className="hero-card-tertiary float-animation" style={{ animationDelay: '2s' }}>
                <div className="hero-card-icon">☁️</div>
                <h3>Cloud Services</h3>
                <p>Scale with confidence</p>
              </div>
              <div className="hero-circle rotate-animation"></div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-section {
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, #f8f9ff 0%, #e8f4f8 50%, #f0f0ff 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
        }

        .hero-content {
          padding: 2rem 0;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(13, 110, 253, 0.1);
          border: 1px solid rgba(13, 110, 253, 0.2);
          padding: 8px 20px;
          border-radius: 50px;
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--primary);
          margin-bottom: 1.5rem;
          animation: fadeInDown 1s ease;
        }

        .badge-dot {
          width: 8px;
          height: 8px;
          background: var(--accent);
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 800;
          color: var(--dark);
          line-height: 1.2;
          margin-bottom: 1.5rem;
          animation: fadeInUp 1s ease 0.2s both;
        }

        .hero-animated-text {
          display: inline-block;
          transition: all 0.5s ease;
          font-size: 4rem;
        }

        .hero-description {
          font-size: 1.15rem;
          color: var(--secondary);
          line-height: 1.8;
          max-width: 550px;
          margin-bottom: 2rem;
          animation: fadeInUp 1s ease 0.4s both;
        }

        .hero-buttons {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 3rem;
          animation: fadeInUp 1s ease 0.6s both;
        }

        .hero-stats-mini {
          display: flex;
          align-items: center;
          gap: 24px;
          animation: fadeInUp 1s ease 0.8s both;
        }

        .mini-stat {
          display: flex;
          flex-direction: column;
        }

        .mini-stat-number {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--dark);
        }

        .mini-stat-label {
          font-size: 0.8rem;
          color: var(--secondary);
        }

        .mini-divider {
          width: 1px;
          height: 40px;
          background: #ddd;
        }

        /* Hero Visual */
        .hero-visual {
          position: relative;
          height: 500px;
        }

        .hero-card,
        .hero-card-secondary,
        .hero-card-tertiary {
          position: absolute;
          background: white;
          border-radius: 20px;
          padding: 24px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
          text-align: center;
          z-index: 2;
        }

        .hero-card {
          top: 10%;
          right: 10%;
          width: 200px;
        }

        .hero-card-secondary {
          top: 45%;
          left: 5%;
          width: 180px;
        }

        .hero-card-tertiary {
          bottom: 5%;
          right: 15%;
          width: 190px;
        }

        .hero-card-icon {
          font-size: 2.5rem;
          margin-bottom: 8px;
        }

        .hero-card h3 {
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 4px;
          color: var(--dark);
        }

        .hero-card p,
        .hero-card-secondary p,
        .hero-card-tertiary p {
          font-size: 0.8rem;
          color: var(--secondary);
          margin: 0;
        }

        .hero-circle {
          position: absolute;
          width: 350px;
          height: 350px;
          border: 2px dashed rgba(13, 110, 253, 0.15);
          border-radius: 50%;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 1;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 991px) {
          .hero-title {
            font-size: 2.5rem;
          }
          .hero-animated-text {
            font-size: 2.8rem;
          }
        }

        @media (max-width: 576px) {
          .hero-title {
            font-size: 2rem;
          }
          .hero-animated-text {
            font-size: 2.2rem;
          }
          .hero-description {
            font-size: 1rem;
          }
          .hero-stats-mini {
            gap: 16px;
          }
          .mini-stat-number {
            font-size: 1.2rem;
          }
        }
      `}</style>
    </section>
  );
}