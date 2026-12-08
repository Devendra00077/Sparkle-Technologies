// File: FRONTEND/src/components/Navbar.jsx
// Last Updated: 08 December 2026

import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Services", to: "/services" },
    { label: "Projects", to: "/projects" },
    { label: "Technologies", to: "/technologies" },
    { label: "Industries", to: "/industries" },
    { label: "Careers", to: "/careers" },
    { label: "FAQ", to: "/faq" },
  ];

  return (
    <header className="site-navbar">
      <div className="navbar-container">

       
{/* WEBSITE LOGO + COMPANY NAME */}
<Link to="/" className="navbar-logo" onClick={closeMenu}>
  <img
    src="/images/ST-logo-2.png"
    alt="Sparkle Technologies Logo"
  />

  <span className="logo-text">
    SPARKLE
    <small>TECHNOLOGIES</small>
  </span>
</Link>


        {/* MOBILE MENU BUTTON */}
        <button
          className="navbar-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* NAVIGATION LINKS */}
        <nav
          className={`navbar-links ${menuOpen ? "active" : ""}`}
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.to === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "nav-link active-link" : "nav-link"
              }
            >
              {link.label}
            </NavLink>
          ))}

          {/* CONTACT BUTTON */}
          <Link
            to="/contact"
            className="navbar-contact-link"
            onClick={closeMenu}
          >
            Let's Talk <ArrowUpRight size={16} />
          </Link>
        </nav>

      </div>
    </header>
  );
};

export default Navbar;
