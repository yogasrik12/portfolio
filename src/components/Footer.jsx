import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { navLinks, personal } from "../data/resumeData";
import { StitchDivider } from "./SectionHeading";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative px-5 sm:px-8 pt-4 pb-10">
      <div className="max-w-6xl mx-auto">
        <div className="w-full mb-8 opacity-60">
          <StitchDivider />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <p className="font-display text-lg font-semibold text-ivory">{personal.name}</p>
            <p className="text-muted-dim text-xs mt-1">{personal.role}</p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-wider text-muted">
            {navLinks.slice(0, 5).map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                }}
                className="hover:text-gold-bright transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-ivory hover:text-gold-bright transition-colors"
            >
              <FiGithub size={15} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-ivory hover:text-gold-bright transition-colors"
            >
              <FiLinkedin size={15} />
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Email"
              className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-ivory hover:text-gold-bright transition-colors"
            >
              <FiMail size={15} />
            </a>
          </div>
        </div>

        <p className="text-center text-muted-dim text-xs mt-8 font-mono">
          © {year} {personal.name}. Designed &amp; built with intent.
        </p>
      </div>
    </footer>
  );
}
