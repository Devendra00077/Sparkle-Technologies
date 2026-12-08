
// File: FRONTEND/src/pages/Technologies.jsx
// Last Updated: 08 December 2026

import { Link } from "react-router-dom";
import {
  Code2,
  Globe,
  Smartphone,
  Database,
  Cloud,
  BrainCircuit,
  Palette,
  Server,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import "./Technologies.css";

const technologyGroups = [
  {
    title: "Frontend Development",
    description: "Building responsive, interactive, and user-friendly digital experiences.",
    icon: Globe,
    technologies: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    description: "Developing secure, scalable, and high-performance application backends.",
    icon: Server,
    technologies: ["Node.js", "Express.js", "Python", "PHP", "REST APIs", "GraphQL"],
  },
  {
    title: "Mobile Development",
    description: "Creating smooth mobile experiences for Android and iOS platforms.",
    icon: Smartphone,
    technologies: ["React Native", "Flutter", "Kotlin", "Swift", "Firebase"],
  },
  {
    title: "Database & Storage",
    description: "Managing application data with reliable and efficient database systems.",
    icon: Database,
    technologies: ["MongoDB", "MySQL", "PostgreSQL", "Redis", "Firebase"],
  },
  {
    title: "Cloud & DevOps",
    description: "Deploying and maintaining applications with modern cloud infrastructure.",
    icon: Cloud,
    technologies: ["AWS", "Google Cloud", "Azure", "Docker", "Git", "GitHub"],
  },
  {
    title: "AI & Emerging Tech",
    description: "Exploring intelligent solutions that make digital products smarter.",
    icon: BrainCircuit,
    technologies: ["Python", "Machine Learning", "OpenAI APIs", "Automation", "Data Analytics"],
  },
  {
    title: "UI/UX & Design",
    description: "Designing accessible, attractive, and user-centered interfaces.",
    icon: Palette,
    technologies: ["Figma", "Adobe XD", "Photoshop", "Wireframing", "Prototyping"],
  },
  {
    title: "Programming & Tools",
    description: "Using modern development languages and tools to build reliable software.",
    icon: Code2,
    technologies: ["Java", "C++", "TypeScript", "VS Code", "Postman", "Git"],
  },
];

const workflow = [
  {
    number: "01",
    title: "Understand",
    description: "We understand your goals, requirements, and technical needs.",
  },
  {
    number: "02",
    title: "Choose",
    description: "We select the right technologies for your project.",
  },
  {
    number: "03",
    title: "Develop",
    description: "We build, test, and refine your digital solution.",
  },
  {
    number: "04",
    title: "Deliver",
    description: "We launch your solution and support its growth.",
  },
];

function Technologies() {
  return (
    <main className="technologies-page">
      <section className="tech-hero">
        <div className="tech-container tech-hero-content">
          <span className="tech-eyebrow">OUR TECHNOLOGY STACK</span>
          <h1>
            Powered by Technology.
            <span> Driven by Innovation.</span>
          </h1>
          <p>
            We use modern tools, proven frameworks, and innovative technologies
            to build digital solutions that help businesses move forward.
          </p>
          <Link to="/contact" className="tech-primary-btn">
            Discuss Your Project <ArrowRight size={18} />
          </Link>
        </div>
        <div className="tech-hero-decoration tech-decoration-one" />
        <div className="tech-hero-decoration tech-decoration-two" />
      </section>

      <section className="tech-stack-section">
        <div className="tech-container">
          <div className="tech-section-heading">
            <span className="tech-eyebrow">WHAT WE WORK WITH</span>
            <h2>Our Technology Stack</h2>
            <p>
              The right technology makes the difference. We choose tools based
              on your project goals, performance needs, and future growth.
            </p>
          </div>

          <div className="tech-stack-grid">
            {technologyGroups.map((group) => {
              const Icon = group.icon;

              return (
                <article className="tech-stack-card" key={group.title}>
                  <div className="tech-card-icon">
                    <Icon size={27} />
                  </div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <div className="tech-tags">
                    {group.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="tech-approach-section">
        <div className="tech-container">
          <div className="tech-section-heading">
            <span className="tech-eyebrow">OUR APPROACH</span>
            <h2>From Idea to Implementation</h2>
            <p>
              A thoughtful process helps us choose and implement the right
              technology for every project.
            </p>
          </div>

          <div className="tech-workflow-grid">
            {workflow.map((step) => (
              <article className="tech-workflow-card" key={step.number}>
                <span className="tech-step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <CheckCircle2 className="tech-step-check" size={21} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="tech-cta-section">
        <div className="tech-container tech-cta-content">
          <div>
            <span className="tech-eyebrow">LET'S BUILD SOMETHING GREAT</span>
            <h2>Have an Idea? Let's Find the Right Technology.</h2>
            <p>
              Tell us what you want to build. We'll help you explore the right
              technical approach for your business.
            </p>
          </div>
          <Link to="/contact" className="tech-primary-btn">
            Talk to Our Team <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Technologies;
