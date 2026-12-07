
import { ArrowRight, Code2, Smartphone, Cloud, Palette, CheckCircle2 } from "lucide-react";

import Button from "../components/Button";
import SectionTitle from "../components/SectionTitle";

import "./Home.css";

const services = [
  {
    icon: Code2,
    title: "Web Development",
    description: "Modern, responsive and scalable websites built for your business.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Powerful mobile applications designed for better user experiences.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Clean and user-friendly designs that make digital products stand out.",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Reliable cloud solutions to support your business growth.",
  },
];

const benefits = [
  "Experienced development approach",
  "Modern technologies and tools",
  "User-focused solutions",
  "Quality-driven development",
];

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="home-hero">
        <div className="container hero-content">
          <div className="hero-text">
            <span className="hero-label">
              <span className="hero-dot"></span>
              YOUR DIGITAL GROWTH PARTNER
            </span>

            <h1>
              Turning Ideas Into
              <span> Digital Reality.</span>
            </h1>

            <p>
              We create innovative digital experiences through
              technology, creativity and smart solutions that
              help businesses move forward.
            </p>

            <div className="hero-actions">
              <Button href="/contact">Start a Project</Button>
              <Button href="/services" variant="outline">
                Explore Services
              </Button>
            </div>

            <div className="hero-trust">
              <CheckCircle2 size={18} />
              <span>Technology • Creativity • Innovation</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-card">
              <div className="visual-top">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="visual-code">
                <span className="code-purple">const</span> innovation = {"{"}
                <br />
                &nbsp;&nbsp;idea: <span className="code-green">"Your Vision"</span>,
                <br />
                &nbsp;&nbsp;technology: <span className="code-blue">"Modern"</span>,
                <br />
                &nbsp;&nbsp;future: <span className="code-green">"Unlimited"</span>
                <br />
                {"}"};
              </div>

              <div className="visual-bottom">
                <div className="visual-icon">
                  <Code2 size={22} />
                </div>
                <div>
                  <strong>Build Something Great</strong>
                  <small>Ideas into innovation</small>
                </div>
              </div>
            </div>

            <div className="hero-floating-card">
              <span className="floating-icon">✦</span>
              <div>
                <strong>Smart Solutions</strong>
                <small>Built for the future</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="home-about section-padding">
        <div className="container about-grid">
          <div className="about-visual">
            <div className="about-main-card">
              <span className="about-symbol">S</span>
              <h3>Innovation Starts With An Idea.</h3>
              <p>Let's turn yours into reality.</p>
            </div>
            <div className="about-small-card">
              <strong>Digital First</strong>
              <span>Future Ready Solutions</span>
            </div>
          </div>

          <div className="about-content">
            <SectionTitle
              eyebrow="ABOUT SPARKLE"
              title="We Build Technology That Moves Businesses Forward"
              description="Sparkle Technologies focuses on building digital solutions that solve real business challenges and create meaningful experiences."
              align="left"
            />

            <ul className="benefit-list">
              {benefits.map((benefit) => (
                <li key={benefit}>
                  <CheckCircle2 size={19} />
                  {benefit}
                </li>
              ))}
            </ul>

            <Button href="/about">
              Discover Our Story <ArrowRight size={17} />
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="home-services section-padding">
        <div className="container">
          <SectionTitle
            eyebrow="WHAT WE DO"
            title="Our Digital Services"
            description="We combine technology and creativity to deliver solutions that help your business grow."
          />

          <div className="services-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article className="service-card" key={service.title}>
                  <div className="service-icon">
                    <Icon size={27} />
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <a href="/services" className="service-link">
                    Learn More <ArrowRight size={17} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="home-cta">
        <div className="container cta-content">
          <div>
            <span>HAVE A PROJECT IN MIND?</span>
            <h2>Let's Build Something Amazing Together.</h2>
            <p>Have an idea? Let's discuss how we can bring it to life.</p>
          </div>

          <Button href="/contact">Let's Talk</Button>
        </div>
      </section>
    </main>
  );
}
