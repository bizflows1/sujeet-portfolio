import { useEffect, useState } from 'react';
import { useBootSkip } from '../hooks/useBoot';

// BOTH's preloader = the editor the merged build actually gets written in.
// Breaker mode owns the terminal, so this one is the other half of the desk:
// a VS Code window typing out the file that creates, secures, merges and ships.
type Tok = [cls: string, text: string];

const CODE: Tok[][] = [
  [['c', '// merged build — one engineer, two modes']],
  [['k', 'import'], ['p', ' { '], ['v', 'builder'], ['p', ' } '], ['k', 'from'], ['s', " './builder'"]],
  [['k', 'import'], ['p', ' { '], ['v', 'breaker'], ['p', ' } '], ['k', 'from'], ['s', " './breaker'"]],
  [],
  [['k', 'const'], ['v', ' system'], ['p', ' = '], ['f', 'createSystem'], ['p', '(builder)']],
  [['f', 'secure'], ['p', '(system, breaker)']],
  [['f', 'merge'], ['p', '(builder, breaker)']],
  [['k', 'await'], ['p', ' '], ['f', 'launch'], ['p', '(system)']],
];

// the four lines that actually run, and what the editor reports back
const HINTS: Record<number, { hint: string; stage: string }> = {
  4: { hint: 'system created', stage: 'creating system' },
  5: { hint: 'system secured', stage: 'securing system' },
  6: { hint: 'processes merged', stage: 'merging builder + breaker' },
  7: { hint: 'system online', stage: 'launching system' },
};

const TYPE_MS = 160; // imports land fast
const RUN_MS = 560; // the four calls take a beat each
export const BOTH_BOOT_MS =
  CODE.reduce((t, _, i) => t + (HINTS[i] ? RUN_MS : TYPE_MS), 0) + 420; // ≈ 3.3s

export default function BothBoot({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  useBootSkip(BOTH_BOOT_MS, onDone);

  useEffect(() => {
    if (step >= CODE.length) return;
    const t = setTimeout(() => setStep(step + 1), HINTS[step] ? RUN_MS : TYPE_MS);
    return () => clearTimeout(t);
  }, [step]);

  const running = HINTS[step];
  const doneAll = step >= CODE.length;

  return (
    <div className="both-boot" onClick={onDone}>
      <div className="vsc">
        <div className="vsc__title">
          <span className="vsc__dots"><i /><i /><i /></span>
          <span>merge.ts — sujeet-kansal</span>
        </div>

        <div className="vsc__body">
          <div className="vsc__activity">
            <svg viewBox="0 0 24 24" className="on"><path d="M4 3h9l3 3v15H4z" /><path d="M13 3v4h4" /></svg>
            <svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6" /><path d="M15 15l5 5" /></svg>
            <svg viewBox="0 0 24 24"><circle cx="7" cy="6" r="2.4" /><circle cx="7" cy="18" r="2.4" /><circle cx="17" cy="10" r="2.4" /><path d="M7 8.4v7.2M9.2 7.4l5.7 2" /></svg>
            <svg viewBox="0 0 24 24"><path d="M5 4l12 8-12 8z" /></svg>
            <svg viewBox="0 0 24 24"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4z" /></svg>
          </div>

          <div className="vsc__side">
            <div className="vsc__sidehead">Explorer</div>
            <div className="vsc__tree">
              <div className="vsc__folder">▾ MERGED-BUILD</div>
              <div className="vsc__folder vsc__indent">▾ src</div>
              <div className="vsc__file vsc__indent2">builder.ts</div>
              <div className="vsc__file vsc__indent2">breaker.ts</div>
              <div className="vsc__file vsc__indent2 on">merge.ts</div>
              <div className="vsc__file vsc__indent">package.json</div>
            </div>
          </div>

          <div className="vsc__main">
            <div className="vsc__tabs">
              <span className="vsc__tab on">merge.ts</span>
              <span className="vsc__tab">builder.ts</span>
              <span className="vsc__tab">breaker.ts</span>
            </div>
            <div className="vsc__progress"><i style={{ width: `${(step / CODE.length) * 100}%` }} /></div>

            <div className="vsc__code">
              {CODE.slice(0, Math.min(step + 1, CODE.length)).map((line, i) => (
                <div key={i} className={`vsc__line ${i === step ? 'now' : ''}`}>
                  <span className="vsc__ln">{i + 1}</span>
                  <span className="vsc__src">
                    {line.map(([cls, text], j) => (
                      <span key={j} className={`t-${cls}`}>{text}</span>
                    ))}
                    {i === step && <span className="vsc__caret" />}
                    {HINTS[i] && i < step && <span className="vsc__hint">✓ {HINTS[i].hint}</span>}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="vsc__status">
          <span className="vsc__branch">⎇ main</span>
          <span>⊗ 0 &nbsp;⚠ 0</span>
          <span className="vsc__task">
            {doneAll ? '✓ system online' : running ? `${running.stage}…` : 'writing merge.ts…'}
          </span>
          <span className="vsc__right">Ln {Math.min(step + 1, CODE.length)}, Col 1</span>
          <span className="vsc__right">TypeScript</span>
        </div>
      </div>

      <div className="both-boot__skip">[ click / any key to skip ]</div>
    </div>
  );
}
