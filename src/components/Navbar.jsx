
/* FILE: src/components/Navbar.jsx */

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import "./Navbar.css";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Projects", href: "/projects" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <nav className="navbar container">

        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-icon">
            <Sparkles size={25} />
          </span>

          <span className="logo-text">
            SPARKLE
            <small>TECHNOLOGIES</small>
          </span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        {/* Navigation Links */}
        <div className={`navbar-menu ${menuOpen ? "active" : ""}`}>
          {navigation.map((item) => (
            <div className="nav-item" key={item.label}>
              <Link
                to={item.href}
                className="nav-link"
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            </div>
          ))}

          {/* CTA Button */}
          <Link
            to="/contact"
            className="navbar-cta"
            onClick={closeMenu}
          >
            Let's Talk <ArrowUpRight size={17} />
          </Link>
        </div>
      </nav>
    </header>
  );
}
