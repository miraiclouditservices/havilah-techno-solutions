'use client';

import ScrollAnimation from './ScrollAnimation';
import { FaCheckCircle, FaHeadset, FaDollarSign, FaRocket } from 'react-icons/fa';
import Link from 'next/link';

const features = [
  { icon: <FaCheckCircle />, title: 'Quality Service', desc: 'Top quality IT solutions tailored to your needs' },
  { icon: <FaHeadset />, title: 'Expert Support', desc: '24/7 dedicated customer support team' },
  { icon: <FaDollarSign />, title: 'Affordable Price', desc: 'Premium solutions at competitive prices' },
  { icon: <FaRocket />, title: 'Fast Delivery', desc: 'Quick deployment and implementation' },
];

export default function About() {
  return (
    <section className="about-section section-padding" id="about">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <ScrollAnimation className="fade-in-left">
              <div className="about-image-wrapper">
                {/* Main large image */}
                <div className="about-img-collage">
                  <div className="img-main">
                    <img
                      src="https://cdn.prod.website-files.com/605baba32d94435376625d33/65142743cda8a31397792b18_64c2bab0e961ce720a504241_team-meeting-ideas.jpeg"
                      alt="Havilah team meeting"
                    />
                  </div>
                  <div className="img-stack">
                    <div className="img-small">
                      <img
                        src="https://havilahtechnosolutions.com/wp-content/uploads/2020/07/Technology__-17-1024x680.jpg"
                        alt="Havilah technology"
                      />
                    </div>
                    <div className="img-small">
                      <img
                        src="https://havilahtechnosolutions.com/wp-content/uploads/2021/06/Technology__-5-1024x681.jpg"
                        alt="Havilah IT solutions"
                      />
                    </div>
                    <div className="img-small">
                      <img
                        src="https://havilahtechnosolutions.com/wp-content/uploads/2021/06/111-1024x683.jpg"
                        alt="Havilah office"
                      />
                    </div>
                  </div>
                </div>
                {/* Floating badge */}
                <div className="about-experience-badge float-animation">
                  <h3>25+</h3>
                  <p>Expert Professionals</p>
                </div>
              </div>
            </ScrollAnimation>
          </div>

          <div className="col-lg-6">
            <ScrollAnimation className="fade-in-right">
              <span className="section-subtitle">Who We Are</span>
              <h2 className="section-title">
                We Can Take Your Business
                <br />
                <span className="gradient-text">To The Next Level.</span>
              </h2>
              <p className="about-text">
                Reliable source for Network Consulting Services, Enterprise Networking
                Solutions for end-to-end IT solutions such as IT Network &amp;
                Infrastructure and Network Management Services in Hyderabad.
              </p>
              <p className="about-text">
                We have built a business based on a culture of listening to, understanding
                and advising our customers based on their distinctive business needs. Our
                motto is to provide a top quality service at an affordable price for our
                clients.
              </p>

              <div className="about-features">
                {features.map((feature, index) => (
                  <div key={index} className="about-feature-item">
                    <div className="feature-icon">{feature.icon}</div>
                    <div>
                      <h5>{feature.title}</h5>
                      <p>{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/contact" className="btn-primary-custom mt-4">
                Contact Us
              </Link>
            </ScrollAnimation>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-section {
          background: var(--bg-card);
        }

        /* ── Image Collage Layout ─────────────────── */
        .about-image-wrapper {
          position: relative;
          padding-bottom: 24px;
        }

        .about-img-collage {
          display: flex;
          gap: 12px;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: var(--shadow-lg);
          height: 440px;
        }

        .img-main {
          flex: 1.6;
          overflow: hidden;
          border-radius: 16px;
        }

        .img-main img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }

        .img-main:hover img {
          transform: scale(1.04);
        }

        .img-stack {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .img-small {
          flex: 1;
          overflow: hidden;
          border-radius: 12px;
        }

        .img-small img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }

        .img-small:hover img {
          transform: scale(1.06);
        }

        /* ── Floating Badge ──────────────────────── */
        .about-experience-badge {
          position: absolute;
          bottom: 0px;
          right: -16px;
          background: var(--gradient);
          color: white;
          padding: 20px 26px;
          border-radius: 18px;
          text-align: center;
          box-shadow: 0 10px 40px rgba(13, 110, 253, 0.4);
          z-index: 2;
        }

        .about-experience-badge h3 {
          font-size: 2.2rem;
          font-weight: 800;
          margin: 0;
          line-height: 1;
        }

        .about-experience-badge p {
          margin: 4px 0 0;
          font-size: 0.8rem;
          opacity: 0.9;
          white-space: nowrap;
        }

        /* ── Text & Features ─────────────────────── */
        .about-text {
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 1rem;
        }

        .about-features {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-top: 2rem;
        }

        .about-feature-item {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          padding: 12px;
          border-radius: 12px;
          transition: var(--transition);
        }

        .about-feature-item:hover {
          background: rgba(13, 110, 253, 0.05);
        }

        .feature-icon {
          color: var(--primary);
          font-size: 1.2rem;
          margin-top: 2px;
          flex-shrink: 0;
        }

        .about-feature-item h5 {
          font-size: 0.95rem;
          font-weight: 600;
          margin-bottom: 2px;
          color: var(--text-heading);
        }

        .about-feature-item p {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin: 0;
        }

        /* ── Responsive ──────────────────────────── */
        @media (max-width: 768px) {
          .about-img-collage { height: 280px; }
          .about-features { grid-template-columns: 1fr; }
          .about-experience-badge {
            right: 6px;
            bottom: -4px;
            padding: 14px 18px;
          }
          .about-experience-badge h3 { font-size: 1.6rem; }
        }

        @media (max-width: 576px) {
          .about-img-collage { height: 220px; gap: 8px; }
          .img-stack { gap: 8px; }
        }
      `}</style>
    </section>
  );
}