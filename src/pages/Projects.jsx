// File: FRONTEND/src/pages/Projects.jsx
// Last Updated: 09 December 2026

import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Globe,
  Smartphone,
  LayoutDashboard,
  ShoppingBag,
  BrainCircuit,
  Palette,
  ExternalLink,
} from "lucide-react";
import "./Projects.css";

const projects = [
  {
    number: "01",
    category: "Web Development",
    title: "Modern Business Website",
    description:
      "A professional website concept focused on brand identity, clear navigation, and a responsive user experience.",
    image: "/images/project-1.jpg",
    icon: Globe,
    tags: ["React", "Responsive UI", "Web Design"],
  },
  {
    number: "02",
    category: "Mobile Application",
    title: "Smart Mobile Experience",
    description:
      "A mobile application concept designed around intuitive navigation, useful features, and a clean interface.",
    image: "/images/project-2.jpg",
    icon: Smartphone,
    tags: ["Mobile UI", "App Design", "User Experience"],
  },
  {
    number: "03",
    category: "Custom Software",
    title: "Business Management Dashboard",
    description:
      "A dashboard concept that brings important business information, workflows, and insights into one place.",
    image: "/images/project-3.jpg",
    icon: LayoutDashboard,
    tags: ["Dashboard", "Data UI", "Automation"],
  },
  {
    number: "04",
    category: "E-commerce",
    title: "Online Shopping Experience",
    description:
      "An e-commerce concept with a product-focused layout, smooth browsing, and a simple shopping journey.",
    image: "/images/project-4.jpg",
    icon: ShoppingBag,
    tags: ["E-commerce", "Product UI", "Web Development"],
  },
  {
    number: "05",
    category: "Artificial Intelligence",
    title: "AI-Powered Digital Assistant",
    description:
      "An AI solution concept exploring smarter interactions and practical automation for digital workflows.",
    image: "/images/project-5.jpg",
    icon: BrainCircuit,
    tags: ["AI Concept", "Automation", "Integration"],
  },
  {
    number: "06",
    category: "UI/UX Design",
    title: "Creative Digital Interface",
    description:
      "A user interface concept that combines thoughtful visual design with accessible and consistent interactions.",
    image: "/images/project-6.jpg",
    icon: Palette,
    tags: ["UI Design", "UX Research", "Prototyping"],
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description: "Understand your goals, audience, and requirements.",
  },
  {
    number: "02",
    title: "Plan & Design",
    description: "Shape the right solution and user experience.",
  },
  {
    number: "03",
    title: "Build & Test",
    description: "Develop and refine the solution with care.",
  },
  {
    number: "04",
    title: "Launch & Improve",
    description: "Prepare for launch and support future improvements.",
  },
];

function Projects() {
  useEffect(() => {
    const page = document.querySelector(".projects-page");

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

    revealElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const renderProjectCards = (isDuplicate = false) =>
    projects.map((project) => {
      const Icon = project.icon;

      return (
        <article className="project-card" key={`${isDuplicate ? "duplicate-" : ""}${project.number}`}>
          <div className="project-card-image">
            <img src={project.image} alt={project.title} />

            <span className="project-number">{project.number}</span>

            <span className="project-category">
              <Icon size={15} />
              {project.category}
            </span>
          </div>

          <div className="project-card-content">
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <Link
              to="/contact"
              className="project-card-link"
              aria-label={`Enquire about ${project.title}`}
              tabIndex={isDuplicate ? -1 : undefined}
            >
              Discuss a Similar Project
              <ArrowRight size={17} />
            </Link>
          </div>
        </article>
      );
    });

  const renderProcessSteps = (isDuplicate = false) =>
    processSteps.map((step) => (
      <div
        className="projects-step"
        key={`${isDuplicate ? "duplicate-" : ""}${step.number}`}
      >
        <span>{step.number}</span>

        <div>
          <h3>{step.title}</h3>
          <p>{step.description}</p>
        </div>
      </div>
    ));

  return (
    <main className="projects-page">
      {/* Hero */}
      <section className="projects-hero">
        <div className="projects-container projects-hero-content">
          <span className="projects-eyebrow">OUR WORK & IDEAS</span>

          <h1>
            Ideas Into
            <span> Digital Experiences.</span>
          </h1>

          <p>
            Explore illustrative project concepts that reflect our approach to
            design, development, and modern technology.
          </p>

          <Link to="/contact" className="projects-btn projects-btn-primary">
            Discuss Your Idea <ArrowRight size={18} />
          </Link>
        </div>

        <div className="projects-hero-shape" />
      </section>

      {/* Project portfolio */}
      <section className="projects-section">
        <div className="projects-container">
          <div
            className="projects-section-heading"
            data-reveal="from-bottom"
          >
            <span className="projects-eyebrow">SELECTED CONCEPTS</span>

            <h2>
              Exploring What's
              <span> Possible.</span>
            </h2>

            <p>
              A collection of illustrative digital concepts across different
              technologies and industries. These examples demonstrate the
              types of experiences we can help create.
            </p>
          </div>

          <div className="projects-marquee" aria-label="Project portfolio">
            <div className="projects-grid projects-marquee-track">
              <div className="projects-marquee-group">
                {renderProjectCards()}
              </div>

              <div
                className="projects-marquee-group"
                aria-hidden="true"
              >
                {renderProjectCards(true)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="projects-process">
        <div className="projects-container">
          <div className="projects-process-grid">
            <div
              className="projects-process-content"
              data-reveal="from-left"
            >
              <span className="projects-eyebrow">
                FROM IDEA TO EXECUTION
              </span>

              <h2>
                Every Great Project
                <span> Starts With a Conversation.</span>
              </h2>

              <p>
                We believe the best digital solutions begin with understanding
                your goals. Our approach focuses on planning, thoughtful design,
                development, and continuous improvement.
              </p>

              <Link to="/services" className="projects-text-link">
                Explore Our Services <ArrowRight size={17} />
              </Link>
            </div>

            <div className="projects-process-marquee">
              <div
                className="projects-process-track"
                aria-label="Our project process"
              >
                <div className="projects-process-group">
                  {renderProcessSteps()}
                </div>

                <div
                  className="projects-process-group"
                  aria-hidden="true"
                >
                  {renderProcessSteps(true)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="projects-cta">
        <div
          className="projects-container projects-cta-content"
          data-reveal="from-left"
        >
          <span className="projects-eyebrow">
            YOUR IDEA COULD BE NEXT
          </span>

          <h2>
            Have a Project
            <span> in Mind?</span>
          </h2>

          <p>
            Let's talk about your goals and explore how we can turn your idea
            into a useful digital solution.
          </p>

          <Link to="/contact" className="projects-btn projects-btn-light">
            Start a Conversation <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Projects;