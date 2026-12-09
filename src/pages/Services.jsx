
/* File: FRONTEND/src/pages/Services.jsx */
/* Last Updated: 09 December 2026 */

import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Code2,
  Smartphone,
  Database,
  Palette,
  Cloud,
  BrainCircuit,
  CheckCircle2,
  Layers3,
  ShieldCheck,
  Zap,
} from "lucide-react";
import "./Services.css";

const services = [
  {
    icon: Code2,
    number: "01",
    title: "Web Development",
    description:
      "Modern, responsive, and high-performing websites designed to strengthen your digital presence and support business growth.",
    features: [
      "Business websites",
      "Custom web applications",
      "E-commerce development",
      "Responsive design",
    ],
    image: "/images/web-development.jpg",
  },
  {
    icon: Smartphone,
    number: "02",
    title: "App Development",
    description:
      "Intuitive mobile experiences built to connect your business with customers across devices and platforms.",
    features: [
      "Mobile application development",
      "User-friendly interfaces",
      "Cross-platform solutions",
      "App maintenance",
    ],
    image: "/images/app-development.jpg",
  },
  {
    icon: Database,
    number: "03",
    title: "Custom Software",
    description:
      "Purpose-built software solutions that simplify workflows, improve efficiency, and address your unique business needs.",
    features: [
      "Business management systems",
      "Workflow automation",
      "Custom dashboards",
      "Software integration",
    ],
    image: "/images/software-development.jpg",
  },
  {
    icon: Palette,
    number: "04",
    title: "UI/UX Design",
    description:
      "Thoughtful digital interfaces that balance visual appeal, accessibility, and seamless user experiences.",
    features: [
      "Website design",
      "App interface design",
      "Wireframing and prototyping",
      "User experience research",
    ],
    image: "/images/ui-ux-design.jpg",
  },
  {
    icon: Cloud,
    number: "05",
    title: "Cloud Solutions",
    description:
      "Flexible cloud solutions that help businesses improve accessibility, scalability, and operational reliability.",
    features: [
      "Cloud deployment",
      "Cloud migration planning",
      "Infrastructure management",
      "Performance optimization",
    ],
    image: "/images/cloud-solutions.jpg",
  },
  {
    icon: BrainCircuit,
    number: "06",
    title: "AI Solutions",
    description:
      "Practical AI-powered experiences that help automate repetitive tasks and make digital processes smarter.",
    features: [
      "AI-powered applications",
      "Intelligent automation",
      "Chatbot integration",
      "Data-driven solutions",
    ],
    image: "/images/ai-solutions.jpg",
  },
];

const benefits = [
  {
    icon: Layers3,
    title: "Tailored Solutions",
    description:
      "Every project is shaped around your goals, requirements, and business priorities.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Focus",
    description:
      "We prioritize reliable implementation, thoughtful testing, and maintainable solutions.",
  },
  {
    icon: Zap,
    title: "Modern Technology",
    description:
      "We use suitable modern tools and technologies to build efficient digital products.",
  },
];

function Services() {
  useEffect(() => {
    const page = document.querySelector(".services-page");

    if (!page) return undefined;

    const revealElements = page.querySelectorAll("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => {
        element.classList.add("is-visible");
      });

      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="services-page">
      {/* Hero */}
      <section className="services-hero">
        <div
          className="services-container services-hero-content"
          data-reveal="from-left"
        >
          <span className="services-eyebrow">WHAT WE DO</span>

          <h1>
            Technology Services
            <span> Designed for What's Next.</span>
          </h1>

          <p>
            From innovative websites to intelligent software, we create digital
            solutions that help your business move forward.
          </p>

          <Link
            to="/contact"
            className="services-btn services-btn-primary"
          >
            Discuss Your Project <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="services-section">
        <div className="services-container">
          <div className="services-section-heading" data-reveal="from-left">
            <span className="services-eyebrow">OUR EXPERTISE</span>

            <h2>
              Digital Solutions for
              <span> Real Business Needs.</span>
            </h2>

            <p>
              Explore our range of technology services, designed to help
              transform ideas into practical digital experiences.
            </p>
          </div>

          <div className="services-marquee">
            <div className="services-grid marquee-track">
              {[false, true].map((isDuplicate) => (
                <div
                  className="services-marquee-group"
                  key={isDuplicate ? "services-copy" : "services-original"}
                  aria-hidden={isDuplicate ? "true" : undefined}
                  inert={isDuplicate ? true : undefined}
                >
                  {services.map((service) => {
                    const Icon = service.icon;

                    return (
                      <article
                        className="service-card"
                        key={service.number}
                      >
                        <div className="service-card-image">
                          <img
                            src={service.image}
                            alt={service.title}
                            loading="lazy"
                          />

                          <span className="service-card-number">
                            {service.number}
                          </span>
                        </div>

                        <div className="service-card-content">
                          <div className="service-card-icon">
                            <Icon size={25} />
                          </div>

                          <h3>{service.title}</h3>

                          <p>{service.description}</p>

                          <ul>
                            {service.features.map((feature) => (
                              <li key={feature}>
                                <CheckCircle2 size={16} />
                                {feature}
                              </li>
                            ))}
                          </ul>

                          <Link
                            to="/contact"
                            className="service-card-link"
                            tabIndex={isDuplicate ? -1 : undefined}
                          >
                            Enquire Now <ArrowRight size={17} />
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="services-benefits">
        <div className="services-container">
          <div className="services-section-heading" data-reveal="from-left">
            <span className="services-eyebrow">WHY WORK WITH US</span>

            <h2>
              More Than Just
              <span> Technology.</span>
            </h2>

            <p>
              We focus on understanding your challenges and building solutions
              that deliver meaningful value.
            </p>
          </div>

          <div className="services-benefits-marquee">
            <div className="services-benefit-grid marquee-track">
              {[false, true].map((isDuplicate) => (
                <div
                  className="services-benefit-group"
                  key={isDuplicate ? "benefits-copy" : "benefits-original"}
                  aria-hidden={isDuplicate ? "true" : undefined}
                  inert={isDuplicate ? true : undefined}
                >
                  {benefits.map((benefit) => {
                    const Icon = benefit.icon;

                    return (
                      <article
                        className="services-benefit-card"
                        key={benefit.title}
                      >
                        <div className="services-benefit-icon">
                          <Icon size={27} />
                        </div>

                        <h3>{benefit.title}</h3>

                        <p>{benefit.description}</p>
                      </article>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <div
          className="services-container services-cta-content"
          data-reveal="from-left"
        >
          <span className="services-eyebrow">
            HAVE A PROJECT IN MIND?
          </span>

          <h2>
            Let's Create Something
            <span> Worth Building.</span>
          </h2>

          <p>
            Share your idea with us and let's find the right technology
            solution for your business.
          </p>

          <Link
            to="/contact"
            className="services-btn services-btn-light"
          >
            Start Your Project <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Services;
