
import { ArrowUpRight, Globe, Smartphone, LayoutDashboard } from "lucide-react";

import SectionTitle from "../components/SectionTitle";
import Button from "../components/Button";

import "./Projects.css";

const projects = [
  {
    number: "01",
    category: "Web Development",
    title: "Business Website",
    description: "A modern and responsive website concept for a growing business.",
    icon: Globe,
    technologies: ["React", "CSS", "JavaScript"],
  },
  {
    number: "02",
    category: "Mobile App",
    title: "Fitness Mobile App",
    description: "A mobile application concept focused on fitness and wellness tracking.",
    icon: Smartphone,
    technologies: ["React Native", "API", "UI/UX"],
  },
  {
    number: "03",
    category: "Web Application",
    title: "Admin Dashboard",
    description: "A dashboard concept for managing business operations and data.",
    icon: LayoutDashboard,
    technologies: ["React", "Node.js", "MongoDB"],
  },
];

export default function Projects() {
  return (
    <main className="projects-page">
      <section className="projects-hero">
        <div className="container">
          <span>OUR PORTFOLIO</span>
          <h1>Ideas Transformed Into Digital Experiences</h1>
          <p>
            Explore sample project concepts that demonstrate
            our approach to modern digital solutions.
          </p>
          <Button href="/contact">Start Your Project</Button>
        </div>
      </section>

      <section className="projects-section section-padding">
        <div className="container">
          <SectionTitle
            eyebrow="OUR WORK"
            title="Featured Projects"
            description="A look at the types of digital experiences we aim to create."
          />

          <div className="projects-grid">
            {projects.map((project) => {
              const Icon = project.icon;

              return (
                <article className="project-card" key={project.number}>
                  <div className={`project-preview project-preview-${project.number}`}>
                    <div className="project-window">
                      <div className="project-window-top">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>

                      <div className="project-window-content">
                        <Icon size={55} />
                        <strong>{project.title}</strong>
                        <small>Project Preview</small>
                      </div>
                    </div>
                    <span className="project-number">{project.number}</span>
                  </div>

                  <div className="project-info">
                    <span className="project-category">{project.category}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <div className="project-tags">
                      {project.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>

                    <a href="/contact" className="project-link">
                      Discuss Similar Project <ArrowUpRight size={17} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="projects-cta">
        <div className="container">
          <h2>Have An Idea For Your Next Project?</h2>
          <p>Let's turn your vision into a digital experience.</p>
          <Button href="/contact">Let's Collaborate</Button>
        </div>
      </section>
    </main>
  );
}
