import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { profileInfo, projects, Project, experiences, education, achievements, engineeringCertifications } from '../data/portfolioData';
import ModeSwitch from './ModeSwitch';
import CarRace from './games/CarRace';
import DevBoot from './DevBoot';
import { prefersReducedMotion } from '../hooks/useBoot';
import './dev.css';

const HEADLINE = 'I build full-stack, secure products — end to end.';

const CATEGORY_LABELS: Record<string, string> = {
  client: 'Client work',
  personal: 'Personal',
  'ai-ml': 'AI / ML',
  hackathon: 'Hackathon',
};
const VISIBLE_COUNT = 6;

// Voxel portrait pair. Base shows normally; the glitched "breaker" version shows
// only under the cursor spotlight, so both must share identical framing.
const BASE_IMG = '/dev_hero_base.jpg';
const REVEAL_IMG = '/dev_hero_reveal.jpg';

// Live code-glitch field. The glyphs baked into the reveal image only sit around
// the figure, so this layer repeats the same effect across the whole hero — same
// cursor spotlight, so the two read as one. Scatter is a deterministic jittered
// grid, which keeps coverage even instead of clumping.
const TOKENS = ['DATA_ERR', 'ERROR', 'SEGFAULT', 'OVERFLOW', 'NULL', 'TRACE',
  '0x0F', '0xA4', '0xFF', '0xDEAD', '0011', '1010', '0110', '</>', '&', '|', '::', '.', '/*'];
const COLS = 13;
const ROWS = 9;
const CODE_GLYPHS = Array.from({ length: COLS * ROWS }, (_, i) => {
  const rand = (n: number) => {
    const s = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
    return s - Math.floor(s);
  };
  return {
    t: TOKENS[Math.floor(rand(1) * TOKENS.length)],
    x: ((i % COLS) + 0.5 + (rand(2) - 0.5) * 0.9) * (100 / COLS),
    y: (Math.floor(i / COLS) + 0.5 + (rand(3) - 0.5) * 0.9) * (100 / ROWS),
    s: 11 + rand(4) * 15,
    o: 0.55 + rand(5) * 0.45,
    d: rand(6) * 3.4,
  };
});

export default function DevMode() {
  const [menuOpen, setMenuOpen] = useState(false);
  // the build has to pass before the site is handed over
  const [booted, setBooted] = useState(prefersReducedMotion);
  // The spotlight is invisible until the cursor is actually over the hero, so a
  // nudge sits there until the visitor moves once — then it retires for good.
  const [hintSeen, setHintSeen] = useState(false);
  const heroRef = useRef<HTMLDivElement | null>(null);
  const [category, setCategory] = useState<'all' | Project['category']>('all');
  const [showAll, setShowAll] = useState(false);

  const devProjects = projects.filter((p) => p.category !== 'security-iot');
  const featuredProjects = devProjects.filter((p) => p.featured);
  const categories = Array.from(new Set(devProjects.map((p) => p.category)));
  const filteredProjects = category === 'all' ? devProjects : devProjects.filter((p) => p.category === category);
  const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, VISIBLE_COUNT);

  // Spotlight reveal follows the cursor over the hero.
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    let nudged = false;
    const move = (e: MouseEvent) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', `${e.clientX - r.left}px`);
      hero.style.setProperty('--my', `${e.clientY - r.top}px`);
      if (!nudged) { nudged = true; setHintSeen(true); }
    };
    const leave = () => { hero.style.setProperty('--mx', '-999px'); hero.style.setProperty('--my', '-999px'); };
    hero.addEventListener('mousemove', move);
    hero.addEventListener('mouseleave', leave);
    return () => { hero.removeEventListener('mousemove', move); hero.removeEventListener('mouseleave', leave); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <div className={`m-dev ${booted ? 'is-ready' : ''}`}>
      {/* Preloader: build log, then the accent curtain lifts */}
      {!booted && <DevBoot onDone={() => setBooted(true)} />}
      <div className={`dev-splash ${booted ? 'go' : ''}`}>
        <div className="dev-splash__row dev-splash__row--t">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="dev-splash__box" />)}</div>
        <div className="dev-splash__row dev-splash__row--b">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="dev-splash__box" />)}</div>
      </div>

      {/* Nav */}
      <div className="devnav">
        <Link to="/" className="devnav__logo"><img src="/sujeet_avatar.png" alt="" className="devnav__mark" /><span className="devnav__word">SK<span style={{ color: 'var(--accent)' }}>.</span></span></Link>
        <button className={`burger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen((v) => !v)} aria-label="Menu">
          <span className="bar" /><span className="bar" />
        </button>
      </div>

      <div className={`menu ${menuOpen ? 'open' : ''}`}>
        <nav>
          <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <a href="#track" onClick={() => setMenuOpen(false)}>Track record</a>
          <Link to="/hack" onClick={() => setMenuOpen(false)}>Breaker mode</Link>
          <Link to="/all" onClick={() => setMenuOpen(false)}>Full profile</Link>
        </nav>
        <div className="menu__contact">
          <a className="mail" href={`mailto:${profileInfo.email}`}>{profileInfo.email}</a>
          <div className="menu__socials">
            <a href={profileInfo.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={profileInfo.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>

      {/* Hero */}
      <main className="devhero" ref={heroRef}>
        <div className="devhero__big"><h2>BUILDER</h2></div>
        <div className="devhero__photo" style={{ backgroundImage: `url('${BASE_IMG}')` }} />
        <div className="devhero__reveal" style={{ backgroundImage: `url('${REVEAL_IMG}')` }} />
        <div className="devhero__code" aria-hidden="true">
          {CODE_GLYPHS.map((g, i) => (
            <span
              key={i}
              style={{ left: `${g.x}%`, top: `${g.y}%`, fontSize: `${g.s}px`, animationDelay: `${g.d}s`, '--o': g.o } as React.CSSProperties}
            >
              {g.t}
            </span>
          ))}
        </div>
        <div className="devhero__content">
          <h1 className="devhero__headline">
            {HEADLINE.split(' ').map((w, i) => (
              <span key={i} className="word" style={{ animationDelay: `${1 + i * 0.05}s` }}>{w}</span>
            ))}
          </h1>
          <a href="#work" className="devhero__cta">
            <button className="dev-pill"><span className="t">See the work</span><span className="c">→</span></button>
          </a>
        </div>
        <div className={`devhero__hint ${hintSeen ? 'is-gone' : ''}`} aria-hidden="true">
          <span className="devhero__hintring" />
          move your cursor over the portrait
        </div>
      </main>

      {/* Work */}
      <section id="work" className="devwork">
        <div className="devwork__inner">
          <div className="devwork__head">
            <h2>Featured work</h2>
            <span>{featuredProjects.length} handpicked builds</span>
          </div>
          <div className="devgrid devgrid--featured">
            {featuredProjects.map((p: Project) => (
              <a key={p.id} className="dev-card dev-card--featured" href={p.liveUrl || p.githubUrl || '#'} target="_blank" rel="noopener noreferrer">
                <span className="dev-card__cat">{CATEGORY_LABELS[p.category] || p.category}</span>
                <span className="dev-card__title">{p.title}</span>
                <span className="dev-card__desc">{p.description}</span>
                <span className="dev-card__tags">
                  {p.techStack.slice(0, 5).map((t) => <span key={t} className="dev-card__tag">{t}</span>)}
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="devwork__inner" style={{ marginTop: 48 }}>
          <div className="devwork__head">
            <h2>Selected builds</h2>
            <select
              className="devwork__select"
              value={category}
              onChange={(e) => { setCategory(e.target.value as typeof category); setShowAll(false); }}
              aria-label="Filter projects by category"
            >
              <option value="all">All ({devProjects.length})</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {CATEGORY_LABELS[c] || c} ({devProjects.filter((p) => p.category === c).length})
                </option>
              ))}
            </select>
          </div>
          <div className="devgrid">
            {displayedProjects.map((p: Project) => (
              <a key={p.id} className="dev-card" href={p.liveUrl || p.githubUrl || '#'} target="_blank" rel="noopener noreferrer">
                <span className="dev-card__cat">{CATEGORY_LABELS[p.category] || p.category}</span>
                <span className="dev-card__title">{p.title}</span>
                <span className="dev-card__desc">{p.description}</span>
                <span className="dev-card__tags">
                  {p.techStack.slice(0, 5).map((t) => <span key={t} className="dev-card__tag">{t}</span>)}
                </span>
              </a>
            ))}
          </div>
          {filteredProjects.length > VISIBLE_COUNT && (
            <button className="devwork__more" onClick={() => setShowAll((v) => !v)}>
              {showAll ? 'Show less' : `Show all ${filteredProjects.length}`}
            </button>
          )}
        </div>
        <div id="track" className="devwork__inner" style={{ marginTop: 48 }}>
          <div className="devwork__head">
            <h2>Track record</h2>
            <span>{experiences.length} roles · shipping since Dec 2025</span>
          </div>
          <div className="devexp">
            {experiences.map((e) => (
              <article key={e.company + e.period} className="dev-exp">
                <div className="dev-exp__top">
                  <span className="dev-exp__role">{e.role}</span>
                  <span className="dev-exp__when">{e.period}</span>
                </div>
                <div className="dev-exp__co">
                  {e.companyUrl
                    ? <a href={e.companyUrl} target="_blank" rel="noopener noreferrer">{e.company}</a>
                    : e.company}
                  <span>· {e.location}</span>
                </div>
                <ul>
                  {e.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="devwork__inner" style={{ marginTop: 48 }}>
          <div className="devwork__head">
            <h2>Foundations</h2>
            <span>degree · {engineeringCertifications.length} engineering certifications</span>
          </div>
          <div className="devfound">
            <article className="dev-edu">
              <span className="dev-card__cat">Education</span>
              <h3>{education.college.degree}</h3>
              <p className="dev-edu__inst">{education.college.institution} · {education.college.location}</p>
              <p className="dev-edu__facts">
                {education.college.period} &nbsp;·&nbsp; SGPA <b>{education.college.sgpa}</b> &nbsp;·&nbsp; {education.college.specialization}
              </p>
              <div className="dev-edu__ach">
                {achievements.map((a) => (
                  <div key={a.title}>
                    <strong>{a.title}</strong>
                    <span>{a.detail}</span>
                  </div>
                ))}
              </div>
            </article>
            <div className="dev-certs">
              <span className="dev-card__cat">Certifications</span>
              <ul>
                {engineeringCertifications.map((c) => {
                  const href = c.certificateUrl || c.badgeUrl;
                  return (
                    <li key={c.title + c.period}>
                      {href
                        ? <a href={href} target="_blank" rel="noopener noreferrer">{c.title} <i>↗</i></a>
                        : <span>{c.title}</span>}
                      <em>{c.issuer} · {c.period}{c.score ? ` · ${c.score}` : ''}</em>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="devwork__inner" style={{ marginTop: 48 }}>
          <div className="devwork__head"><h2>Coffee break</h2><span>take the wheel — ← → or tap sides to dodge</span></div>
          <div style={{ maxWidth: 320, margin: '0 auto', color: '#111' }}><CarRace /></div>
        </div>
        <div className="devfoot" style={{ marginTop: 40 }}>© {new Date().getFullYear()} Sujeet Kansal · Builder mode</div>
      </section>

      <ModeSwitch current="dev" />
    </div>
  );
}
