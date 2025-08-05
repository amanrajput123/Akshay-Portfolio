import React, { useEffect } from 'react';

const About = () => {
  useEffect(() => {
    document.title = 'About Us';
  }, []);

  return (
    <section className="about-section">
      <div className="container">
        <h2>About Me</h2>
        <p>
          Hello! I’m Akshay Rajput, a passionate Web Developer with experience in building responsive websites using custom code, WordPress, Shopify, and React.
        </p>
        <p>
          I have 1.6 years of professional experience and specialize in frontend & backend integration.
        </p>
      </div>
    </section>
  );
};

export default About;
