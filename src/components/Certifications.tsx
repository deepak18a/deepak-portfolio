import { Award } from "lucide-react";
import { certifications } from "@/data/portfolio";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Certifications() {
  return (
    <section id="certifications" className="section-space section-tinted">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Certifications" title="No credentials listed." />
        </Reveal>

        {certifications.length > 0 ? (
          <div className="certification-grid mt-10">
            {certifications.map((certification) => (
              <article className="certification-card glass-panel" key={certification.name}>
                <Award aria-hidden="true" size={20} />
                <h3>{certification.name}</h3>
                <p>{certification.issuer}</p>
                {certification.year ? <span>{certification.year}</span> : null}
              </article>
            ))}
          </div>
        ) : (
          <Reveal className="empty-state glass-panel mt-10">
            <span className="empty-state-icon">
              <Award aria-hidden="true" size={20} />
            </span>
            <p>No certifications were provided for this portfolio.</p>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
