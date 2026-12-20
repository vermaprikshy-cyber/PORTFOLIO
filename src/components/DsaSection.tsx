import { ExternalLink, Flame, Terminal } from 'lucide-react';
import { portfolio } from '../data/portfolio';

export function DsaSection() {
  const { dsa } = portfolio;
  const stats = dsa.stats;

  if (!stats) {
    return (
      <section id="dsa" className="section" tabIndex={-1} aria-labelledby="dsa-heading">
        <div className="container">
          <div className="section-header reveal reveal-fallback">
            <p className="section-eyebrow">Problem Solving</p>
            <h2 id="dsa-heading" className="section-title">
              Data Structures &amp; Algorithms
            </h2>
            <p className="section-subtitle">
              Practicing algorithmic problem solving in {dsa.languages.join(' and ')} with a
              strong focus on dynamic programming and core patterns.
            </p>
          </div>

          <div className="dsa-card reveal reveal-fallback">
            <div className="dsa-summary">
              <div className="dsa-total-wrap">
                <Terminal size={24} aria-hidden="true" style={{ color: '#60a5fa' }} />
                <span className="dsa-total-heading">C++ &amp; Python</span>
              </div>
              <p className="dsa-streak">
                Built <strong>DP Playground</strong> to visualize state transitions and reinforce
                recurrence intuition across classic algorithmic problems.
              </p>
              {dsa.profileUrl && (
                <a
                  className="btn btn-secondary btn-sm"
                  href={dsa.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>LeetCode</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="dsa-breakdown">
              <p className="decisions-heading" style={{ marginBlockEnd: 0 }}>
                Core Focus Areas
              </p>
              <ul className="tag-list" aria-label="Primary DSA topics">
                {dsa.focusAreas.map((topic) => (
                  <li key={topic} className="tag">
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const totalCount = stats.easy.solved + stats.medium.solved + stats.hard.solved;
  const easyPct = totalCount > 0 ? (stats.easy.solved / totalCount) * 100 : 0;
  const mediumPct = totalCount > 0 ? (stats.medium.solved / totalCount) * 100 : 0;
  const hardPct = totalCount > 0 ? (stats.hard.solved / totalCount) * 100 : 0;

  return (
    <section id="dsa" className="section" tabIndex={-1} aria-labelledby="dsa-heading">
      <div className="container">
        <div className="section-header reveal reveal-fallback">
          <p className="section-eyebrow">Problem Solving</p>
          <h2 id="dsa-heading" className="section-title">
            Data Structures &amp; Algorithms
          </h2>
          <p className="section-subtitle">
            Consistent practice in {dsa.languages.join(' and ')} focused on clean complexity
            analysis and pattern recognition.
          </p>
        </div>

        <div className="dsa-card reveal reveal-fallback">
          <div className="dsa-summary">
            <div className="dsa-total-wrap">
              <span className="dsa-total">{stats.totalSolved}</span>
              <span className="dsa-total-label">problems solved</span>
            </div>

            {(stats.maxStreak || dsa.username) && (
              <p className="dsa-streak">
                <Flame
                  size={15}
                  aria-hidden="true"
                  style={{
                    display: 'inline',
                    verticalAlign: '-2px',
                    marginInlineEnd: '0.35rem',
                    color: '#60a5fa',
                  }}
                />
                {stats.maxStreak && (
                  <>
                    Max streak: <strong>{stats.maxStreak}</strong>
                  </>
                )}
                {stats.activeDays !== undefined && (
                  <>
                    {stats.maxStreak ? ' · ' : ''}
                    <strong>{stats.activeDays}</strong> active days
                  </>
                )}
                {(stats.maxStreak || stats.activeDays !== undefined) && dsa.username ? ' · ' : ''}
                {dsa.username && `@${dsa.username}`}
              </p>
            )}

            {dsa.profileUrl && (
              <a
                className="btn btn-secondary btn-sm"
                href={dsa.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>LeetCode Profile</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="dsa-breakdown">
            <div
              className="dsa-bar-track"
              role="img"
              aria-label={`Difficulty split: ${stats.easy.solved} Easy, ${stats.medium.solved} Medium, ${stats.hard.solved} Hard`}
            >
              <div className="dsa-bar-seg is-easy" style={{ inlineSize: `${easyPct}%` }} />
              <div className="dsa-bar-seg is-medium" style={{ inlineSize: `${mediumPct}%` }} />
              <div className="dsa-bar-seg is-hard" style={{ inlineSize: `${hardPct}%` }} />
            </div>

            <div className="dsa-tiers">
              <div className="dsa-tier">
                <div className="dsa-tier-label">
                  <span className="tier-swatch is-easy" aria-hidden="true" />
                  <span>Easy</span>
                </div>
                <p className="dsa-tier-count">
                  {stats.easy.solved}
                  <span className="dsa-tier-total">/{stats.easy.total}</span>
                </p>
              </div>

              <div className="dsa-tier">
                <div className="dsa-tier-label">
                  <span className="tier-swatch is-medium" aria-hidden="true" />
                  <span>Medium</span>
                </div>
                <p className="dsa-tier-count">
                  {stats.medium.solved}
                  <span className="dsa-tier-total">/{stats.medium.total}</span>
                </p>
              </div>

              <div className="dsa-tier">
                <div className="dsa-tier-label">
                  <span className="tier-swatch is-hard" aria-hidden="true" />
                  <span>Hard</span>
                </div>
                <p className="dsa-tier-count">
                  {stats.hard.solved}
                  <span className="dsa-tier-total">/{stats.hard.total}</span>
                </p>
              </div>
            </div>

            <ul className="tag-list" aria-label="Primary DSA topics">
              {dsa.focusAreas.map((topic) => (
                <li key={topic} className="tag">
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
