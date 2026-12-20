import { Code2, Cpu, Database, Wrench } from 'lucide-react';
import { portfolio } from '../data/portfolio';

const CATEGORY_ICONS = [Code2, Database, Wrench, Cpu];

export function Skills() {
  return (
    <section id="skills" className="section" tabIndex={-1} aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header reveal reveal-fallback">
          <p className="section-eyebrow">Toolbox</p>
          <h2 id="skills-heading" className="section-title">
            Technical Skills
          </h2>
          <p className="section-subtitle">
            Languages, frameworks, and tools I actively build and debug with.
          </p>
        </div>

        <div className="skills-grid">
          {portfolio.skills.map((group, idx) => {
            const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
            return (
              <div key={group.category} className="skill-card reveal reveal-fallback">
                <div className="skill-card-head">
                  <span className="skill-icon" aria-hidden="true">
                    <Icon size={17} />
                  </span>
                  <h3 className="skill-title">{group.category}</h3>
                </div>
                <p className="skill-desc">{group.description}</p>
                <ul className="tag-list" aria-label={group.category}>
                  {group.items.map((skill) => (
                    <li key={skill} className="tag">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
