import { useState } from 'react';
import { AlertCircle, CheckCircle2, RotateCcw, ShieldCheck } from 'lucide-react';

export function AICodeReviewPreview() {
  const [showClean, setShowClean] = useState(false);

  return (
    <div className="preview-window" aria-label="Interactive AI Code Reviewer Pylint preview">
      <div className="preview-chrome">
        <div className="preview-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span>analyze.py · Pylint + FastAPI</span>
        <button
          type="button"
          className="preview-toggle"
          onClick={() => setShowClean((prev) => !prev)}
          aria-pressed={showClean}
        >
          {showClean ? 'View diagnostics' : 'Suggested refactor'}
        </button>
      </div>

      <div className="code-block" role="region" aria-label="Python snippet">
        {!showClean ? (
          <>
            <div className="code-line is-flagged">
              <span className="code-ln">1</span>
              <span>def collect_scores(item, bucket=[]):</span>
            </div>
            <div className="code-line is-flagged">
              <span className="code-ln">2</span>
              <span>    unused_flag = True</span>
            </div>
            <div className="code-line">
              <span className="code-ln">3</span>
              <span>    bucket.append(item)</span>
            </div>
            <div className="code-line">
              <span className="code-ln">4</span>
              <span>    return bucket</span>
            </div>
          </>
        ) : (
          <>
            <div className="code-line is-added">
              <span className="code-ln">1</span>
              <span>def collect_scores(item: int, bucket: list[int] | None = None):</span>
            </div>
            <div className="code-line is-added">
              <span className="code-ln">2</span>
              <span>    &quot;&quot;&quot;Append a score to a new or existing list.&quot;&quot;&quot;</span>
            </div>
            <div className="code-line is-added">
              <span className="code-ln">3</span>
              <span>    target = [] if bucket is None else bucket</span>
            </div>
            <div className="code-line">
              <span className="code-ln">4</span>
              <span>    target.append(item)</span>
            </div>
            <div className="code-line">
              <span className="code-ln">5</span>
              <span>    return target</span>
            </div>
          </>
        )}
      </div>

      <div className="review-note">
        <div className="review-note-head">
          {showClean ? (
            <>
              <CheckCircle2 size={14} aria-hidden="true" />
              <span>Pylint Score 10.0 / 10 · 0 Issues</span>
            </>
          ) : (
            <>
              <AlertCircle size={14} aria-hidden="true" />
              <span>Pylint · W0102 &amp; W0612 Detected</span>
            </>
          )}
        </div>
        <p>
          {showClean ? (
            <>
              Replaced the mutable default list with <code>None</code>, removed the unused local
              variable, and added a function docstring.
            </>
          ) : (
            <>
              <strong>Line 1 (W0102):</strong> Dangerous default value <code>[]</code> is shared
              across calls. <strong>Line 2 (W0612):</strong> Unused variable{' '}
              <code>unused_flag</code>.
            </>
          )}
        </p>
      </div>
    </div>
  );
}

const WORD_A = 'ABC';
const WORD_B = 'ACB';

interface DpStep {
  r: number;
  c: number;
  deps: Array<[number, number]>;
  note: string;
  table: number[][];
}

function buildLcsSteps(a: string, b: string): DpStep[] {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const grid = Array.from({ length: rows }, () => Array<number>(cols).fill(0));
  const steps: DpStep[] = [];

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const match = a[i - 1] === b[j - 1];
      let deps: Array<[number, number]>;
      let note: string;
      if (match) {
        grid[i][j] = grid[i - 1][j - 1] + 1;
        deps = [[i - 1, j - 1]];
        note = `'${a[i - 1]}' == '${b[j - 1]}' → 1 + dp[${i - 1}][${j - 1}] = ${grid[i][j]}`;
      } else {
        grid[i][j] = Math.max(grid[i - 1][j], grid[i][j - 1]);
        deps = [
          [i - 1, j],
          [i, j - 1],
        ];
        note = `'${a[i - 1]}' ≠ '${b[j - 1]}' → max(${grid[i - 1][j]}, ${grid[i][j - 1]}) = ${grid[i][j]}`;
      }
      steps.push({
        r: i,
        c: j,
        deps,
        note,
        table: grid.map((row) => [...row]),
      });
    }
  }
  return steps;
}

const LCS_STEPS = buildLcsSteps(WORD_A, WORD_B);

export function DPTablePreview() {
  const [stepIdx, setStepIdx] = useState(LCS_STEPS.length - 1);
  const current = LCS_STEPS[stepIdx];

  const isDep = (r: number, c: number) =>
    current.deps.some(([dr, dc]) => dr === r && dc === c);

  const isFilled = (r: number, c: number) => {
    if (r === 0 || c === 0) return true;
    const flatIdx = (r - 1) * WORD_B.length + (c - 1);
    return flatIdx <= stepIdx;
  };

  return (
    <div className="preview-window" aria-label="Interactive DP Playground table preview">
      <div className="preview-chrome">
        <div className="preview-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span>LearnDP · LCS(&quot;{WORD_A}&quot;, &quot;{WORD_B}&quot;)</span>
        <span>
          step {stepIdx + 1}/{LCS_STEPS.length}
        </span>
      </div>

      <div className="dp-body">
        <div className="dp-formula" aria-live="polite">
          <span>
            <strong>
              dp[{current.r}][{current.c}]
            </strong>{' '}
            · {current.note}
          </span>
        </div>

        <div className="dp-grid" role="grid" aria-label="LCS dynamic programming matrix">
          <div className="dp-cell is-header" aria-hidden="true" />
          <div className="dp-cell is-header" role="columnheader">
            ∅
          </div>
          {WORD_B.split('').map((ch) => (
            <div key={ch} className="dp-cell is-header" role="columnheader">
              {ch}
            </div>
          ))}

          {['∅', ...WORD_A.split('')].map((rowLabel, r) => (
            <DPMatrixRow
              key={rowLabel}
              r={r}
              rowLabel={rowLabel}
              table={current.table}
              activeR={current.r}
              activeC={current.c}
              isDep={isDep}
              isFilled={isFilled}
            />
          ))}
        </div>

        <div className="dp-footer">
          <span>Optimal LCS length: {current.table[WORD_A.length][WORD_B.length]}</span>
          <div className="dp-controls">
            <button
              type="button"
              className="dp-btn"
              onClick={() => setStepIdx(0)}
              disabled={stepIdx === 0}
              aria-label="Restart trace"
            >
              <RotateCcw size={13} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="dp-btn"
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
              disabled={stepIdx === 0}
            >
              Prev
            </button>
            <button
              type="button"
              className="dp-btn"
              onClick={() => setStepIdx((i) => Math.min(LCS_STEPS.length - 1, i + 1))}
              disabled={stepIdx === LCS_STEPS.length - 1}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ElderCaregiverPreview() {
  const [role, setRole] = useState<'Elder' | 'Caregiver' | 'Admin'>('Caregiver');

  const permissions: Record<'Elder' | 'Caregiver' | 'Admin', string> = {
    Elder: 'Read & update own profile; view assigned caregiver schedules.',
    Caregiver: 'Read assigned elder records; cannot modify unrelated elder accounts.',
    Admin: 'Full management access across users, role assignments, and audit logs.',
  };

  return (
    <div className="preview-window" aria-label="Elder-Caregiver Backend architecture preview">
      <div className="preview-chrome">
        <div className="preview-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span>FastAPI · PostgreSQL · Alembic</span>
        <span>20/20 tests pass</span>
      </div>

      <div className="dp-body">
        <div className="rbac-tabs" role="group" aria-label="Inspect role permissions">
          {(['Elder', 'Caregiver', 'Admin'] as const).map((r) => (
            <button
              key={r}
              type="button"
              className={`dp-btn${role === r ? ' is-selected' : ''}`}
              onClick={() => setRole(r)}
              aria-pressed={role === r}
            >
              {r}
            </button>
          ))}
        </div>

        <div className="code-block rbac-routes">
          <div className="code-line">
            <span className="code-ln">POST</span>
            <span>/auth/register · bcrypt hash + role</span>
          </div>
          <div className="code-line">
            <span className="code-ln">POST</span>
            <span>/auth/login    · issue signed JWT</span>
          </div>
          <div className="code-line is-flagged">
            <span className="code-ln">GET</span>
            <span>/auth/me       · Bearer JWT required</span>
          </div>
        </div>

        <div className="review-note" style={{ margin: 0 }}>
          <div className="review-note-head">
            <ShieldCheck size={14} aria-hidden="true" />
            <span>{role} Object-Level Policy</span>
          </div>
          <p>{permissions[role]}</p>
        </div>
      </div>
    </div>
  );
}

interface DPMatrixRowProps {
  r: number;
  rowLabel: string;
  table: number[][];
  activeR: number;
  activeC: number;
  isDep: (r: number, c: number) => boolean;
  isFilled: (r: number, c: number) => boolean;
}

function DPMatrixRow({ r, rowLabel, table, activeR, activeC, isDep, isFilled }: DPMatrixRowProps) {
  return (
    <>
      <div className="dp-cell is-header" role="rowheader">
        {rowLabel}
      </div>
      {table[r].map((val, c) => {
        const active = r === activeR && c === activeC;
        const dep = isDep(r, c);
        const filled = isFilled(r, c);
        const cls = [
          'dp-cell',
          filled ? 'is-filled' : '',
          dep ? 'is-dep' : '',
          active ? 'is-active' : '',
        ]
          .filter(Boolean)
          .join(' ');
        return (
          <div key={`${r}-${c}`} className={cls} role="gridcell">
            {filled ? val : '·'}
          </div>
        );
      })}
    </>
  );
}
