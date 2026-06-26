'use client';

import { FaNetworkWired, FaServer, FaShieldAlt, FaCloud, FaTools, FaHeadset } from 'react-icons/fa';
import ScrollAnimation from '@/components/ScrollAnimation';

const services = [
  {
    icon: <FaNetworkWired />,
    title: 'Network Consulting',
    description: 'Expert network consulting services to design, implement, and optimize your IT infrastructure.',
    color: '#0d6efd',
  },
  {
    icon: <FaServer />,
    title: 'Enterprise Networking',
    description: 'End-to-end enterprise networking solutions for seamless business connectivity and operations.',
    color: '#00c9a7',
  },
  {
    icon: <FaShieldAlt />,
    title: 'IT Security',
    description: 'Comprehensive security solutions to protect your business from cyber threats and vulnerabilities.',
    color: '#ff6b6b',
  },
  {
    icon: <FaCloud />,
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure and migration services for modern business needs.',
    color: '#ffc107',
  },
  {
    icon: <FaTools />,
    title: 'IT Infrastructure',
    description: 'Complete IT infrastructure setup, management, and maintenance services.',
    color: '#6f42c1',
  },
  {
    icon: <FaHeadset />,
    title: 'Network Management',
    description: 'Proactive network monitoring and management to ensure maximum uptime and performance.',
    color: '#fd7e14',
  },
];

export default function ServicesPage() {
  return (
    <section className="services-page section-padding" style={{ paddingTop: '140px' }}>
      <div className="container">
        <ScrollAnimation>
          <div className="text-center mb-5">
            <span className="section-subtitle">Our Services</span>
            <h2 className="section-title">What We Offer</h2>
            <p className="section-description">
              We provide comprehensive IT solutions and services to help your business
              grow and succeed in the digital world.
            </p>
          </div>
        </ScrollAnimation>

        <div className="row g-4">
          {services.map((service, index) => (
            <div key={index} className="col-lg-4 col-md-6">
              <ScrollAnimation delay={index * 100}>
                <div className="service-card card-custom p-4">
                  <div
                    className="service-icon"
                    style={{ background: `${service.color}15`, color: service.color }}
                  >
                    {service.icon}
                  </div>
                  <h4 className="service-title">{service.title}</h4>
                  <p className="service-desc">{service.description}</p>
                  <a href="#" className="service-link" style={{ color: service.color }}>
                    Learn More →
                  </a>
                </div>
              </ScrollAnimation>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .services-page {
          background: linear-gradient(135deg, #f8f9ff 0%, #f0f7ff 100%);
          min-height: 100vh;
        }

        .service-card {
          height: 100%;
          text-align: center;
          padding: 40px 30px !important;
        }

        .service-icon {
          width: 80px;
          height: 80px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          margin: 0 auto 24px;
          transition: var(--transition);
        }

        .service-card:hover .service-icon {
          transform: scale(1.1) rotate(5deg);
        }

        .service-title {
          font-size: 1.2rem;
          font-weight: 600;
          color: var(--dark);
          margin-bottom: 12px;
        }

        .service-desc {
          font-size: 0.9rem;
          color: var(--secondary);
          line-height: 1.7;
          margin-bottom: 20px;
        }

        .service-link {
          font-weight: 600;
          text-decoration: none;
          font-size: 0.9rem;
          transition: var(--transition);
        }

        .service-link:hover {
          letter-spacing: 1px;
        }
      `}</style>
    </section>
  );
}