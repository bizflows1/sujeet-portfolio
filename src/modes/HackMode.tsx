import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { profileInfo, projects, skillCategories, Project } from '../data/portfolioData';
import ModeSwitch from './ModeSwitch';
import FlappyBird from './games/FlappyBird';
import DinoRun from './games/DinoRun';
import './hack.css';

const BOOT_LINES = [
  '> establishing uplink ...............  [OK]',
  '> bypassing WAF ....................  [OK]',
  '> spoofing MAC :: de:ad:be:ef:13:37',
  '> injecting payload ................  [OK]',
  '> rootkit handshake ................  [OK]',
  '> locating target :: sujeet.kansal',
];

const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];

export default function HackMode() {
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [booted, setBooted] = useState(reduced);
  const [query, setQuery] = useState('');
  const [egg, setEgg] = useState(false);

  const cyber = useMemo(
    () => projects.filter((p) => p.category === 'security-iot' || p.id === 'einsteinsys'),
    []
  );
  const shown = cyber.filter((p) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return p.title.toLowerCase().includes(q) || p.techStack.join(' ').toLowerCase().includes(q);
  });
  const cyberSkills = skillCategories.find((c) => c.title === 'Cybersecurity');

  // Boot transition auto-dismiss + skip.
  // NOTE: no window "click" listener — the gate button's own click would bubble
  // here on mount and instantly skip the whole sequence. Skip via the overlay's
  // onClick or a keypress instead.
  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(() => setBooted(true), 3400);
    const skip = () => setBooted(true);
    // arm the keyboard-skip only after a beat so it can't fire from navigation
    const arm = setTimeout(() => window.addEventListener('keydown', skip), 600);
    return () => { clearTimeout(t); clearTimeout(arm); window.removeEventListener('keydown', skip); };
  }, [reduced]);

  // Konami easter egg
  useEffect(() => {
    let seq: string[] = [];
    const onKey = (e: KeyboardEvent) => {
      seq.push(e.key.length === 1 ? e.key.toLowerCase() : e.key);
      seq = seq.slice(-KONAMI.length);
      if (KONAMI.every((k, i) => k === seq[i])) {
        setEgg(true);
        setTimeout(() => setEgg(false), 2600);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="m-hack">
      <div className="hack-scan" />

      {!booted && (
        <div className="hack-boot" onClick={() => setBooted(true)}>
          {BOOT_LINES.map((l) => <div key={l} className="hack-boot__line">{l}</div>)}
          <div className="hack-boot__grant">
            ACCESS GRANTED
            <span className="warn">⦿ YOU ARE UNDER SURVEILLANCE</span>
          </div>
          <div className="hack-boot__skip">[ click / any key to skip ]</div>
        </div>
      )}

      {egg && (
        <div className="hack-egg" onClick={() => setEgg(false)}>
          👁 YOU FOUND THE BACKDOOR
          <small>nice. now go hire this guy. [click to close]</small>
        </div>
      )}

      {/* Sidebars */}
      <aside className="hack-side hack-side--l"><div className="hack-side__stack">
        <div className="hack-side__label"><b>TEMP</b> 41°C</div>
        <div className="hack-side__label"><b>LOAD</b> 0.87</div>
        <div className="hack-side__label"><b>ZONE</b> NOIDA</div>
      </div></aside>
      <aside className="hack-side hack-side--r"><div>
        <div className="hack-side__arrow">▲</div>
        <div className="hack-side__line" />
        <div className="hack-side__arrow">▼</div>
      </div></aside>

      <div className="wrap">
        {/* Nav */}
        <nav className="nav">
          <div className="logo">
            <div className="logo__box"><span /></div>
            <div className="logo__name">SK_BREAKER</div>
          </div>
          <div className="navlinks">
            <a href="#ops">[ OPS ]</a>
            <a href="#arsenal">[ ARSENAL ]</a>
            <Link to="/all">[ FULL_PROFILE ]</Link>
          </div>
          <a href={profileInfo.resumeUrl} download className="hack-btn">BOOT_STATION</a>
        </nav>

        {/* Hero */}
        <header className="hero">
          <div className="hero__deco">☀  ▚  ☁</div>
          <div className="hero__badge">EC-COUNCIL · CEH CERTIFIED</div>
          <h1 className="hero__title">SUJEET <span className="hl">KANSAL</span></h1>
          <p className="hero__sub">Ethical hacker &amp; security engineer — I break systems on purpose, then harden them.</p>
          <div className="hero__cta">
            <a href="#ops" className="hack-btn">VIEW_OPS ▸</a>
            <a href={profileInfo.github} target="_blank" rel="noopener noreferrer" className="hack-btn hack-btn--ghost">GITHUB</a>
          </div>
        </header>

        {/* Ops / projects */}
        <section id="ops" className="sec">
          <div className="sec__head"><span>&gt; SECURITY_OPS</span><span className="cmd">nmap -sV ./ops [{shown.length}]</span></div>
          <div className="cardgrid">
            {/* Input filter card */}
            <div className="hack-card hack-card--input">
              <div className="k">&gt; FILTER.exe</div>
              <div className="hack-card__desc">Search the ops by name or tool.</div>
              <div className="hack-card__field">
                <span>&gt;</span>
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="e.g. nmap, kotlin, gemini…" aria-label="Filter projects" />
              </div>
            </div>

            {shown.map((p: Project, i) => (
              <a
                key={p.id}
                className="hack-card"
                href={p.githubUrl || p.liveUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="hack-card__no">OP_{String(i + 1).padStart(2, '0')}</div>
                <div className="hack-card__title">{p.title}</div>
                <div className="hack-card__desc">{p.subtitle}</div>
                <div className="hack-card__tags">
                  {p.techStack.slice(0, 4).map((t) => <span key={t} className="hack-card__tag">{t}</span>)}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Arsenal / skills */}
        {cyberSkills && (
          <section id="arsenal" className="sec">
            <div className="sec__head"><span>&gt; ARSENAL</span><span className="cmd">cat ./skills/cyber</span></div>
            <div className="skills">
              {cyberSkills.skills.map((s) => <span key={s} className="s">{s}</span>)}
            </div>
          </section>
        )}

        {/* Arcade */}
        <section id="arcade" className="sec">
          <div className="sec__head"><span>&gt; ARCADE</span><span className="cmd">./games --offline-mode</span></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 26, alignItems: 'start' }}>
            <FlappyBird />
            <DinoRun />
          </div>
        </section>

        {/* Footer */}
        <footer className="foot">
          <div className="foot__soc">
            <a href={profileInfo.github} target="_blank" rel="noopener noreferrer">GH</a>
            <a href={profileInfo.linkedin} target="_blank" rel="noopener noreferrer">IN</a>
            <a href={`mailto:${profileInfo.email}`}>MAIL</a>
          </div>
          <div className="foot__ver">VER: 80.S.WAVE · © {new Date().getFullYear()}</div>
        </footer>
      </div>

      <ModeSwitch current="hack" />
    </div>
  );
}
