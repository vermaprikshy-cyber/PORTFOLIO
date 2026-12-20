import { ExternalLink, Github } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import {
  AICodeReviewPreview,
  DPTablePreview,
  ElderCaregiverPreview,
} from './ProjectVisuals';

export function Projects() {
  return (
    <section id="projects" className="section" tabIndex={-1} aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header reveal reveal-fallback">
          <p className="section-eyebrow">Featured Work</p>
          <h2 id="projects-heading" className="section-title">
            Selected Projects
          </h2>
          <p className="section-subtitle">
            Applications and backend services built with Python, FastAPI, PostgreSQL, and
            algorithmic engineering.
          </p>
        </div>

        <div className="projects-stack">
          {portfolio.projects.map((project) => (
            <article key={project.id} className="project-card reveal reveal-fallback">
              <div className="project-body">
                <div className="project-meta">
                  <span className="project-index">PROJECT {project.index}</span>
                </div>

                <div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-tagline">{project.tagline}</p>
                </div>

                <p className="project-desc">{project.description}</p>

                <ul className="tag-list" aria-label={`${project.title} technologies`}>
                  {project.stack.map((tech) => (
                    <li key={tech} className="tag">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="decisions-box">
                  <h4 className="decisions-heading">Key Engineering Decisions</h4>
                  <ul className="decisions-list">
                    {project.decisions.map((decision) => (
                      <li key={decision.title} className="decision-item">
                        <span className="decision-bullet" aria-hidden="true" />
                        <span>
                          <strong>{decision.title}:</strong> {decision.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="project-links">
                  {project.liveUrl && (
                    <a
                      className="btn btn-primary btn-sm"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={15} aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  <a
                    className="btn btn-secondary btn-sm"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={15} aria-hidden="true" />
                    <span>{project.githubLabel ?? 'Repository'}</span>
                  </a>
                </div>
              </div>

              <div className="project-preview">
                {project.preview === 'code-reviewer' && <AICodeReviewPreview />}
                {project.preview === 'dp-playground' && <DPTablePreview />}
                {project.preview === 'elder-caregiver' && <ElderCaregiverPreview />}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
