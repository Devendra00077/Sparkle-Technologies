
/* FILE: FRONTEND/src/components/Footer.jsx */

import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="/" className="footer-logo">
              <span className="footer-logo-mark">S</span>
              <span>
                SPARKLE
                <small>TECHNOLOGIES</small>
              </span>
            </a>

            <p>
              Turning ideas into digital reality through
              innovative technology and creative solutions.
            </p>

            <a href="#contact" className="footer-cta">
              Let's work together <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="/">Home</a>
            <a href="/about">About Us</a>
            <a href="/services">Services</a>
            <a href="/projects">Projects</a>
            <a href="/careers">Careers</a>
          </div>

          <div className="footer-links">
            <h3>Our Services</h3>
            <a href="/services">Web Development</a>
            <a href="/services">App Development</a>
            <a href="/services">Software Solutions</a>
            <a href="/services">UI/UX Design</a>
            <a href="/services">Cloud Solutions</a>
          </div>

          <div className="footer-contact">
            <h3>Get In Touch</h3>

            <a href="#contact">
              <Mail size={17} />
              <span>Contact Us</span>
            </a>

            <a href="#contact">
              <Phone size={17} />
              <span>Let's Connect</span>
            </a>

            <a href="#contact">
              <MapPin size={17} />
              <span>Visit Our Office</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} Sparkle Technologies. All rights reserved.
          </p>

          <div className="footer-legal-links">
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
