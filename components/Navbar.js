'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaPhone, FaEnvelope, FaBars, FaTimes } from 'react-icons/fa';

export default function Navbar() {
  const pathname = usePathname();
  // Define navigation items for both desktop and mobile menus
  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/products', label: 'Products' },
    { href: '/contact', label: 'Contact Us' },
  ];
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container d-flex justify-content-between align-items-center">
          <div className="d-flex gap-4">
            <a href="tel:+919505068333" className="top-link">
              <FaPhone size={12} /> +91 95050 68333
            </a>
            <a href="mailto:info@havilahtechnosolutions.com" className="top-link d-none d-md-flex">
              <FaEnvelope size={12} /> info@havilahtechnosolutions.com
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`main-navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container d-flex justify-content-between align-items-center">
          <Link href="/" className="navbar-brand-custom">
            <span className="brand-icon">H</span>
            <span className="brand-text">
              Havilah<span className="text-accent"> Techno Solutions</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="nav-links d-none d-lg-flex">
            {navItems.map((item, idx) => (
              <Link key={idx} href={item.href} className={`nav-link-custom${pathname === item.href ? ' active' : ''}`}>
                {item.label}
              </Link>
            ))}
          </div>

          <Link href="/contact" className="btn-primary-custom d-none d-lg-inline-block">
            Get Started
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn d-lg-none"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}> 
          {navItems.map((item, idx) => (
            <Link key={idx} href={item.href} className="mobile-link" onClick={() => setMenuOpen(false)}>{item.label}</Link>
          ))}
          <Link href="/contact" className="btn-primary-custom mt-3 text-center" onClick={() => setMenuOpen(false)}>
            Get Started
          </Link>
        </div>
      </nav>

      <style jsx>{`
        /* ── Top Bar ──────────────────────────────── */
        .top-bar {
          background: var(--bg-dark);
          padding: 7px 0;
          font-size: 0.8rem;
          letter-spacing: 0.01em;
        }

        .top-link {
          color: rgba(255, 255, 255, 0.65);
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: color 0.25s;
        }

        .top-link:hover {
          color: var(--accent);
        }

        /* ── Main Navbar ──────────────────────────── */
        .main-navbar {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: var(--bg-card);
          padding: 16px 0;
          transition: var(--transition);
          border-bottom: 1px solid var(--border);
        }

        .main-navbar.scrolled {
          padding: 12px 0;
          box-shadow: 0 2px 16px rgba(0,0,0,0.08);
        }

        /* ── Brand ────────────────────────────────── */
        .navbar-brand-custom {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          color: var(--text-heading);
          font-weight: 700;
          font-size: 1.25rem;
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

        .text-accent {
          color: var(--primary);
        }

        /* ── Nav Links ────────────────────────────── */
        .nav-links {
          gap: 24px; /* increased horizontal spacing for premium feel */
          align-items: center;
        }

        .nav-link-custom {
          text-decoration: none;
          color: var(--text-primary);
          font-weight: 500;
          font-size: 0.925rem;
          padding: 6px 18px; /* refined padding for tighter look */
          border-radius: 8px;
          transition: var(--transition);
          white-space: nowrap;
          letter-spacing: 0.01em;
        }

        .nav-link-custom:hover,
        .nav-link-custom:focus,
        .nav-link-custom.active {
          text-decoration: none;
          color: var(--primary);
          background: rgba(13, 110, 253, 0.07);
        }

        .nav-link-custom:visited {
          color: var(--text-primary);
        }

        .nav-link-custom.active:visited {
          color: var(--primary);
        }

        /* ── Mobile ───────────────────────────────── */
        .mobile-menu-btn {
          background: none;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          padding: 8px;
        }

        .mobile-menu {
          display: none;
          flex-direction: column;
          padding: 16px 20px 20px;
          background: var(--bg-card);
          border-top: 1px solid var(--border);
          gap: 12px; /* broader vertical spacing */
        }

        .mobile-menu.open {
          display: flex;
        }

        .mobile-link {
          text-decoration: none;
          color: var(--text-primary);
          font-weight: 500;
          font-size: 0.9rem;
          padding: 10px 14px;
          border-radius: 8px;
          transition: var(--transition);
        }

        .mobile-link:hover {
          background: rgba(13, 110, 253, 0.07);
          color: var(--primary);
        }

        @media (max-width: 576px) {
          .brand-text { font-size: 0.95rem; }
        }
      `}</style>
    </>
  );
}