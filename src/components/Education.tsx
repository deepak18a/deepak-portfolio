import { GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  return (
    <section id="education" className="section-space">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Education" title="Academic foundation." />
        </Reveal>

        <Reveal className="education-card glass-panel mt-10">
          <span className="education-icon">
            <GraduationCap aria-hidden="true" size={22} />
          </span>
          <div className="education-details">
            <p className="education-year">{education.graduation}</p>
            <h3>{education.institution}</h3>
            <p>{education.degree}</p>
          </div>
          <div className="education-score">
            <span>CGPA</span>
            <strong>{education.cgpa}</strong>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
