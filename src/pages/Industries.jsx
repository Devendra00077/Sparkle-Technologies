
// File: FRONTEND/src/pages/Industries.jsx
// Last Updated: 08 December 2026

import { Link } from "react-router-dom";
import {
  ShoppingCart,
  HeartPulse,
  GraduationCap,
  Landmark,
  Factory,
  Plane,
  Building2,
  Truck,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import "./Industries.css";

const industries = [
  {
    icon: ShoppingCart,
    title: "Retail & E-commerce",
    description:
      "Digital storefronts and online shopping experiences that help businesses reach more customers and simplify sales.",
    solutions: ["E-commerce Websites", "Payment Integration", "Inventory Systems"],
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    description:
      "Technology solutions that support healthcare providers with better digital experiences and efficient operations.",
    solutions: ["Healthcare Portals", "Appointment Systems", "Patient Management"],
  },
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "Modern learning platforms that make education more accessible, engaging, and manageable.",
    solutions: ["Learning Platforms", "Student Portals", "Online Assessments"],
  },
  {
    icon: Landmark,
    title: "Finance & Banking",
    description:
      "Reliable digital tools designed to simplify financial workflows and improve customer experiences.",
    solutions: ["Financial Dashboards", "Business Automation", "Secure Portals"],
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description:
      "Smart software solutions that help streamline operations, manage resources, and improve productivity.",
    solutions: ["Process Management", "Inventory Software", "Reporting Systems"],
  },
  {
    icon: Plane,
    title: "Travel & Hospitality",
    description:
      "Digital experiences that simplify bookings, customer interactions, and travel-related services.",
    solutions: ["Booking Platforms", "Travel Websites", "Customer Portals"],
  },
  {
    icon: Building2,
    title: "Real Estate",
    description:
      "Digital platforms that make property discovery, lead management, and business operations easier.",
    solutions: ["Property Portals", "Lead Management", "Listing Websites"],
  },
  {
    icon: Truck,
    title: "Logistics & Transportation",
    description:
      "Connected digital systems that support tracking, coordination, and efficient delivery operations.",
    solutions: ["Tracking Systems", "Fleet Management", "Operations Dashboards"],
  },
];

const benefits = [
  "Solutions aligned with your business goals",
  "Scalable technology for future growth",
  "User-friendly digital experiences",
  "Reliable development and ongoing support",
];

function Industries() {
  return (
    <main className="industries-page">
      <section className="industries-hero">
        <div className="industries-container industries-hero-content">
          <span className="industries-eyebrow">INDUSTRIES WE SERVE</span>
          <h1>
            Technology That Moves
            <span> Every Industry Forward.</span>
          </h1>
          <p>
            Every industry has different challenges. We create thoughtful
            digital solutions that help businesses work smarter, serve
            customers better, and grow with confidence.
          </p>
          <Link to="/contact" className="industries-btn">
            Explore a Solution <ArrowRight size={18} />
          </Link>
        </div>
        <div className="industries-hero-orb industries-orb-one" />
        <div className="industries-hero-orb industries-orb-two" />
      </section>

      <section className="industries-list-section">
        <div className="industries-container">
          <div className="industries-section-heading">
            <span className="industries-eyebrow">OUR EXPERTISE</span>
            <h2>Industries We Work With</h2>
            <p>
              We bring technology and business understanding together to
              create solutions for a wide range of industries.
            </p>
          </div>

          <div className="industries-grid">
            {industries.map((industry) => {
              const Icon = industry.icon;

              return (
                <article className="industry-card" key={industry.title}>
                  <div className="industry-icon">
                    <Icon size={28} />
                  </div>
                  <h3>{industry.title}</h3>
                  <p>{industry.description}</p>
                  <div className="industry-solutions">
                    {industry.solutions.map((solution) => (
                      <span key={solution}>
                        <CheckCircle2 size={14} />
                        {solution}
                      </span>
                    ))}
                  </div>
                  <Link to="/contact" className="industry-link">
                    Discuss Your Needs <ArrowRight size={16} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="industries-benefits-section">
        <div className="industries-container industries-benefits-layout">
          <div className="industries-benefits-copy">
            <span className="industries-eyebrow">WHY WORK WITH US</span>
            <h2>Built Around Your Business. Designed for What's Next.</h2>
            <p>
              We don't believe in one-size-fits-all technology. We take time
              to understand your business and build solutions that support
              your specific needs.
            </p>
            <Link to="/about" className="industries-btn">
              Know More About Us <ArrowRight size={18} />
            </Link>
          </div>

          <div className="industries-benefits-list">
            {benefits.map((benefit, index) => (
              <div className="industry-benefit" key={benefit}>
                <span className="industry-benefit-number">
                  0{index + 1}
                </span>
                <span>{benefit}</span>
                <CheckCircle2 size={20} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="industries-cta-section">
        <div className="industries-container industries-cta-content">
          <span className="industries-eyebrow">LET'S WORK TOGETHER</span>
          <h2>Let's Build the Right Digital Solution for Your Industry.</h2>
          <p>
            Tell us about your business challenges and let's explore how
            technology can help you move forward.
          </p>
          <Link to="/contact" className="industries-btn">
            Start a Conversation <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Industries;
