
/* FILE: src/pages/Services.jsx */

import {
  Code2,
  Smartphone,
  Palette,
  Cloud,
  ShieldCheck,
  BrainCircuit,
  Database,
  Search,
  ArrowUpRight,
} from "lucide-react";

import SectionTitle from "../components/SectionTitle";
import Button from "../components/Button";

import "./Services.css";

const services = [
  {
    id: "web-development",
    icon: Code2,
    title: "Web Development",
    description: "Responsive, fast and scalable websites designed to support your business goals.",
    features: ["Business Websites", "Web Applications", "E-commerce Websites"],
  },
  {
    id: "mobile-app-development",
    icon: Smartphone,
    title: "Mobile App Development",
    description: "User-friendly mobile applications that deliver smooth experiences across devices.",
    features: ["Android Applications", "iOS Applications", "Cross-platform Apps"],
  },
  {
    id: "ui-ux-design",
    icon: Palette,
    title: "UI/UX Design",
    description: "Modern and intuitive interfaces focused on usability and customer experience.",
    features: ["UI Design", "UX Research", "Prototyping"],
  },
  {
    id: "cloud-solutions",
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Flexible cloud infrastructure and solutions for growing digital businesses.",
    features: ["Cloud Integration", "Deployment", "Cloud Management"],
  },
  {
    id: "cybersecurity",
    icon: ShieldCheck,
    title: "Cybersecurity",
    description: "Security-focused practices to help protect applications and business data.",
    features: ["Security Assessment", "Data Protection", "Application Security"],
  },
  {
    id: "ai-solutions",
    icon: BrainCircuit,
    title: "AI Solutions",
    description: "Smart AI-powered solutions that help automate processes and improve efficiency.",
    features: ["AI Integration", "Automation", "Intelligent Applications"],
  },
  {
    id: "database-solutions",
    icon: Database,
    title: "Database Solutions",
    description: "Structured and reliable database solutions for managing business information.",
    features: ["Database Design", "Data Management", "Database Optimization"],
  },
  {
    id: "digital-consulting",
    icon: Search,
    title: "Digital Consulting",
    description: "Technology guidance to help businesses plan and improve their digital strategy.",
    features: ["Technology Consulting", "Digital Strategy", "Technical Planning"],
  },
];

export default function Services() {
  return (
    <main className="services-page">
      <section className="services-hero">
        <div className="container">
          <span>OUR SERVICES</span>
          <h1>Technology Solutions For Your Business Growth</h1>
          <p>
            From innovative web applications to intelligent digital
            solutions, we help transform your ideas into reality.
          </p>
          <Button href="/contact">Discuss Your Project</Button>
        </div>
      </section>

      <section className="all-services section-padding">
        <div className="container">
          <SectionTitle
            eyebrow="WHAT WE OFFER"
            title="Our Expertise"
            description="Explore our technology services designed to solve real business challenges."
          />

          <div className="all-services-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  className="service-detail-card"
                  id={service.id}
                  key={service.id}
                >
                  <div className="service-detail-icon">
                    <Icon size={28} />
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <ul>
                    {service.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>

                  <a href="/contact">
                    Discuss Service <ArrowUpRight size={17} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="services-process section-padding">
        <div className="container">
          <SectionTitle
            eyebrow="OUR APPROACH"
            title="How We Work"
            description="A clear process helps us turn your requirements into reliable digital solutions."
          />

          <div className="service-steps">
            <div><span>01</span><h3>Understand</h3><p>We learn about your goals and requirements.</p></div>
            <div><span>02</span><h3>Plan</h3><p>We define the right strategy and technology.</p></div>
            <div><span>03</span><h3>Develop</h3><p>We design and build your digital solution.</p></div>
            <div><span>04</span><h3>Deliver</h3><p>We test and prepare the final product.</p></div>
          </div>
        </div>
      </section>

      <section className="services-cta">
        <div className="container">
          <h2>Looking For The Right Technology Partner?</h2>
          <p>Let's discuss your requirements and find the right solution.</p>
          <Button href="/contact">Get In Touch</Button>
        </div>
      </section>
    </main>
  );
}
