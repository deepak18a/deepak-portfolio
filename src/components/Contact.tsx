import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Container } from "./Container";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  return (
    <section id="contact" className="section-space">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let’s talk about what you’re building."
            description="For opportunities and conversations about backend engineering or applied AI, send a note."
          />
        </Reveal>

        <div className="contact-layout mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="contact-details glass-panel">
            <p className="contact-details-label">Contact details</p>
            <a className="contact-detail-link" href={`mailto:${profile.contactEmail}`}>
              <span className="contact-detail-icon">
                <Mail aria-hidden="true" size={18} />
              </span>
              <span>
                <small>Email</small>
                {profile.contactEmail}
              </span>
              <ArrowUpRight aria-hidden="true" className="contact-detail-arrow" size={16} />
            </a>
            <div className="contact-detail-link is-static">
              <span className="contact-detail-icon">
                <MapPin aria-hidden="true" size={18} />
              </span>
              <span>
                <small>Location</small>
                {profile.location}
              </span>
            </div>
            <div className="contact-details-note">
              <span aria-hidden="true" />
              Email for professional enquiries
            </div>
          </Reveal>

          <Reveal className="contact-form-panel glass-panel" delay={0.08}>
            <h3>Send a message</h3>
            <p className="contact-form-intro">
              Fill out the form to prepare a message in your default email application.
            </p>
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
