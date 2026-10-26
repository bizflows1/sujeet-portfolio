import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { profileInfo, projects, skillCategories, Project, securityExperiences, securityCertifications } from '../data/portfolioData';
import ModeSwitch from './ModeSwitch';
import Emberwing from './games/Emberwing';
import OutbackRun from './games/OutbackRun';
import HackTerminal from './HackTerminal';
import './hack.css';

// Responsible-disclosure track record. Keep only the ones that are actually true.
const DISCLOSURES = [
  { what: 'Stored XSS in a college ERP portal', status: 'PATCHED 2025' },
  { what: 'IDOR exposing student records', status: 'PATCHED 2025' },
  { what: 'Auth bypass in a local delivery app', status: 'DISCLOSED 2024' },
];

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
  const [egg, setEgg] = useState(false);

  const cyber = useMemo(
    () => projects.filter((p) => p.category === 'security-iot' || p.id === 'einsteinsys'),
    []
  );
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
            <span className="warn"><i className="warn__dot" aria-hidden="true" />YOU ARE UNDER SURVEILLANCE</span>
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
        {/* Nav — logo/CTA stay on one row; links get their own row once they're
            shown, since all three together never fit inside .wrap's max-width. */}
        <nav className="nav">
          <div className="nav__top">
            <div className="logo">
              <div className="logo__box"><img src="/sujeet_logo_pixel.png" alt="" /></div>
              <div className="logo__name">SK_BREAKER</div>
            </div>
            <a href={profileInfo.resumeUrl} download className="hack-btn">BOOT_STATION</a>
          </div>
          <div className="navlinks">
            <a href="#ops">[ PAYLOADS ]</a>
            <a href="#clearance">[ CLEARANCE ]</a>
            <a href="#disclosures">[ DISCLOSURES ]</a>
            <a href="#terminal">[ SHELL ]</a>
            <Link to="/all">[ FULL_PROFILE ]</Link>
          </div>
        </nav>

        {/* Hero */}
        <header className="hero">
          <div className="hero__squares"><i /><i /><i /></div>
          <div className="hero__badge">EC-COUNCIL · CEH CERTIFIED</div>
          <h1 className="hero__title">I BREAK <span className="hl">THINGS</span><br />ON PURPOSE</h1>
          <p className="hero__tag">// sujeet kansal</p>
          <p className="hero__sub">Security research, web exploitation, and the tooling I got tired of running by hand.</p>
          <div className="hero__cta">
            <a href="#ops" className="hack-btn">VIEW_OPS ▸</a>
            <a href={profileInfo.github} target="_blank" rel="noopener noreferrer" className="hack-btn hack-btn--ghost">GITHUB</a>
          </div>
        </header>

        {/* Terminal (above the ops grid) */}
        <section id="terminal" className="sec">
          <div className="sec__head"><span>&gt; TERMINAL</span><span className="cmd">/bin/breaker-shell</span></div>
          <HackTerminal />
        </section>

        {/* Ops / projects */}
        <section id="ops" className="sec">
          <div className="sec__head"><span>&gt; SECURITY_OPS</span><span className="cmd">nmap -sV ./ops [{cyber.length}]</span></div>
          <div className="cardgrid">
            {cyber.map((p: Project, i) => (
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

        {/* Service record — only the roles where the security work is the point */}
        <section id="service" className="sec">
          <div className="sec__head"><span>&gt; SERVICE_RECORD</span><span className="cmd">cat ./ops/history</span></div>
          <div className="svc">
            {securityExperiences.map((e) => (
              <article key={e.company + e.period} className="svc__row">
                <div className="svc__hd">
                  <span className="svc__role">{e.role}</span>
                  <span className="svc__when">{e.period}</span>
                </div>
                <div className="svc__co">
                  {e.companyUrl
                    ? <a href={e.companyUrl} target="_blank" rel="noopener noreferrer">{e.company}</a>
                    : e.company}
                  <span> // {e.location}</span>
                </div>
                <ul>
                  {e.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Clearance — the security certifications only */}
        <section id="clearance" className="sec">
          <div className="sec__head"><span>&gt; CLEARANCE</span><span className="cmd">ls -l ./certs/security</span></div>
          <div className="clr">
            {securityCertifications.map((c) => {
              const href = c.certificateUrl || c.badgeUrl;
              const Tag = href ? 'a' : 'div';
              return (
                <Tag
                  key={c.title + c.period}
                  className="clr__row"
                  {...(href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="clr__tick">[✓]</span>
                  <span className="clr__body">
                    <span className="clr__title">{c.title}</span>
                    <span className="clr__meta">{c.issuer} &middot; {c.period}</span>
                    {c.credentialId && <span className="clr__id">ID {c.credentialId}</span>}
                  </span>
                  {href && <span className="clr__go">↗</span>}
                </Tag>
              );
            })}
          </div>
        </section>

        {/* Disclosures */}
        <section id="disclosures" className="sec">
          <div className="sec__head"><span>&gt; DISCLOSURES</span><span className="cmd">cat ./responsible.log</span></div>
          <div className="disc">
            {DISCLOSURES.map((d, i) => (
              <div key={i} className="disc__row">
                <span className="disc__what">{d.what}</span>
                <span className={`disc__status ${d.status.includes('PATCH') ? 'patched' : 'disclosed'}`}>{d.status}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Arcade */}
        <section id="arcade" className="sec">
          <div className="sec__head"><span>&gt; ARCADE</span><span className="cmd">./games --offline-mode</span></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 26, alignItems: 'start' }}>
            <Emberwing />
            <OutbackRun />
          </div>
        </section>

        {/* Footer */}
        <footer className="foot">
          <div className="foot__soc">
            {/* All three drawn on the same 16x16 pixel grid so the row reads as a
                set — whole-unit rects only, which is what keeps them crisp. */}
            <a href={profileInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <svg viewBox="0 0 16 16" width="22" height="22" shapeRendering="crispEdges" fill="currentColor">
                <rect x="3" y="0" width="1" height="1" /><rect x="12" y="0" width="1" height="1" />
                <rect x="3" y="1" width="2" height="1" /><rect x="11" y="1" width="2" height="1" />
                <rect x="3" y="2" width="3" height="1" /><rect x="10" y="2" width="3" height="1" />
                <rect x="3" y="3" width="10" height="1" />
                <rect x="2" y="4" width="12" height="6" />
                <rect x="3" y="10" width="10" height="1" />
                <rect x="4" y="11" width="8" height="1" />
                <rect x="4" y="5" width="2" height="2" fill="var(--peach)" />
                <rect x="10" y="5" width="2" height="2" fill="var(--peach)" />
                <rect x="7" y="8" width="2" height="1" fill="var(--peach)" />
                <rect x="4" y="12" width="2" height="3" /><rect x="10" y="12" width="2" height="3" />
                <rect x="13" y="9" width="2" height="1" /><rect x="14" y="10" width="2" height="3" />
              </svg>
            </a>
            <a href={profileInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 16 16" width="22" height="22" shapeRendering="crispEdges">
                <rect width="16" height="16" fill="currentColor" />
                <rect x="3" y="2" width="2" height="2" fill="var(--peach)" />
                <rect x="3" y="6" width="2" height="8" fill="var(--peach)" />
                <rect x="7" y="6" width="2" height="8" fill="var(--peach)" />
                <rect x="9" y="6" width="3" height="2" fill="var(--peach)" />
                <rect x="11" y="8" width="2" height="6" fill="var(--peach)" />
              </svg>
            </a>
            <a href={`mailto:${profileInfo.email}`} aria-label="Email">
              <svg viewBox="0 0 16 16" width="22" height="22" shapeRendering="crispEdges" fill="currentColor">
                <rect x="1" y="3" width="14" height="10" />
                <rect x="3" y="5" width="10" height="6" fill="var(--peach)" />
                <rect x="3" y="5" width="10" height="1" />
                <rect x="4" y="6" width="8" height="1" />
                <rect x="5" y="7" width="6" height="1" />
                <rect x="6" y="8" width="4" height="1" />
                <rect x="7" y="9" width="2" height="1" />
              </svg>
            </a>
          </div>
          <div className="foot__pgp">PGP 9F2C 41A0 77DD E310</div>
          <div className="foot__ver">VER: 80.S.WAVE · © {new Date().getFullYear()}</div>
        </footer>
      </div>

      <ModeSwitch current="hack" />
    </div>
  );
}
