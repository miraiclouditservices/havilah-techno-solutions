'use client';

import { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import ScrollAnimation from '@/components/ScrollAnimation';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your enquiry! Our team will contact you shortly.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <section className="contact-page section-padding" style={{ paddingTop: '140px' }}>
      <div className="container">
        <ScrollAnimation>
          <div className="text-center mb-5">
            <span className="section-subtitle">Contact Us</span>
            <h2 className="section-title">Get In Touch With Us</h2>
            <p className="section-description">
              Have a question or need a custom solution? Reach out to us and our team will
              get back to you promptly.
            </p>
          </div>
        </ScrollAnimation>

        <div className="row g-4">
          {/* Contact Info */}
          <div className="col-lg-4">
            <ScrollAnimation className="fade-in-left">
              <div className="contact-info-cards">
                <div className="info-card">
                  <div className="info-icon">
                    <FaMapMarkerAlt />
                  </div>
                  <h5>Our Location</h5>
                  <p>Hyderabad, Telangana</p>
                </div>

                <div className="info-card">
                  <div className="info-icon">
                    <FaPhone />
                  </div>
                  <h5>Call Us</h5>
                  <a href="tel:+919505068333">+91 95050 68333</a>
                </div>

                <div className="info-card">
                  <div className="info-icon">
                    <FaEnvelope />
                  </div>
                  <h5>Email Us</h5>
                  <a href="mailto:info@havilahtechnosolutions.com">
                    info@havilahtechnosolutions.com
                  </a>
                </div>
              </div>
            </ScrollAnimation>
          </div>

          {/* Contact Form */}
          <div className="col-lg-8">
            <ScrollAnimation className="fade-in-right">
              <div className="contact-form-card card-custom p-4 p-md-5">
                <h3 className="mb-4">Send Us a Message</h3>
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <input
                        type="text"
                        name="name"
                        className="form-control form-input"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <input
                        type="email"
                        name="email"
                        className="form-control form-input"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <input
                        type="tel"
                        name="phone"
                        className="form-control form-input"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="col-md-6">
                      <input
                        type="text"
                        name="subject"
                        className="form-control form-input"
                        placeholder="Subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <textarea
                        name="message"
                        className="form-control form-input"
                        rows="5"
                        placeholder="Your Message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn-primary-custom">
                        <FaPaperPlane className="me-2" /> Send Message
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-info-cards {
          display: flex;
          flex-direction: column;
          gap: 20px;
          height: 100%;
        }

        .info-card {
          background: linear-gradient(135deg, #f8f9ff 0%, #f0f7ff 100%);
          border-radius: var(--border-radius);
          padding: 30px;
          text-align: center;
          transition: var(--transition);
          border: 1px solid rgba(13, 110, 253, 0.1);
        }

        .info-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow);
          border-color: var(--primary);
        }

        .info-icon {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: var(--gradient);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.3rem;
          margin: 0 auto 16px;
        }

        .info-card h5 {
          font-weight: 600;
          color: var(--dark);
          margin-bottom: 8px;
        }

        .info-card p,
        .info-card a {
          color: var(--secondary);
          margin: 0;
          text-decoration: none;
          font-size: 0.9rem;
        }

        .info-card a:hover {
          color: var(--primary);
        }

        .form-input {
          border: 2px solid #eee;
          border-radius: 12px;
          padding: 14px 18px;
          font-size: 0.95rem;
          transition: var(--transition);
          font-family: 'Poppins', sans-serif;
        }

        .form-input:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 4px rgba(13, 110, 253, 0.1);
        }

        .contact-form-card h3 {
          font-weight: 700;
          color: var(--dark);
        }
      `}</style>
    </section>
  );
}