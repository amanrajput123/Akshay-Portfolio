import React from 'react';
import './Contactus.css';

const Contactus = () => {
  return (
    <section className="contact-section">
      <div className="contact-container">
        <h2 className="contact-title">Get in Touch</h2>

        <div className="contact-grid">
          {/* Contact Form */}
          <div className="contact-form">
            <form>
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="Your Name" required />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="Your Email" required />
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input type="tel" placeholder="Your Phone Number" required />
              </div>

              <div className="form-group">
                <label>Services</label>
                <select required>
                  <option value="">Select a Service</option>
                  <option>WordPress Website</option>
                  <option>Shopify Website</option>
                  <option>Static Website</option>
                  <option>Dynamic Website</option>
                </select>
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea rows="5" placeholder="Your Message" required></textarea>
              </div>

              <button type="submit" className="contact-btn">Send Message</button>
            </form>
          </div>

          {/* Google Map */}
          <div className="contact-map">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14013.529656801495!2d77.35853878814174!3d28.58830240273057!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce577e05338ef%3A0xde6a6e5b10ad71fa!2sSector%2052%2C%20Noida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1754380633274!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contactus;
