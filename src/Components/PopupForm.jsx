// PopupForm.jsx
import React from 'react';
import './PopupForm.css';

const PopupForm = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-form">
        <button className="close-btn" onClick={onClose}>×</button>
        <h2>Let’s Talk</h2>
        <form>
          <div className="row">
            <input type="text" placeholder="Your Name" required />
            <input type="tel" placeholder="Phone Number" required />
          </div>
          <div className="row">
            <input type="email" placeholder="Email" required />
            <select required>
              <option value="">Select a Service</option>
              <option>WordPress Website</option>
              <option>Shopify Website</option>
              <option>Static Website</option>
              <option>Dynamic Website</option>
            </select>
          </div>
          <textarea placeholder="Your Message" rows="4" required></textarea>
          <button type="submit" className="submit-btn">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default PopupForm;
