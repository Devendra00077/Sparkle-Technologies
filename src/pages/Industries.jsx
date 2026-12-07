
{/* FILE: src/pages/Industries.jsx */}

import {
  ShoppingCart,
  HeartPulse,
  GraduationCap,
  Landmark,
  Truck,
  Factory,
  Plane,
  Building2,
  ArrowUpRight,
} from "lucide-react";

import SectionTitle from "../components/SectionTitle";
import Button from "../components/Button";
import "./Industries.css";

const industries = [
  {
    icon: ShoppingCart,
    title: "E-Commerce & Retail",
    description:
      "Digital shopping platforms, inventory systems and customer experiences.",
    solutions: ["Online Stores", "Payment Integration", "Inventory Management"],
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    description:
      "Digital solutions that help healthcare providers improve their services.",
    solutions: ["Healthcare Websites", "Appointment Systems", "Patient Portals"],
  },
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "Technology solutions for modern learning and educational institutions.",
    solutions: ["Learning Platforms", "Student Portals", "Management Systems"],
  },
  {
    icon: Landmark,
    title: "Finance & Banking",
    description:
      "Secure and efficient digital experiences for financial services.",
    solutions: ["Finance Dashboards", "Business Portals", "Data Management"],
  },
  {
    icon: Truck,
    title: "Logistics",
    description:
      "Digital tools for managing deliveries, operations and transportation.",
    solutions: ["Tracking Systems", "Fleet Management", "Logistics Platforms"],
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description:
      "Technology solutions to support industrial processes and operations.",
    solutions: ["ERP Solutions", "Inventory Systems", "Business Dashboards"],
  },
  {
    icon: Plane,
    title: "Travel & Hospitality",
    description:
      "Digital platforms for bookings, customer service and travel experiences.",
    solutions: ["Booking Platforms", "Travel Websites", "Customer Portals"],
  },
  {
    icon: Building2,
    title: "Real Estate",
    description:
      "Modern digital platforms for property discovery and management.",
    solutions: ["Property Portals", "Listing Platforms", "CRM Systems"],
  },
];

export default function Industries() {
  return (
    <main className="industries-page">
      <section className="industries-hero">
        <div className="container">
          <span className="section-eyebrow">INDUSTRIES WE SERVE</span>

          <h1>
            Digital Solutions for <span>Every Industry.</span>
          </h1>

          <p>
            We help businesses across different industries use technology
            to improve operations, customer experiences and growth.
          </p>

          <Button href="/contact">Discuss Your Industry Needs</Button>
        </div>
      </section>

      <section className="industries-section section-padding">
        <div className="container">
          <SectionTitle
            eyebrow="OUR INDUSTRY FOCUS"
            title="Industries We Work With"
            description="Explore how our technology services can support different business sectors."
          />

          <div className="industries-grid">
            {industries.map((industry) => {
              const Icon = industry.icon;

              return (
                <article className="industry-card" key={industry.title}>
                  <div className="industry-icon">
                    <Icon size={26} />
                  </div>

                  <h3>{industry.title}</h3>
                  <p>{industry.description}</p>

                  <div className="industry-solutions">
                    <h4>Possible Solutions</h4>

                    {industry.solutions.map((solution) => (
                      <span key={solution}>
                        <ArrowUpRight size={14} />
                        {solution}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="industries-cta">
        <div className="container">
          <h2>Your Industry. Our Technology.</h2>
          <p>
            Tell us about your business challenges and let's explore
            the right digital solution.
          </p>

          <Button href="/contact" variant="outline">
            Start a Conversation
          </Button>
        </div>
      </section>
    </main>
  );
}
