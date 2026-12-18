import { skillGroups } from "@/data/portfolio";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="section-space section-tinted">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Technical skills"
            title="The tools behind the work."
            description="A practical toolkit across backend engineering, data, AI, cloud infrastructure, and testing."
          />
        </Reveal>

        <div className="skills-grid mt-12">
          {skillGroups.map((group, index) => (
            <Reveal className="skill-card glass-panel" delay={index * 0.035} key={group.name}>
              <div className="skill-card-heading">
                <span className="skill-indicator" aria-hidden="true" />
                <h3>{group.name}</h3>
              </div>
              <ul className="skill-list">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
