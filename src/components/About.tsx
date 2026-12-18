import { ArrowUpRight, Braces, Cloud, Database, Sparkles } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const focusAreas = [
  { label: "Backend APIs", icon: Braces },
  { label: "Data systems", icon: Database },
  { label: "Cloud solutions", icon: Cloud },
  { label: "Applied AI", icon: Sparkles },
];

export function About() {
  return (
    <section id="about" className="section-space">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="About me"
            title="Engineering useful systems, thoughtfully."
            description="A little about my work and the problems I enjoy solving."
          />
        </Reveal>

        <div className="about-layout mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="about-copy glass-panel">
            <p>
              {profile.title} with experience developing backend applications,
              RESTful APIs, cloud-based solutions, and AI-powered applications.
            </p>
            <p>
              My work brings together Python backend development, database
              design, cloud services, and language-model workflows. I focus on
              building clear API boundaries and practical retrieval systems
              that support real application needs.
            </p>
            <a className="about-inline-link" href="#experience">
              Explore my experience
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </Reveal>

          <Reveal className="focus-grid" delay={0.08}>
            {focusAreas.map(({ label, icon: Icon }) => (
              <div className="focus-card glass-panel" key={label}>
                <span className="focus-icon">
                  <Icon aria-hidden="true" size={19} />
                </span>
                <span>{label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
