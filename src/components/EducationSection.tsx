import { Award, GraduationCap } from 'lucide-react';
import { portfolio } from '../data/portfolio';

export function EducationSection() {
  return (
    <section id="education" className="section" tabIndex={-1} aria-labelledby="education-heading">
      <div className="container">
        <div className="section-header reveal reveal-fallback">
          <p className="section-eyebrow">Background</p>
          <h2 id="education-heading" className="section-title">
            Education &amp; Certifications
          </h2>
        </div>

        <div className="edu-grid">
          <div className="edu-list reveal reveal-fallback">
            {portfolio.education.map((edu) => (
              <article key={edu.institution} className="edu-card">
                <div className="edu-top">
                  <span className="skill-icon" aria-hidden="true">
                    <GraduationCap size={17} />
                  </span>
                  <div className="edu-meta">
                    <span className="edu-period">{edu.period}</span>
                    <span className="edu-score">{edu.score}</span>
                  </div>
                </div>
                <h3 className="edu-institution">{edu.institution}</h3>
                <p className="edu-degree">
                  {edu.degree}
                  {edu.location ? ` · ${edu.location}` : ''}
                </p>
              </article>
            ))}
          </div>

          <div className="cert-stack reveal reveal-fallback">
            {portfolio.certifications.map((cert) => (
              <article key={cert.title} className="edu-card cert-card">
                <div className="edu-top">
                  <span className="skill-icon" aria-hidden="true">
                    <Award size={17} />
                  </span>
                  <span className="edu-period">{cert.date}</span>
                </div>
                <h3 className="edu-institution">{cert.title}</h3>
                <p className="edu-degree">{cert.issuer}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
