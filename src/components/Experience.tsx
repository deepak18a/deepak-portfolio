import { BriefcaseBusiness, MapPin } from "lucide-react";
import { experience } from "@/data/portfolio";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="section-space">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Professional experience"
            title="Building backend and AI applications."
          />
        </Reveal>

        <Reveal className="experience-card glass-panel mt-12">
          <div className="experience-marker" aria-hidden="true">
            <BriefcaseBusiness size={19} />
          </div>
          <div className="experience-content">
            <div className="experience-heading">
              <div>
                <p className="experience-company">{experience.company}</p>
                <h3>{experience.title}</h3>
              </div>
              <span className="experience-duration">{experience.duration}</span>
            </div>
            <p className="experience-location">
              <MapPin aria-hidden="true" size={15} />
              {experience.location}
            </p>
            <ul className="responsibility-list">
              {experience.responsibilities.map((responsibility) => (
                <li key={responsibility}>{responsibility}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
