
import {
  Code2,
  Database,
  Cloud,
  Smartphone,
  BrainCircuit,
  ShieldCheck,
  Layers,
  GitBranch,
} from "lucide-react";

import SectionTitle from "../components/SectionTitle";
import Button from "../components/Button";
import "./Technologies.css";

const technologyGroups = [
  {
    title: "Frontend Development",
    description: "Building responsive, modern and interactive user interfaces.",
    icon: Code2,
    technologies: ["HTML5", "CSS3", "JavaScript", "React.js", "Vite"],
  },
  {
    title: "Backend Development",
    description: "Creating scalable server-side applications and APIs.",
    icon: Layers,
    technologies: ["Node.js", "Express.js", "REST APIs", "Authentication"],
  },
  {
    title: "Database",
    description: "Managing application data with reliable database solutions.",
    icon: Database,
    technologies: ["MongoDB", "MySQL", "PostgreSQL", "Firebase"],
  },
  {
    title: "Mobile Development",
    description: "Developing modern mobile experiences across devices.",
    icon: Smartphone,
    technologies: ["React Native", "Flutter", "Android", "iOS"],
  },
  {
    title: "Cloud & DevOps",
    description: "Deploying, managing and scaling applications.",
    icon: Cloud,
    technologies: ["AWS", "Azure", "Docker", "GitHub Actions"],
  },
  {
    title: "AI & Machine Learning",
    description: "Using intelligent technologies to solve business problems.",
    icon: BrainCircuit,
    technologies: ["Python", "Machine Learning", "AI APIs", "Automation"],
  },
  {
    title: "Cybersecurity",
    description: "Building applications with security and protection in mind.",
    icon: ShieldCheck,
    technologies: ["Data Protection", "API Security", "Authentication"],
  },
  {
    title: "Development Tools",
    description: "Using modern tools for efficient development and collaboration.",
    icon: GitBranch,
    technologies: ["Git", "GitHub", "VS Code", "Postman"],
  },
];

export default function Technologies() {
  return (
    <main className="technologies-page">
      <section className="technologies-hero">
        <div className="container">
          <span className="section-eyebrow">OUR TECHNOLOGY STACK</span>

          <h1>
            Technology That <span>Moves Business Forward.</span>
          </h1>

          <p>
            We use modern tools, frameworks and technologies to build
            reliable digital solutions for growing businesses.
          </p>

          <Button href="/contact">Discuss Your Project</Button>
        </div>
      </section>

      <section className="technology-section section-padding">
        <div className="container">
          <SectionTitle
            eyebrow="WHAT WE WORK WITH"
            title="Our Technology Expertise"
            description="Explore the technologies and tools used across our development services."
          />

          <div className="technology-grid">
            {technologyGroups.map((group) => {
              const Icon = group.icon;

              return (
                <article className="technology-card" key={group.title}>
                  <div className="technology-icon">
                    <Icon size={25} />
                  </div>

                  <h3>{group.title}</h3>
                  <p>{group.description}</p>

                  <div className="technology-tags">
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

      <section className="technology-cta">
        <div className="container technology-cta-content">
          <div>
            <h2>Have a Technology in Mind?</h2>
            <p>
              Let's discuss the right technology stack for your next project.
            </p>
          </div>

          <Button href="/contact" variant="outline">
            Talk to Our Team
          </Button>
        </div>
      </section>
    </main>
  );
}
