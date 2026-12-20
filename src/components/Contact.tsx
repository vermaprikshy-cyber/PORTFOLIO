import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { portfolio } from '../data/portfolio';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section id="contact" className="section" tabIndex={-1} aria-labelledby="contact-heading">
        <div className="container">
          <div className="section-header reveal reveal-fallback">
            <p className="section-eyebrow">Get In Touch</p>
            <h2 id="contact-heading" className="section-title">
              Contact
            </h2>
            <p className="section-subtitle">
              Open to software engineering internships, entry-level SDE roles, and technical
              collaborations.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-card reveal reveal-fallback">
              <div className="contact-card-top">
                <Mail size={19} aria-hidden="true" />
                <button type="button" className="copy-btn" onClick={handleCopyEmail}>
                  {copied ? (
                    <>
                      <Check size={13} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <span className="contact-label">Email</span>
              <a className="contact-value" href={`mailto:${portfolio.links.email}`}>
                {portfolio.links.email}
              </a>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard.' : ''}
              </span>
            </div>

            <a
              className="contact-card reveal reveal-fallback"
              href={portfolio.links.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="contact-card-top">
                <Github size={19} aria-hidden="true" />
                <ArrowUpRight size={17} aria-hidden="true" />
              </div>
              <span className="contact-label">GitHub</span>
              <span className="contact-value">
                {portfolio.links.github.replace(/^https?:\/\//, '')}
              </span>
            </a>

            <a
              className="contact-card reveal reveal-fallback"
              href={portfolio.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="contact-card-top">
                <Linkedin size={19} aria-hidden="true" />
                <ArrowUpRight size={17} aria-hidden="true" />
              </div>
              <span className="contact-label">LinkedIn</span>
              <span className="contact-value">
                {portfolio.links.linkedin.replace(/^https?:\/\//, '')}
              </span>
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            © {new Date().getFullYear()} {portfolio.name}. Built with React, TypeScript &amp; Vite.
          </p>
          <div className="footer-links">
            <a href="#top">Back to top</a>
            <a href={portfolio.links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={portfolio.links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
