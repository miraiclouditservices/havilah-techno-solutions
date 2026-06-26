'use client';

import { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import ScrollAnimation from './ScrollAnimation';

const faqs = [
  {
    question: 'How do I place an Order?',
    answer:
      'To place an order, visit our website and navigate to the product page of the item you wish to purchase. Then, either call us or fill out and submit the Enquiry form. Our sales team will contact you promptly to assist you further.',
  },
  {
    question: 'How do I contact customer support?',
    answer:
      'You can reach our customer support team via phone at +91 95050 68333 or email at info@havilahtechnosolutions.com. We are available during business hours to assist you with any queries or concerns.',
  },
  {
    question: 'Do you offer technical support for your products?',
    answer:
      'Yes, we provide comprehensive technical support for all our products. Our team of experienced professionals is ready to help you with installation, configuration, troubleshooting, and maintenance.',
  },
  {
    question: 'How can I request a quote for a large order or custom solution?',
    answer:
      'For large orders or custom solutions, please contact us directly through our Contact Us page or call us at +91 95050 68333. We will work closely with you to understand your requirements and provide a tailored quote.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq-section section-padding" id="faq">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <ScrollAnimation>
              <div className="text-center mb-5">
                <span className="section-subtitle">FAQs</span>
                <h2 className="section-title">Frequently Asked Questions</h2>
                <p className="section-description">
                  Find your right solution and let us know if you need any help.
                </p>
              </div>
            </ScrollAnimation>

            <div className="faq-list">
              {faqs.map((faq, index) => (
                <ScrollAnimation key={index} delay={index * 100}>
                  <div
                    className={`faq-item ${openIndex === index ? 'active' : ''}`}
                    onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  >
                    <div className="faq-question">
                      <h5>{faq.question}</h5>
                      <FaChevronDown
                        className={`faq-icon ${openIndex === index ? 'rotated' : ''}`}
                      />
                    </div>
                    <div className={`faq-answer ${openIndex === index ? 'open' : ''}`}>
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .faq-section {
          background: linear-gradient(135deg, #f8f9ff 0%, #f0f7ff 100%);
        }

        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .faq-item {
          background: white;
          border-radius: var(--border-radius);
          padding: 24px;
          cursor: pointer;
          transition: var(--transition);
          border: 2px solid transparent;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
        }

        .faq-item:hover {
          border-color: rgba(13, 110, 253, 0.2);
        }

        .faq-item.active {
          border-color: var(--primary);
          box-shadow: 0 10px 30px rgba(13, 110, 253, 0.1);
        }

        .faq-question {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
        }

        .faq-question h5 {
          margin: 0;
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--dark);
        }

        .faq-icon {
          transition: transform 0.3s ease;
          color: var(--primary);
          flex-shrink: 0;
        }

        .faq-icon.rotated {
          transform: rotate(180deg);
        }

        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s ease, padding 0.4s ease;
        }

        .faq-answer.open {
          max-height: 300px;
          padding-top: 16px;
        }

        .faq-answer p {
          color: var(--secondary);
          line-height: 1.8;
          margin: 0;
        }
      `}</style>
    </section>
  );
}