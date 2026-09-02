import { useEffect, useRef, useState } from 'react';
import { profileInfo, projects, skillCategories, certifications } from '../data/portfolioData';

// A small interactive shell. It's a toy, but it reads real portfolio data and
// keeps the security-console vibe. `scan` prints a canned recon report — no
// packets are actually sent (says so at the end so nobody gets the wrong idea).
type Line = { t: 'in' | 'out' | 'help'; text: string };

const COMMANDS: [string, string][] = [
  ['help', 'this list'],
  ['whoami', 'who runs this box'],
  ['about', 'the short version'],
  ['ls', 'list the ops'],
  ['cat <op>', 'open one (e.g. cat securekro)'],
  ['skills', 'the arsenal'],
  ['scan <target>', 'recon a host (demo)'],
  ['contact', 'how to reach me'],
  ['certs', 'credentials'],
  ['clear', 'wipe the screen'],
];

const HELP_LINE: Line = { t: 'help', text: '' };

export default function HackTerminal() {
  const secOps = projects.filter((p) => p.category === 'security-iot' || p.id === 'einsteinsys');
  const [lines, setLines] = useState<Line[]>([
    { t: 'out', text: 'breaker-shell v1.3  —  session opened as visitor' },
    { t: 'out', text: 'available commands:' },
    HELP_LINE,
    { t: 'out', text: "pick one and hit enter. 'help' brings this list back." },
  ]);
  const [val, setVal] = useState('');
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => { if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight; }, [lines]);

  const print = (out: string[]) => setLines((l) => [...l, ...out.map((text) => ({ t: 'out' as const, text }))]);

  const run = (raw: string) => {
    const cmd = raw.trim();
    setLines((l) => [...l, { t: 'in', text: cmd }]);
    if (!cmd) return;
    const [name, ...args] = cmd.split(/\s+/);
    const arg = args.join(' ').toLowerCase();

    switch (name.toLowerCase()) {
      case 'help': setLines((l) => [...l, { t: 'out', text: 'available commands:' }, HELP_LINE]); break;
      case 'whoami': print(['sujeet_kansal — full-stack engineer × ethical hacker (EC-Council CEH)']); break;
      case 'about': print([profileInfo.shortIntro]); break;
      case 'ls': print(['security ops:', ...secOps.map((p) => `  ${p.id.padEnd(14)} ${p.title}`)]); break;
      case 'cat': {
        const p = secOps.find((x) => x.id === arg) || projects.find((x) => x.id === arg);
        if (!p) { print([`cat: ${arg || '<op>'}: no such op. try 'ls'`]); break; }
        print([`== ${p.title} ==`, p.description, `stack: ${p.techStack.join(', ')}`]);
        break;
      }
      case 'skills': {
        const cyber = skillCategories.find((c) => c.title === 'Cybersecurity');
        print(cyber ? [cyber.title + ':', ...cyber.skills.map((s) => '  - ' + s)] : ['no skills loaded']);
        break;
      }
      case 'certs': print(['credentials:', ...certifications.slice(0, 6).map((c) => `  - ${c.title} (${c.issuer})`)]); break;
      case 'scan': {
        const t = arg || 'localhost';
        print([
          `[*] resolving ${t} ...`,
          `[+] 3 subdomains, 2 open ports (80, 443)`,
          `[!] missing headers: Content-Security-Policy, X-Frame-Options`,
          `[!] cookie set without HttpOnly`,
          `[i] i'd start with: auth flow + IDOR on numeric ids`,
          `[✓] demo only — no packets were sent.`,
        ]);
        break;
      }
      case 'contact': print([`email  : ${profileInfo.email}`, `github : ${profileInfo.github}`, `linkedin: ${profileInfo.linkedin}`]); break;
      case 'sudo': print(["nice try. this incident will be reported. 😏"]); break;
      case 'clear': setLines([]); break;
      default: print([`${name}: command not found. type 'help'`]);
    }
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') { run(val); setVal(''); }
  };

  return (
    <div className="term" onClick={() => inputRef.current?.focus()}>
      <div className="term__bar"><span className="dot r" /><span className="dot y" /><span className="dot g" /><span className="term__title">breaker@sujeet — shell</span></div>
      {/* data-lenis-prevent: let the wheel scroll THIS box natively instead of
          Lenis smooth-scrolling the page behind it (CSS overscroll-behavior
          stops the scroll chaining once we hit the top/bottom of the log) */}
      <div className="term__body" ref={bodyRef} data-lenis-prevent>
        {lines.map((l, i) =>
          l.t === 'help' ? (
            <div key={i} className="term__help">
              {COMMANDS.map(([cmd, desc]) => (
                <div key={cmd} className="term__helprow">
                  <i>{cmd}</i>
                  <span>{desc}</span>
                </div>
              ))}
            </div>
          ) : (
            <div key={i} className={l.t === 'in' ? 'term__in' : 'term__out'}>
              {l.t === 'in' ? <span className="term__prompt">visitor@sujeet:~$ </span> : null}{l.text}
            </div>
          ),
        )}
        <div className="term__line">
          <span className="term__prompt">visitor@sujeet:~$ </span>
          <input
            ref={inputRef}
            value={val}
            onChange={(e) => setVal(e.target.value)}
            onKeyDown={onKey}
            spellCheck={false}
            autoComplete="off"
            aria-label="terminal input"
          />
        </div>
      </div>
    </div>
  );
}
