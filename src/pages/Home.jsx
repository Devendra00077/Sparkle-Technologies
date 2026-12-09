// File: FRONTEND/src/pages/Home.jsx
// Last Updated: 09 December 2026

import { useEffect } from "react";

import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Smartphone,
  Palette,
  Cloud,
  BrainCircuit,
  Database,
  ShieldCheck,
  CheckCircle2,
  Globe,
  Layers,
  Rocket,
  Monitor,
  Sparkles,
} from "lucide-react";

import Button from "../components/Button";
import SectionTitle from "../components/SectionTitle";

import "./Home.css";

/* =================================
   ADD YOUR IMAGE URLS HERE
================================= */


const HOME_IMAGES = {
  hero: "/images/hero.png",
  about: "/images/about.jpg",
  web: "/images/web-development.jpg",
  app: "/images/app-development.jpg",
  software: "/images/software-development.jpg",
  design: "/images/ui-ux-design.jpg",
  cloud: "/images/cloud-solutions.jpg",
  ai: "/images/ai-solutions.jpg",
  project1: "/images/project-1.jpg",
  project2: "/images/project-2.jpg",
  project3: "/images/project-3.jpg",
  contact: "/images/contact-bg.jpg",
};


/* =================================
   SERVICES DATA
================================= */

const services = [
  {
    icon: Monitor,
    title: "Web Development",
    description:
      "Responsive, high-performance websites designed to strengthen your online presence and support business growth.",
    image: HOME_IMAGES.web,
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Intuitive mobile applications that deliver smooth experiences across modern devices.",
    image: HOME_IMAGES.app,
  },
  {
    icon: Code2,
    title: "Custom Software",
    description:
      "Purpose-built software solutions tailored to your business processes and requirements.",
    image: HOME_IMAGES.software,
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Thoughtful digital interfaces that combine usability, clarity and visual appeal.",
    image: HOME_IMAGES.design,
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description:
      "Modern cloud infrastructure and deployment solutions built for reliability and scale.",
    image: HOME_IMAGES.cloud,
  },
  {
    icon: BrainCircuit,
    title: "AI & Automation",
    description:
      "Intelligent tools and automated workflows that help simplify everyday operations.",
    image: HOME_IMAGES.ai,
  },
];

/* =================================
   TECHNOLOGIES
================================= */

const technologies = [
  "React.js",
  "JavaScript",
  "Node.js",
  "Python",
  "MongoDB",
  "Express.js",
  "HTML5",
  "CSS3",
  "AWS",
  "Firebase",
  "Git",
  "Figma",
];

/* =================================
   PROJECT SHOWCASE
================================= */

const projects = [
  {
    number: "01",
    // category: "Web Development",
    title: "Digital Web Experiences",
    description:
      "Modern web experiences focused on usability, performance and responsive design.",
    image: HOME_IMAGES.project1,
  },
  {
    number: "02",
    // category: "Custom Software",
    title: "Business Software Solutions",
    description:
      "Purpose-built digital tools designed to simplify business workflows.",
    image: HOME_IMAGES.project2,
  },
  {
    number: "03",
    // category: "App Development",
    title: "Mobile-First Applications",
    description:
      "Intuitive mobile experiences designed around user needs.",
    image: HOME_IMAGES.project3,
  },
];

/* =================================
   WHY CHOOSE US
================================= */

const reasons = [
  {
    icon: Layers,
    title: "Tailored Solutions",
    description:
      "Every solution is planned around your business goals and actual requirements.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Focused",
    description:
      "We value clean development practices, reliable performance and attention to detail.",
  },
  {
    icon: Rocket,
    title: "Modern Technology",
    description:
      "We use modern tools and technologies to build scalable digital products.",
  },
  {
    icon: BrainCircuit,
    title: "Creative Thinking",
    description:
      "We combine thoughtful design with technology to solve real challenges.",
  },
];

/* =================================
   IMAGE COMPONENT
================================= */

function ImageBox({ src, alt, className = "" }) {
  return (
    <div className={`home-image-box ${className}`}>
      {src ? (
        <img src={src} alt={alt} loading="lazy" />
      ) : (
        <div className="image-placeholder">
          <Sparkles size={30} />
        </div>
      )}
    </div>
  );
}

/* =================================
   HOME PAGE
================================= */

export default function Home() {
  useEffect(() => {
    const homePage = document.querySelector(".home-page");
    if (!homePage) return undefined;

    const revealElements = homePage.querySelectorAll("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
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
        threshold: 0.16,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="home-page">

      {/* HERO SECTION */}

      <section
        className="home-hero"
        id="home"
        style={
          HOME_IMAGES.hero
            ? {
                backgroundImage: `
                  linear-gradient(
                    90deg,
                    rgba(23,16,13,0.94) 0%,
                    rgba(23,16,13,0.78) 48%,
                    rgba(1, 0, 0, 0.23) 100%
                  ),
                  url("${HOME_IMAGES.hero}")
                `,
              }
            : {}
        }
      >
        <div className="container hero-container">

          <div className="hero-content">

            <span className="hero-eyebrow">
              <span className="hero-eyebrow-dot"></span>
              INNOVATE. CREATE. TRANSFORM.
            </span>

            <h1>
              Turning Ideas Into
              <span> Digital Reality.</span>
            </h1>

            <p>
              We transform ambitious ideas into meaningful digital
              experiences through innovative technology, thoughtful
              design and powerful software solutions.
            </p>

            <div className="hero-buttons">
              <Button href="/contact">
                Start Your Project
              </Button>

              <Button href="/services" variant="outline">
                Explore Services
              </Button>
            </div>

    
          </div>

        

        </div>

        <div className="hero-scroll">
          SCROLL TO EXPLORE
          <span></span>
        </div>

      </section>


      {/* INTRODUCTION STRIP */}

      <section className="home-intro-strip">
        <div className="container intro-strip-content">
          <p>YOUR IDEAS. OUR TECHNOLOGY. A BETTER DIGITAL FUTURE.</p>

          <div className="intro-strip-line"></div>

          <span>SPARKLE TECHNOLOGIES</span>
        </div>
      </section>


      {/* ABOUT SECTION */}

      <section className="home-about section-padding" id="about">

        <div className="container about-grid">

          <div className="about-image-wrapper" data-reveal="from-right">

            <ImageBox
              src={HOME_IMAGES.about}
              alt="Sparkle Technologies digital innovation"
              className="about-main-image"
            />

            <div className="about-image-caption">
              <Sparkles size={22} />
              <div>
                <strong>Ideas Into Reality</strong>
                <span>Technology with purpose</span>
              </div>
            </div>

          </div>

          <div className="about-content" data-reveal="from-left">

            <span className="section-eyebrow">
              ABOUT SPARKLE TECHNOLOGIES
            </span>

            <h2 className="section-heading">
              We Build Technology That
              <span> Moves Business Forward.</span>
            </h2>

            <p className="section-description">
              At Sparkle Technologies, we believe great technology
              starts with understanding real challenges. We bring
              together creativity, technical expertise and thoughtful
              execution to build digital solutions that help businesses
              evolve and grow.
            </p>

            <div className="about-points">

              <div>
                <CheckCircle2 />
                <span>Business-focused development</span>
              </div>

              <div>
                <CheckCircle2 />
                <span>Modern and scalable solutions</span>
              </div>

              <div>
                <CheckCircle2 />
                <span>User-centered experiences</span>
              </div>

            </div>

            <Button href="/about">
              Discover Our Story
            </Button>

          </div>

        </div>

      </section>


      {/* SERVICES SECTION */}

      <section className="home-services section-padding" id="services">

        <div className="container">

          <div className="home-section-header">

            <div>
              <span className="section-eyebrow">
                WHAT WE DO
              </span>

              <h2 className="section-heading">
                Technology Solutions
                <span> For Your Next Big Idea.</span>
              </h2>
            </div>

            <p className="section-description">
              From initial concept to final implementation, we help
              transform business requirements into practical digital
              solutions.
            </p>

          </div>

          <div className="services-marquee" aria-label="Our services">
            <div className="services-grid marquee-track">
              {[false, true].map((isDuplicate) => (
                <div
                  className="marquee-group"
                  key={isDuplicate ? "services-duplicate" : "services-original"}
                  aria-hidden={isDuplicate ? "true" : undefined}
                  inert={isDuplicate ? true : undefined}
                >
                  {services.map((service, index) => {
                    const Icon = service.icon;

                    return (
                      <article className="home-service-card" key={`${service.title}-${index}`}>
                        <div className="service-image-wrapper">
                          <ImageBox
                            src={service.image}
                            alt={service.title}
                            className="service-image"
                          />

                          <span className="service-number">
                            0{index + 1}
                          </span>
                        </div>

                        <div className="service-card-content">
                          <div className="service-card-icon">
                            <Icon size={23} />
                          </div>

                          <h3>{service.title}</h3>

                          <p>{service.description}</p>

                          <a href="/services" className="home-text-link">
                            Explore Service
                            <ArrowUpRight size={18} />
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="services-bottom-link">
            <Button href="/services">
              View All Services
            </Button>
          </div>

        </div>

      </section>


      {/* TECHNOLOGIES SECTION */}

      <section
        className="home-technologies section-padding"
        id="technologies"
      >

        <div className="container technology-grid">

          <div className="technology-content" data-reveal="from-left">

            <span className="section-eyebrow">
              OUR TECHNOLOGY STACK
            </span>

            <h2 className="section-heading">
              Built With The
              <span> Right Technology.</span>
            </h2>

            <p className="section-description">
              We work with modern development tools and technologies
              to create reliable, maintainable and scalable digital
              experiences.
            </p>

            <Button href="/technologies">
              Explore Technologies
            </Button>

          </div>

          <div className="technology-list" data-reveal="from-right">

            {technologies.map((technology, index) => (
              <div className="technology-item" key={technology}>
                <span className="technology-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span>{technology}</span>

                <ArrowUpRight size={17} />
              </div>
            ))}

          </div>

        </div>

      </section>


      {/* PROJECTS SECTION */}

      <section className="home-projects section-padding" id="projects">

        <div className="container">

          <div className="home-section-header">

            <div>
              <span className="section-eyebrow">
                OUR CAPABILITIES
              </span>

              <h2 className="section-heading">
                Ideas Taking Shape
                <span> Through Technology.</span>
              </h2>
            </div>

            <p className="section-description">
              Explore the types of digital experiences and solutions
              we can create to support your business.
            </p>

          </div>

          <div className="projects-marquee" aria-label="Project examples">
            <div className="projects-grid marquee-track">
              {[false, true].map((isDuplicate) => (
                <div
                  className="marquee-group"
                  key={isDuplicate ? "projects-duplicate" : "projects-original"}
                  aria-hidden={isDuplicate ? "true" : undefined}
                  inert={isDuplicate ? true : undefined}
                >
                  {projects.map((project) => (
                    <article className="home-project-card" key={project.number}>
                      <div className="project-image-wrapper">
                        <ImageBox
                          src={project.image}
                          alt={project.title}
                          className="project-image"
                        />

                        <span className="project-number">
                          {project.number}
                        </span>
                      </div>

                      <div className="project-content">
                        <span className="project-category">
                          {project.category}
                        </span>

                        <h3>{project.title}</h3>

                        <p>{project.description}</p>

                        <a href="/projects" className="home-text-link">
                          Explore Projects
                          <ArrowUpRight size={18} />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="projects-bottom-link">
            <Button href="/projects">
              View All Projects
            </Button>
          </div>

        </div>

      </section>


      {/* WHY CHOOSE US */}

      <section className="home-why section-padding" id="why-us">

        <div className="container">

          <div className="why-heading">

            <span className="section-eyebrow">
              WHY SPARKLE TECHNOLOGIES
            </span>

            <h2 className="section-heading">
              More Than Technology.
              <span> A Partner In Your Growth.</span>
            </h2>

            <p className="section-description">
              We focus on understanding your vision and turning it
              into thoughtful, practical and dependable digital
              solutions.
            </p>

          </div>

          <div className="why-marquee" aria-label="Why choose Sparkle Technologies">
            <div className="why-grid marquee-track">
              {[false, true].map((isDuplicate) => (
                <div
                  className="marquee-group"
                  key={isDuplicate ? "reasons-duplicate" : "reasons-original"}
                  aria-hidden={isDuplicate ? "true" : undefined}
                  inert={isDuplicate ? true : undefined}
                >
                  {reasons.map((reason, index) => {
                    const Icon = reason.icon;

                    return (
                      <article className="why-card" key={reason.title}>
                        <span className="why-number">
                          0{index + 1}
                        </span>

                        <div className="why-icon">
                          <Icon size={27} />
                        </div>

                        <h3>{reason.title}</h3>

                        <p>{reason.description}</p>
                      </article>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

        </div>

      </section>


      {/* CONTACT CTA */}

      <section
        className="home-contact-cta"
        id="contact"
        data-reveal="from-right"
        style={
          HOME_IMAGES.contact
            ? {
                backgroundImage: `
                  linear-gradient(
                    rgba(23,16,13,0.88),
                    rgba(23,16,13,0.88)
                  ),
                  url("${HOME_IMAGES.contact}")
                `,
              }
            : {}
        }
      >

        <div className="container contact-cta-content" data-reveal="from-left">

          <span className="section-eyebrow">
            HAVE AN IDEA? LET'S MAKE IT HAPPEN.
          </span>

          <h2>
            Ready To Turn Your
            <span> Vision Into Reality?</span>
          </h2>

          <p>
            Let's discuss your goals and build a digital solution
            that moves your business forward.
          </p>

          <Button href="/contact">
            Let's Start A Conversation
          </Button>

        </div>

      </section>

    </main>
  );
}
