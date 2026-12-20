import { ArrowDownRight, FileText, Github } from 'lucide-react';
import { portfolio } from '../data/portfolio';

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="status-badge">
            <span className="status-dot" aria-hidden="true" />
            <span>{portfolio.availability}</span>
          </p>

          <h1 id="hero-heading" className="hero-name">
            {portfolio.name}
          </h1>

          <p className="hero-role">{portfolio.role}</p>

          <p className="hero-intro">{portfolio.intro}</p>

          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href={portfolio.links.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={17} aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              className="btn btn-secondary"
              href={portfolio.links.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileText size={17} aria-hidden="true" />
              <span>Resume</span>
            </a>

            <a className="btn btn-ghost" href="#projects">
              <span>Selected projects</span>
              <ArrowDownRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <aside className="hero-panel" aria-label="Profile snapshot">
          <div className="hero-panel-bar">
            <span>profile.summary</span>
            <span>{portfolio.location.split('·')[0].trim()}</span>
          </div>
          <dl className="hero-panel-list">
            {portfolio.highlights.map((item) => (
              <div key={item.label} className="hero-panel-item">
                <dt className="hero-panel-label">{item.label}</dt>
                <dd className="hero-panel-value">{item.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
