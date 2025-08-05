import React from "react";
import "./Intro.css";

const Intro = () => {
  return (
    <section className="about section">
      <div className="container">
        <div className="about-wrapper">
          {/* Left Side Image */}
          <div className="about-img">
            <img src="/Akshay Rajput.jpg" alt="Akshay Rajput" />
          </div>

          {/* Right Side Info */}
          <div className="about-content">
            <h4 className="about-subtitle">ABOUT ME</h4>
            <h2>Hi There! I'm Akshay Rajput</h2>
            <h3>Web Developer</h3>
            <p>
              I am a Web Developer with a focus on building custom websites and online stores. I specialize in PHP, WordPress, Shopify, and responsive design.
            </p>

            <div className="about-details">
              <ul>
                <li><span>Birthday :</span> May 07, 1999</li>
                <li><span>Phone :</span> +91 9876543210</li>
                <li><span>Email :</span> akshay@example.com</li>
                <li><span>From :</span> Delhi, India</li>
              </ul>
              <ul>
                <li><span>Language :</span> English, Hindi</li>
                <li><span>Freelance :</span> Available</li>
                <li><span>Experience :</span> 1.6 Years</li>
                <li><span>CV :</span> <a href="/Akshay-CV.pdf" download className="btn">Download CV</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;
