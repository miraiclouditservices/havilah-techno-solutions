'use client';

import { useEffect, useState, useRef } from 'react';
import { FaUsers, FaBoxOpen, FaSmile, FaStar } from 'react-icons/fa';

const stats = [
  { icon: <FaUsers />, end: 25, suffix: '+', label: 'Experienced Professionals', color: '#0d6efd' },
  { icon: <FaBoxOpen />, end: 3000, suffix: '+', label: 'Products Sold', color: '#00c9a7' },
  { icon: <FaSmile />, end: 200, suffix: '+', label: 'Happy Clients', color: '#ff6b6b' },
  { icon: <FaStar />, end: 4.5, suffix: '+', label: 'Star Rating', color: '#ffc107', decimal: true },
];

function Counter({ end, suffix, decimal }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;

    const duration = 2000;
    const steps = 60;
    const increment = end / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(decimal ? Math.round(current * 10) / 10 : Math.round(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [started, end, decimal]);

  return (
    <span ref={ref}>
      {decimal ? count.toFixed(1) : count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="stats-section">
      <div className="container">
        <div className="row g-4">
          {stats.map((stat, index) => (
            <div key={index} className="col-6 col-md-3">
              <div className="stat-card" style={{ '--stat-color': stat.color }}>
                <div className="stat-icon">{stat.icon}</div>
                <h3 className="stat-number">
                  <Counter end={stat.end} suffix={stat.suffix} decimal={stat.decimal} />
                </h3>
                <p className="stat-label">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .stats-section {
          padding: 80px 0;
          background: var(--bg-dark);
          position: relative;
          overflow: hidden;
        }

        .stats-section::before {
          content: '';
          position: absolute;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(13,110,253,0.12), transparent 70%);
          top: -200px;
          right: -100px;
          border-radius: 50%;
          pointer-events: none;
        }

        .stats-section::after {
          content: '';
          position: absolute;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(0,201,167,0.08), transparent 70%);
          bottom: -150px;
          left: -80px;
          border-radius: 50%;
          pointer-events: none;
        }

        .stat-card {
          text-align: center;
          padding: 36px 24px;
          border-radius: var(--border-radius);
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          transition: var(--transition);
          position: relative;
          z-index: 1;
        }

        .stat-card:hover {
          transform: translateY(-8px);
          background: rgba(255, 255, 255, 0.08);
          border-color: var(--stat-color);
          box-shadow: 0 12px 32px rgba(0,0,0,0.25);
        }

        .stat-icon {
          font-size: 2.2rem;
          color: var(--stat-color);
          margin-bottom: 16px;
          display: block;
        }

        .stat-number {
          font-size: 2.5rem;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 8px;
          line-height: 1;
        }

        .stat-label {
          color: rgba(255, 255, 255, 0.65);
          font-size: 0.9rem;
          font-weight: 400;
          margin: 0;
          line-height: 1.5;
        }

        @media (max-width: 768px) {
          .stats-section { padding: 60px 0; }
          .stat-card { padding: 24px 16px; }
          .stat-number { font-size: 1.8rem; }
          .stat-label { font-size: 0.8rem; }
        }
      `}</style>
    </section>
  );
}