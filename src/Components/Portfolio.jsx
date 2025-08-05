// Portfolio.jsx
import React from 'react';
import './Portfolio.css';

const projectData = {
  Shopify: [
    { image: '/portfolio1_lg.jpg', title: 'Shopify 1', category: 'Store / Design', link: '#' },
    { image: '/portfolio1_lg.jpg', title: 'Shopify 2', category: 'Store / App', link: '#' },
    { image: '/portfolio1_lg.jpg', title: 'Shopify 3', category: 'Custom Theme', link: '#' },
    { image: '/portfolio1_lg.jpg', title: 'Shopify 4', category: 'Dawn Custom', link: '#' },
  ],
  WordPress: [
    { image: '/portfolio1_lg.jpg', title: 'WP 1', category: 'Theme Dev', link: '#' },
    { image: '/portfolio1_lg.jpg', title: 'WP 2', category: 'Plugin Dev', link: '#' },
    { image: '/portfolio1_lg.jpg', title: 'WP 3', category: 'Custom WP', link: '#' },
    { image: '/portfolio1_lg.jpg', title: 'WP 4', category: 'WooCommerce', link: '#' },
  ],
  Frontend: [
    { image: '/portfolio1_lg.jpg', title: 'React UI', category: 'React / JS', link: '#' },
    { image: '/portfolio1_lg.jpg', title: 'CSS Anim', category: 'HTML / CSS', link: '#' },
    { image: '/portfolio1_lg.jpg', title: 'Grid Layout', category: 'CSS / Flexbox', link: '#' },
    { image: '/portfolio1_lg.jpg', title: 'Landing Page', category: 'HTML / CSS / JS', link: '#' },
  ],
  Backend: [
    { image: '/portfolio1_lg.jpg', title: 'PHP Login', category: 'PHP / MySQL', link: '#' },
    { image: '/portfolio1_lg.jpg', title: 'Laravel CRUD', category: 'Laravel / SQL', link: '#' },
    { image: '/portfolio1_lg.jpg', title: 'API Build', category: 'Node / Express', link: '#' },
    { image: '/portfolio1_lg.jpg', title: 'Admin Panel', category: 'PHP / Admin', link: '#' },
  ]
};

const Portfolio = () => {
  const renderSection = (category) => (
    <div className="portfolio-category" key={category}>
      <h2 className="category-title">{category}</h2>
      <div className="portfolio-grid">
        {projectData[category].map((item, idx) => (
          <a
            key={idx}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="portfolio-card"
          >
            <img src={item.image} alt={item.title} />
            <div className="overlay">
              <div className="plus-icon">+</div>
              <h3>{item.title}</h3>
              <p>{item.category}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );

  return (
    <section className="portfolio-section">
      <div className="container">
        <h1 className="heading">PORTFOLIO</h1>
        {Object.keys(projectData).map((category) => renderSection(category))}
      </div>
    </section>
  );
};

export default Portfolio;
