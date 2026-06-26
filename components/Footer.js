'use client';

import Link from 'next/link';
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaArrowUp,
  FaHeart,
} from 'react-icons/fa';
import { useState, useEffect } from 'react';

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      <footer className="footer-section">
        <div className="footer-top">
          <div className="container">
            <div className="row g-4">
              {/* About */}
              <div className="col-lg-4 col-md-6">
                <div className="footer-widget">
                  <div className="footer-brand">
                    <span className="brand-icon">H</span>
                    <span className="brand-name">Havilah Techno Solutions</span>
                  </div>
                  <p className="footer-about">
                    Reliable source for Network Consulting Services, Enterprise Networking
                    Solutions for end-to-end IT solutions such as IT Network &amp;
                    Infrastructure and Network Management Services in Hyderabad.
                  </p>
                  <div className="social-links">
                    <a href="#" className="social-link"><FaFacebook /></a>
                    <a href="#" className="social-link"><FaTwitter /></a>
                    <a href="#" className="social-link"><FaLinkedin /></a>
                    <a href="#" className="social-link"><FaInstagram /></a>
                  </div>
                </div>
              </div>

              {/* Useful Links */}
              <div className="col-lg-2 col-md-6">
                <div className="footer-widget">
                  <h4 className="widget-title">Useful Links</h4>
                  <ul className="footer-links">
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="/about">About Us</Link></li>
                    <li><Link href="/services">Services</Link></li>
                    <li><Link href="/products">Products</Link></li>
                    <li><Link href="/contact">Contact Us</Link></li>
                  </ul>
                </div>
              </div>

              {/* Services */}
              <div className="col-lg-3 col-md-6">
                <div className="footer-widget">
                  <h4 className="widget-title">Services</h4>
                  <ul className="footer-links">
                    <li><a href="#">IT Solutions</a></li>
                    <li><a href="#">IT Services</a></li>
                    <li><a href="#">IT Products</a></li>
                    <li><a href="#">Blogs</a></li>
                    <li><a href="#">Terms &amp; Conditions</a></li>
                  </ul>
                </div>
              </div>

              {/* Contact */}
              <div className="col-lg-3 col-md-6">
                <div className="footer-widget">
                  <h4 className="widget-title">Contact</h4>
                  <ul className="footer-contact">
                    <li>
                      <FaMapMarkerAlt className="contact-icon" />
                      <span>Hyderabad, Telangana</span>
                    </li>
                    <li>
                      <FaPhone className="contact-icon" />
                      <a href="tel:+919505068333">+91 95050 68333</a>
                    </li>
                    <li>
                      <FaEnvelope className="contact-icon" />
                      <a href="mailto:info@havilahtechnosolutions.com">
                        info@havilahtechnosolutions.com
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container">
            <p>
              Copyright © Havilah Techno Solutions 2026 - All Right Reserved
            </p>
          </div>
        </div>
      </footer>

      {/* Back to Top */}
      <button
        className={`back-to-top ${showTop ? 'visible' : ''}`}
        onClick={scrollToTop}
      >
        <FaArrowUp />
      </button>

      <style jsx>{`
        /* ── Footer Wrapper ───────────────────────── */
        .footer-section {
          background: var(--bg-dark);
          color: rgba(255, 255, 255, 0.70);
        }

        .footer-top {
          padding: 72px 0 40px;
        }

        /* ── Brand ────────────────────────────────── */
        .footer-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 18px;
        }

        .brand-icon {
          width: 42px;
          height: 42px;
          background: var(--gradient);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FFFFFF;
          font-weight: 800;
          font-size: 1.3rem;
          flex-shrink: 0;
        }

        .brand-name {
          color: #FFFFFF;
          font-weight: 700;
          font-size: 1.1rem;
        }

        .footer-about {
          font-size: 0.875rem;
          line-height: 1.8;
          color: rgba(255, 255, 255, 0.50);
          margin-bottom: 20px;
        }

        /* ── Social ───────────────────────────────── */
        .social-links {
          display: flex;
          gap: 10px;
        }

        .social-link {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.10);
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255, 255, 255, 0.65);
          transition: var(--transition);
          text-decoration: none;
        }

        .social-link:hover {
          background: var(--primary);
          border-color: var(--primary);
          color: #FFFFFF;
          transform: translateY(-2px);
        }

        /* ── Widget ───────────────────────────────── */
        .widget-title {
          color: #FFFFFF;
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 22px;
          position: relative;
          padding-bottom: 12px;
        }

        .widget-title::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 36px;
          height: 2px;
          background: var(--gradient);
          border-radius: 2px;
        }

        /* ── Links ────────────────────────────────── */
        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-links li {
          margin-bottom: 10px;
        }

        .footer-links a {
          color: rgba(255, 255, 255, 0.50);
          text-decoration: none;
          font-size: 0.875rem;
          transition: var(--transition);
          display: inline-block;
        }

        .footer-links a:hover {
          color: var(--accent);
          transform: translateX(4px);
        }

        /* ── Contact ──────────────────────────────── */
        .footer-contact {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-contact li {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 14px;
          font-size: 0.875rem;
          color: rgba(255, 255, 255, 0.50);
        }

        .contact-icon {
          color: var(--primary);
          margin-top: 3px;
          flex-shrink: 0;
        }

        .footer-contact a {
          color: rgba(255, 255, 255, 0.50);
          text-decoration: none;
          transition: color 0.25s;
        }

        .footer-contact a:hover {
          color: var(--accent);
        }

        /* ── Bottom Bar ───────────────────────────── */
        .footer-bottom {
          border-top: 1px solid rgba(232, 230, 227, 0.10);
          padding: 18px 0;
          text-align: center;
        }

        .footer-bottom p {
          margin: 0;
          font-size: 0.82rem;
          color: rgba(255, 255, 255, 0.35);
        }

        /* ── Back to Top ──────────────────────────── */
        .back-to-top {
          position: fixed;
          bottom: 28px;
          right: 28px;
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: var(--gradient);
          color: #FFFFFF;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
          box-shadow: 0 4px 16px rgba(13, 110, 253, 0.35);
          opacity: 0;
          visibility: hidden;
          transform: translateY(16px);
          transition: var(--transition);
          z-index: 999;
        }

        .back-to-top.visible {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .back-to-top:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(13, 110, 253, 0.45);
        }
      `}</style>
    </>
  );
}