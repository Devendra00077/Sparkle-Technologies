
// FILE: src/components/Footer.jsx

import { Link } from "react-router-dom";

import {
  Sparkles,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram
} from "react-icons/fa";

import "./Footer.css";

const services = [
  "Web Development",
  "Mobile App Development",
  "UI/UX Design",
  "Cloud Solutions",
];

const quickLinks = [
  { name: "Home", link: "/" },
  { name: "About Us", link: "/about" },
  { name: "Our Projects", link: "/projects" },
  { name: "Contact Us", link: "/contact" },
];

export default function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-main container">

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="footer-logo-icon">
              <Sparkles size={25} />
            </span>

            <span>
              SPARKLE
              <small>TECHNOLOGIES</small>
            </span>
          </Link>

          <p>
            Turning Ideas Into Digital Reality. We build innovative
            digital solutions that help businesses grow.
          </p>

          <div className="footer-socials">
            <a href="https://www.linkedin.com/" aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <FaLinkedin size={18} />
            </a>

            <a href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noreferrer">
              <FaInstagram size={18} />
            </a>

            <a href="https://github.com/" aria-label="GitHub" target="_blank" rel="noreferrer">
              <FaGithub size={18} />
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>

          {quickLinks.map((item) => (
            <Link to={item.link} key={item.name}>
              {item.name}
            </Link>
          ))}
        </div>

        <div className="footer-column">
          <h3>Our Services</h3>

          {services.map((service) => (
            <Link to="/services" key={service}>
              {service}
            </Link>
          ))}
        </div>

        <div className="footer-column footer-contact">
          <h3>Get In Touch</h3>

          <a href="mailto:hello@sparkletechnologies.com">
            <Mail size={17} />
            hello@sparkletechnologies.com
          </a>

          <a href="tel:+910000000000">
            <Phone size={17} />
            +91 00000 00000
          </a>

          <p>
            <MapPin size={17} />
            India
          </p>

          <Link to="/contact" className="footer-contact-link">
            Let's discuss your project
            <ArrowUpRight size={16} />
          </Link>
        </div>

      </div>

      <div className="footer-bottom container">
        <p>
          © {new Date().getFullYear()} Sparkle Technologies.
          All rights reserved.
        </p>

        <div>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
        </div>
      </div>

    </footer>
  );
}
