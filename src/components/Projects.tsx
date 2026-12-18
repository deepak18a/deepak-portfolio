import { ArrowUpRight, Check, Clock3, ExternalLink } from "lucide-react";
import { projects } from "@/data/portfolio";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function ProjectLink({
  href,
  label,
}: {
  href: string | null;
  label: string;
}) {
  if (!href) {
    return (
      <span className="project-link project-link-unavailable" aria-disabled="true">
        {label} link not provided
      </span>
    );
  }

  return (
    <a className="project-link" href={href} target="_blank" rel="noreferrer">
      {label}
      <ExternalLink aria-hidden="true" size={14} />
    </a>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section-space section-tinted">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Featured projects"
            title="Selected work and builds in progress."
            description="Project status is shown clearly; repository and demo links will appear when available."
          />
        </Reveal>

        <div className="projects-grid mt-12">
          {projects.map((project, index) => {
            const isCompleted = project.status === "Completed";
            const StatusIcon = isCompleted ? Check : Clock3;

            return (
              <Reveal
                className="project-card glass-panel"
                delay={index * 0.05}
                key={project.title}
              >
                <div className="project-card-topline">
                  <span className="project-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`project-status ${isCompleted ? "is-completed" : "is-progress"}`}
                  >
                    <StatusIcon aria-hidden="true" size={13} />
                    {project.status}
                  </span>
                </div>

                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-subsection">
                  <h4>Technology stack</h4>
                  <ul className="technology-list" aria-label="Technology stack">
                    {project.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-subsection">
                  <h4>Key features</h4>
                  <ul className="project-features">
                    {project.features.map((feature) => (
                      <li key={feature}>
                        <span className="feature-mark" aria-hidden="true">
                          <Check size={12} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="project-architecture">
                  <h4>
                    Architecture {isCompleted ? "overview" : "concept"}
                    <ArrowUpRight aria-hidden="true" size={14} />
                  </h4>
                  <p>{project.architecture}</p>
                </div>

                <div className="project-links">
                  <ProjectLink href={project.githubUrl} label="GitHub" />
                  <ProjectLink href={project.demoUrl} label="Live demo" />
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
