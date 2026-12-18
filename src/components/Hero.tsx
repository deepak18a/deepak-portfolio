"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowDownRight, MapPin } from "lucide-react";
import { siGithub } from "simple-icons";
import type { ReactNode } from "react";
import { profile } from "@/data/portfolio";
import { Container } from "./Container";

function BrandGlyph({ path }: { path: string }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d={path} />
    </svg>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string | null;
  label: string;
  children: ReactNode;
}) {
  if (!href) {
    return (
      <span
        className="social-icon is-unconfigured"
        title={`${label} profile URL not provided`}
        aria-label={`${label} profile URL not provided`}
        role="img"
      >
        {children}
      </span>
    );
  }

  return (
    <a
      className="social-icon"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Visit ${label} profile`}
    >
      {children}
    </a>
  );
}

export function Hero() {
  return (
    <section id="home" className="hero-section relative isolate overflow-hidden">
      <div className="hero-ambient" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <Container className="hero-layout relative z-10 grid items-center gap-16">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <div className="hero-kicker">
            <span className="hero-kicker-dot" aria-hidden="true" />
            Backend engineering · Applied AI
          </div>

          <p className="hero-overline">Hello, I&apos;m</p>
          <h1 className="hero-title">
            Deepak <span className="text-gradient">A V</span>
          </h1>
          <p className="hero-role">{profile.title}</p>
          <p className="hero-introduction">{profile.introduction}</p>

          <p className="hero-location">
            <MapPin aria-hidden="true" size={16} />
            {profile.location}
          </p>

          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              View projects
              <ArrowDownRight aria-hidden="true" size={17} />
            </a>
            {profile.resumePath ? (
              <a className="button-secondary" href={profile.resumePath} download>
                Download resume
                <ArrowDown aria-hidden="true" size={16} />
              </a>
            ) : (
              <button
                className="button-secondary resume-unavailable"
                type="button"
                disabled
                title="Add your resume to public/resume.pdf to enable this download"
              >
                Download resume
                <ArrowDown aria-hidden="true" size={16} />
              </button>
            )}
          </div>
          {!profile.resumePath ? (
            <p className="resume-note">Add a resume file to enable the download.</p>
          ) : null}

          <div className="hero-socials" aria-label="Social profiles">
            <span className="hero-socials-label">Find me on</span>
            <SocialLink href={profile.socialLinks.github} label="GitHub">
              <BrandGlyph path={siGithub.path} />
            </SocialLink>
            <SocialLink href={profile.socialLinks.linkedin} label="LinkedIn">
              <span className="linkedin-glyph" aria-hidden="true">
                in
              </span>
            </SocialLink>
            <a className="hero-contact-link" href="#contact">
              Get in touch
              <ArrowDownRight aria-hidden="true" size={15} />
            </a>
          </div>
        </motion.div>

        <motion.aside
          className="hero-stack-panel glass-panel"
          aria-label="Technology focus"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
        >
          <div className="stack-panel-heading">
            <div>
              <p className="section-eyebrow">Engineering focus</p>
              <h2>Systems that scale.</h2>
            </div>
            <span className="stack-panel-symbol" aria-hidden="true">
              {"{ }"}
            </span>
          </div>

          <div className="stack-lines">
            <div className="stack-line">
              <span className="stack-index">01</span>
              <span className="stack-category">API layer</span>
              <span className="stack-value">FastAPI · REST</span>
            </div>
            <div className="stack-line">
              <span className="stack-index">02</span>
              <span className="stack-category">Data</span>
              <span className="stack-value">PostgreSQL · Redis</span>
            </div>
            <div className="stack-line">
              <span className="stack-index">03</span>
              <span className="stack-category">Intelligence</span>
              <span className="stack-value">LLMs · RAG</span>
            </div>
            <div className="stack-line">
              <span className="stack-index">04</span>
              <span className="stack-category">Infrastructure</span>
              <span className="stack-value">AWS · Docker</span>
            </div>
          </div>

          <div className="stack-panel-footer">
            <span className="stack-footer-line" aria-hidden="true" />
            <span>Thoughtful engineering, practical AI</span>
          </div>
        </motion.aside>
      </Container>

      <a className="hero-scroll-cue" href="#about" aria-label="Scroll to about section">
        <span>Scroll to explore</span>
        <ArrowDown aria-hidden="true" size={15} />
      </a>
    </section>
  );
}
