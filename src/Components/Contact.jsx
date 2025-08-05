import React from 'react';
import './Contact.css'; // Add custom CSS or Tailwind class if preferred
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaDribbble, FaBehance, FaTwitter, FaLinkedinIn } from 'react-icons/fa';

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="contact-container">
        <h2 className="contact-title">
          <span className="highlight">CONTACT</span>
        </h2>
        <div className="contact-grid">
          {/* Left: Form */}
          <div className="contact-form-wrapper">
            <h3 className="form-heading">• Just say Hello</h3>
            <form className="contact-form">
              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Your Email" />
              <input type="text" placeholder="Your Subject" />
              <textarea placeholder="Your Message"></textarea>
              <button type="submit">Send Message</button>
            </form>
          </div>

          {/* Right: Info */}
          <div className="contact-info-wrapper">
            <h3 className="info-heading">Contact Info</h3>
            <p className="info-description">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ligula nulla tincidunt id faucibus sed suscipit feugiat.
            </p>

            <div className="info-item">
              <FaEnvelope className="info-icon" />
              <div>
                <p>devis@example.com</p>
                <p>info@support.com</p>
              </div>
            </div>

            <div className="info-item">
              <FaPhoneAlt className="info-icon" />
              <div>
                <p>+1 876-369-9009</p>
                <p>+1 213-519-1786</p>
              </div>
            </div>

            <div className="info-item">
              <FaMapMarkerAlt className="info-icon" />
              <div>
                <p>2661 High Meadow Lane Bear Creek,</p>
                <p>Olancha, KY 93544</p>
              </div>
            </div>

            <p className="info-footer">Visit my social profile and get connected</p>

            <div className="social-icons">
              <a href="#"><FaDribbble /></a>
              <a href="#"><FaBehance /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaLinkedinIn /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
