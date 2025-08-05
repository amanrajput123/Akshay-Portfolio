import React from 'react';
import './Services.css';

const serviceData = [
  {
    title: 'Custom Website Development',
    icon: '/icon6.png',
    description: 'Responsive websites using HTML, CSS, JavaScript & PHP tailored to your business needs.',
  },
  {
    title: 'WordPress Development',
    icon: '/icon6.png',
    description: 'Theme setup, plugin customization, and full WordPress website creation including WooCommerce.',
  },
  {
    title: 'Shopify Store Development',
    icon: '/icon6.png',
    description: 'Custom Shopify design, product setup, and advanced features using Dawn theme & metafields.',
  },
  {
    title: 'Frontend Development',
    icon: '/icon6.png',
    description: 'Clean and interactive UI with animations using HTML, CSS, JS, and basic React components.',
  },
  {
    title: 'Backend Development',
    icon: '/icon6.png',
    description: 'Core PHP & MySQL based backend systems – from forms to admin panels with secure login.',
  },
  {
    title: 'Website Maintenance & Support',
    icon: '/icon6.png',
    description: 'Bug fixing, speed optimization, updates, and regular support to keep your site running smoothly.',
  },
];


const Services = () => {
  return (
    <section className="services-section">
      <h2 className="section-title"><span>SERVICE</span></h2>
      <div className="services-grid">
        {serviceData.map((item, index) => (
          <div className="service-card" key={index}>
            <div className="icon-wrapper">
              <img src={item.icon} alt={item.title} />
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p> {/* ✅ FIXED HERE */}
          </div>
        ))}
      </div>
    </section>
  );
};


export default Services;
