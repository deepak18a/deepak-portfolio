import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="site-footer">
      <Container className="footer-content">
        <a className="footer-brand" href="#home">
          <span className="brand-mark">DAV</span>
          <span>{profile.name}</span>
        </a>
        <p>Python Backend &amp; AI Engineer · Bengaluru, India</p>
        <a className="footer-top-link" href="#home">
          Back to top
          <ArrowUpRight aria-hidden="true" size={15} />
        </a>
        <span className="footer-copyright">
          © {profile.name}
        </span>
      </Container>
    </footer>
  );
}
