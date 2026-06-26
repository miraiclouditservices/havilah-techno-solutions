'use client';

import { useState, useEffect } from 'react';
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import ScrollAnimation from './ScrollAnimation';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'CEO, TechStart India',
    text: 'Havilah Techno Solutions transformed our IT infrastructure completely. Their team is professional, responsive, and truly understands business needs.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'CTO, DataFlow Systems',
    text: 'Outstanding service and support! They delivered our networking solution on time and within budget. Highly recommended for enterprise solutions.',
    rating: 5,
  },
  {
    name: 'Mohammed Ali',
    role: 'IT Manager, Global Corp',
    text: 'The best IT solutions provider in Hyderabad. Their expertise in network management has significantly improved our operations.',
    rating: 5,
  },
  {
    name: 'Ananya Reddy',
    role: 'Director, CloudBase',
    text: 'We have been working with Havilah for over 3 years now. Their consistent quality and affordable pricing make them our go-to IT partner.',
    rating: 4,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((current + 1) % testimonials.length);

  return (
    <section className="testimonials-section section-padding">
      <div className="container">
        <ScrollAnimation>
          <div className="text-center mb-5">
            <span className="section-subtitle">Feedbacks</span>
            <h2 className="section-title">Clients Feedback</h2>
            <p className="section-description">
              At Havilah Techno Solutions, our commitment to excellence and customer
              satisfaction is at the heart of everything we do.
            </p>
          </div>
        </ScrollAnimation>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <ScrollAnimation>
              <div className="testimonial-card">
                <FaQuoteLeft className="quote-icon" />
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={i < testimonials[current].rating ? 'star-filled' : 'star-empty'}
                    />
                  ))}
                </div>
                <p className="testimonial-text">{testimonials[current].text}</p>
                <div className="testimonial-author">
                  <div className="author-avatar">
                    {testimonials[current].name.charAt(0)}
                  </div>
                  <div>
                    <h5 className="author-name">{testimonials[current].name}</h5>
                    <p className="author-role">{testimonials[current].role}</p>
                  </div>
                </div>

                <div className="testimonial-nav">
                  <button onClick={prev} className="nav-btn">
                    <FaChevronLeft />
                  </button>
                  <div className="testimonial-dots">
                    {testimonials.map((_, i) => (
                      <button
                        key={i}
                        className={`dot ${i === current ? 'active' : ''}`}
                        onClick={() => setCurrent(i)}
                      />
                    ))}
                  </div>
                  <button onClick={next} className="nav-btn">
                    <FaChevronRight />
                  </button>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </div>

      <style jsx>{`
        .testimonials-section {
          background: var(--white);
        }

        .testimonial-card {
          background: linear-gradient(135deg, #f8f9ff 0%, #f0f7ff 100%);
          border-radius: 24px;
          padding: 50px 40px;
          text-align: center;
          position: relative;
          border: 1px solid rgba(13, 110, 253, 0.1);
        }

        .quote-icon {
          font-size: 2.5rem;
          color: rgba(13, 110, 253, 0.15);
          margin-bottom: 20px;
        }

        .stars {
          margin-bottom: 20px;
          display: flex;
          justify-content: center;
          gap: 4px;
        }

        .star-filled {
          color: #ffc107;
          font-size: 1.2rem;
        }

        .star-empty {
          color: #ddd;
          font-size: 1.2rem;
        }

        .testimonial-text {
          font-size: 1.15rem;
          color: var(--dark);
          line-height: 1.8;
          font-style: italic;
          margin-bottom: 30px;
          min-height: 80px;
        }

        .testimonial-author {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-bottom: 30px;
        }

        .author-avatar {
          width: 55px;
          height: 55px;
          border-radius: 50%;
          background: var(--gradient);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
          font-size: 1.3rem;
        }

        .author-name {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--dark);
          margin: 0;
          text-align: left;
        }

        .author-role {
          font-size: 0.85rem;
          color: var(--secondary);
          margin: 0;
          text-align: left;
        }

        .testimonial-nav {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
        }

        .nav-btn {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 2px solid var(--primary);
          background: transparent;
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition);
        }

        .nav-btn:hover {
          background: var(--primary);
          color: white;
        }

        .testimonial-dots {
          display: flex;
          gap: 8px;
        }

        .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          border: none;
          background: #ddd;
          cursor: pointer;
          transition: var(--transition);
        }

        .dot.active {
          background: var(--primary);
          width: 30px;
          border-radius: 5px;
        }

        @media (max-width: 576px) {
          .testimonial-card {
            padding: 30px 20px;
          }
          .testimonial-text {
            font-size: 1rem;
          }
        }
      `}</style>
    </section>
  );
}