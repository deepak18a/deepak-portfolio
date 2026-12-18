"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigationLinks, profile } from "@/data/portfolio";
import { Container } from "./Container";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <header className="site-header sticky top-0 z-50 border-b border-white/5 bg-background/85 backdrop-blur-xl">
      <Container className="flex h-[4.5rem] items-center justify-between gap-6">
        <a
          href="#home"
          className="brand-link inline-flex items-center gap-3"
          aria-label={`${profile.name}, home`}
          onClick={() => setIsOpen(false)}
        >
          <span className="brand-mark">DAV</span>
          <span className="hidden text-sm font-medium tracking-wide text-text-secondary sm:inline">
            {profile.name}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link text-sm text-text-secondary transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="mobile-menu-toggle inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground lg:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X aria-hidden="true" size={19} /> : <Menu aria-hidden="true" size={19} />}
        </button>
      </Container>

      <div id="mobile-navigation" className="lg:hidden">
        <AnimatePresence>
          {isOpen ? (
            <motion.nav
              aria-label="Mobile navigation"
              className="mobile-navigation border-t border-white/5 bg-background/95 px-[var(--page-gutter)] py-3 backdrop-blur-xl"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              <div className="mx-auto flex max-w-[var(--content-width)] flex-col">
                {navigationLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="border-b border-white/5 py-3 text-sm text-text-secondary transition-colors last:border-b-0 hover:text-foreground"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
