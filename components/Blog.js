'use client';

import { FaCalendar, FaArrowRight } from 'react-icons/fa';
import ScrollAnimation from './ScrollAnimation';

const blogs = [
  {
    title: 'The Future of Enterprise Networking Solutions',
    excerpt: 'Explore how modern networking technologies are reshaping business infrastructure and improving operational efficiency.',
    date: 'Jan 15, 2025',
    category: 'Networking',
    color: '#0d6efd',
    image: 'https://havilahtechnosolutions.com/wp-content/uploads/2020/07/Technology__-17-1024x680.jpg',
  },
  {
    title: 'Top 10 IT Security Best Practices for 2025',
    excerpt: 'Protect your business with these essential security measures that every organization should implement.',
    date: 'Jan 10, 2025',
    category: 'Security',
    color: '#00c9a7',
    image: 'https://havilahtechnosolutions.com/wp-content/uploads/2021/06/Technology__-5-1024x681.jpg',
  },
  {
    title: 'Cloud Migration: A Complete Guide for SMBs',
    excerpt: 'Learn the step-by-step process of migrating your business operations to the cloud efficiently.',
    date: 'Jan 05, 2025',
    category: 'Cloud',
    color: '#ff6b6b',
    image: 'https://havilahtechnosolutions.com/wp-content/uploads/2021/06/111-1024x683.jpg',
  },
];

export default function Blog() {
  return (
    <section className="blog-section section-padding">
      <div className="container">
        <ScrollAnimation>
          <div className="text-center mb-5">
            <span className="section-subtitle">Blogs</span>
            <h2 className="section-title">Latest Blogs</h2>
            <p className="section-description">
              Stay updated with the latest trends and insights in the IT industry.
            </p>
          </div>
        </ScrollAnimation>

        <div className="row g-4">
          {blogs.map((blog, index) => (
            <div key={index} className="col-lg-4 col-md-6">
              <ScrollAnimation delay={index * 150}>
                <div className="blog-card card-custom">
                  <div className="blog-image">
                    <img src={blog.image} alt={blog.title} className="blog-img" />
                    <span className="blog-category" style={{ background: blog.color }}>
                      {blog.category}
                    </span>
                  </div>
                  <div className="blog-content">
                    <div className="blog-date">
                      <FaCalendar /> {blog.date}
                    </div>
                    <h4 className="blog-title">{blog.title}</h4>
                    <p className="blog-excerpt">{blog.excerpt}</p>
                    <a href="#" className="blog-link">
                      Read More <FaArrowRight />
                    </a>
                  </div>
                </div>
              </ScrollAnimation>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .blog-section {
          background: linear-gradient(135deg, #f8f9ff 0%, #f0f7ff 100%);
        }

        .blog-card {
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .blog-image {
          height: 220px;
          position: relative;
          overflow: hidden;
        }

        .blog-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }

        .blog-card:hover .blog-img {
          transform: scale(1.06);
        }

        .blog-category {
          position: absolute;
          top: 16px;
          left: 16px;
          padding: 6px 16px;
          border-radius: 50px;
          color: white;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .blog-content {
          padding: 24px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .blog-date {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          color: var(--secondary);
          margin-bottom: 12px;
        }

        .blog-title {
          font-size: 1.15rem;
          font-weight: 600;
          color: var(--dark);
          margin-bottom: 12px;
          line-height: 1.5;
          transition: color 0.3s;
        }

        .blog-card:hover .blog-title {
          color: var(--primary);
        }

        .blog-excerpt {
          font-size: 0.9rem;
          color: var(--secondary);
          line-height: 1.7;
          flex: 1;
        }

        .blog-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--primary);
          font-weight: 600;
          text-decoration: none;
          font-size: 0.9rem;
          transition: gap 0.3s;
        }

        .blog-link:hover {
          gap: 14px;
        }
      `}</style>
    </section>
  );
}