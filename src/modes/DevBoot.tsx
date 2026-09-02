import { useEffect, useState } from 'react';
import { projects } from '../data/portfolioData';
import { useBootSkip } from '../hooks/useBoot';

// BUILDER's preloader = the thing a builder actually stares at: a build running.
// Numbers are the real ones this repo prints (57 modules, 424 kB → 143 kB gzip),
// and the project count is read off the real data so it can never drift.
const SHIPPED = projects.filter((p) => p.category !== 'security-iot').length;

const ROWS: { task: string; val: string }[] = [
  { task: 'tsc --noEmit', val: '0 errors' },
  { task: 'resolving modules', val: `${SHIPPED} projects` },
  { task: 'bundling ui + case studies', val: '57 modules' },
  { task: 'optimising assets', val: '424 kB → 143 kB gz' },
  { task: 'npm audit', val: '0 vulnerabilities' },
  { task: 'built in', val: '1.24s' },
];

const FIRST_MS = 420;
const STEP_MS = 340;
export const DEV_BOOT_MS = FIRST_MS + ROWS.length * STEP_MS + 740; // ≈ 3.2s

export default function DevBoot({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  useBootSkip(DEV_BOOT_MS, onDone);

  // one row lands per tick; `step > ROWS.length` is the BUILD PASSED beat
  useEffect(() => {
    if (step > ROWS.length) return;
    const t = setTimeout(() => setStep(step + 1), step === 0 ? FIRST_MS : STEP_MS);
    return () => clearTimeout(t);
  }, [step]);

  const done = Math.min(step, ROWS.length);

  return (
    <div className="dev-boot" onClick={onDone}>
      <div className="dev-boot__card">
        <div className="dev-boot__cmd">
          <span className="dev-boot__sig">$</span> npm run build
        </div>
        <div className="dev-boot__meta">vite v6.4.3 — building sujeet-kansal for production</div>

        <div className="dev-boot__rows">
          {ROWS.slice(0, done).map((r) => (
            <div key={r.task} className="dev-boot__row">
              <span className="dev-boot__tick">✓</span>
              <span className="dev-boot__task">{r.task}</span>
              <span className="dev-boot__dots" />
              <span className="dev-boot__val">{r.val}</span>
            </div>
          ))}
        </div>

        <div className="dev-boot__bar">
          <i style={{ width: `${(done / ROWS.length) * 100}%` }} />
        </div>

        <div className={`dev-boot__pass ${step > ROWS.length ? 'in' : ''}`}>
          BUILD PASSED
          <span>→ opening builder</span>
        </div>
      </div>
      <div className="dev-boot__skip">[ click / any key to skip ]</div>
    </div>
  );
}
