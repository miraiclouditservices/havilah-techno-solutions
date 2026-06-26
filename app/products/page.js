'use client';

import { FaLaptop, FaPrint, FaDesktop, FaHdd, FaWifi, FaCamera } from 'react-icons/fa';
import ScrollAnimation from '@/components/ScrollAnimation';
import Link from 'next/link';

const products = [
  {
    icon: <FaLaptop />,
    title: 'Laptops & Notebooks',
    description: 'Wide range of business laptops from top brands like HP, Dell, Lenovo, and more.',
    price: 'Starting ₹25,000',
    color: '#0d6efd',
  },
  {
    icon: <FaDesktop />,
    title: 'Desktops & Workstations',
    description: 'High-performance desktops and workstations for every business requirement.',
    price: 'Starting ₹20,000',
    color: '#00c9a7',
  },
  {
    icon: <FaPrint />,
    title: 'Printers & Scanners',
    description: 'Enterprise printers, scanners, and multifunction devices for office productivity.',
    price: 'Starting ₹8,000',
    color: '#ff6b6b',
  },
  {
    icon: <FaWifi />,
    title: 'Networking Equipment',
    description: 'Routers, switches, access points, and complete networking hardware solutions.',
    price: 'Starting ₹3,000',
    color: '#ffc107',
  },
  {
    icon: <FaHdd />,
    title: 'Storage Solutions',
    description: 'NAS, SAN, and external storage devices for secure data management.',
    price: 'Starting ₹5,000',
    color: '#6f42c1',
  },
  {
    icon: <FaCamera />,
    title: 'CCTV & Surveillance',
    description: 'IP cameras, DVR/NVR systems, and complete surveillance solutions.',
    price: 'Starting ₹12,000',
    color: '#fd7e14',
  },
];

export default function ProductsPage() {
  return (
    <section className="products-page section-padding" style={{ paddingTop: '140px' }}>
      <div className="container">
        <ScrollAnimation>
          <div className="text-center mb-5">
            <span className="section-subtitle">Our Products</span>
            <h2 className="section-title">IT Products &amp; Hardware</h2>
            <p className="section-description">
              Browse our extensive range of IT products and hardware solutions for your business needs.
            </p>
          </div>
        </ScrollAnimation>

        <div className="row g-4">
          {products.map((product, index) => (
            <div key={index} className="col-lg-4 col-md-6">
              <ScrollAnimation delay={index * 100}>
                <div className="product-card card-custom">
                  <div className="product-header" style={{ background: `linear-gradient(135deg, ${product.color}15, ${product.color}08)` }}>
                    <div className="product-icon" style={{ color: product.color }}>
                      {product.icon}
                    </div>
                  </div>
                  <div className="product-body">
                    <h4>{product.title}</h4>
                    <p>{product.description}</p>
                    <div className="product-footer">
                      <span className="product-price" style={{ color: product.color }}>{product.price}</span>
                      <Link href="/contact" className="btn-outline-custom btn-sm">
                        Enquire
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .products-page {
          background: var(--white);
          min-height: 100vh;
        }

        .product-card {
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .product-header {
          padding: 40px;
          text-align: center;
        }

        .product-icon {
          font-size: 3.5rem;
        }

        .product-body {
          padding: 24px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .product-body h4 {
          font-size: 1.15rem;
          font-weight: 600;
          color: var(--dark);
          margin-bottom: 10px;
        }

        .product-body p {
          font-size: 0.9rem;
          color: var(--secondary);
          line-height: 1.7;
          flex: 1;
        }

        .product-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 16px;
          border-top: 1px solid #eee;
        }

        .product-price {
          font-weight: 700;
          font-size: 0.95rem;
        }

        .btn-sm {
          padding: 8px 20px !important;
          font-size: 0.85rem !important;
        }
      `}</style>
    </section>
  );
}