import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { profileInfo, projects, Project } from '../data/portfolioData';
import ModeSwitch from './ModeSwitch';
import CarRace from './games/CarRace';
import DevBoot from './DevBoot';
import { prefersReducedMotion } from '../hooks/useBoot';
import './dev.css';

const HEADLINE = 'I build full-stack, secure products — end to end.';

// PLACEHOLDER assets (Vision Reveal template demo) — replace with your own AI-generated
// base + "fire" reveal images. Base shows normally; reveal shows under the cursor spotlight.
const BASE_IMG = 'https://soft-zoom-63098134.figma.site/_assets/v11/5c9f982199fde1d9b85a20e5396f0fa7bacaf9a3.png?w=2560';
const REVEAL_IMG = 'https://soft-zoom-63098134.figma.site/_assets/v11/6be2165e31648955b4e071f4cf2a50bc572b9bfd.png?w=1536';

export default function DevMode() {
  const [menuOpen, setMenuOpen] = useState(false);
  // the build has to pass before the site is handed over
  const [booted, setBooted] = useState(prefersReducedMotion);
  const heroRef = useRef<HTMLDivElement | null>(null);

  const devProjects = projects.filter((p) => p.category !== 'security-iot');

  // Spotlight reveal follows the cursor over the hero.
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const move = (e: MouseEvent) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', `${e.clientX - r.left}px`);
      hero.style.setProperty('--my', `${e.clientY - r.top}px`);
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
        <Link to="/" className="devnav__logo">SK<span style={{ color: 'var(--accent)' }}>.</span></Link>
        <button className={`burger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen((v) => !v)} aria-label="Menu">
          <span className="bar" /><span className="bar" />
        </button>
      </div>

      <div className={`menu ${menuOpen ? 'open' : ''}`}>
        <nav>
          <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <Link to="/hack" onClick={() => setMenuOpen(false)}>Breaker mode</Link>
          <Link to="/all" onClick={() => setMenuOpen(false)}>Full profile</Link>
        </nav>
        <div className="menu__contact">
          <a className="mail" href={`mailto:${profileInfo.email}`}>{profileInfo.email}</a>
          <div className="menu__socials">
            <a href={profileInfo.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={profileInfo.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={profileInfo.mainSite} target="_blank" rel="noopener noreferrer">BizFlows</a>
          </div>
        </div>
      </div>

      {/* Hero */}
      <main className="devhero" ref={heroRef}>
        <div className="devhero__big"><h2>BUILDER</h2></div>
        <div className="devhero__photo" style={{ backgroundImage: `url('${BASE_IMG}')` }} />
        <div className="devhero__reveal" style={{ backgroundImage: `url('${REVEAL_IMG}')` }} />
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
      </main>

      {/* Work */}
      <section id="work" className="devwork">
        <div className="devwork__inner">
          <div className="devwork__head">
            <h2>Selected builds</h2>
            <span>full-stack · AI · client SaaS</span>
          </div>
          <div className="devgrid">
            {devProjects.map((p: Project) => (
              <a key={p.id} className="dev-card" href={p.liveUrl || p.githubUrl || '#'} target="_blank" rel="noopener noreferrer">
                <span className="dev-card__cat">{p.category === 'ai-ml' ? 'AI / ML' : p.category}</span>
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
          <div className="devwork__head"><h2>Coffee break</h2><span>take the wheel — ← → or tap sides to dodge</span></div>
          <div style={{ maxWidth: 320, margin: '0 auto', color: '#111' }}><CarRace /></div>
        </div>
        <div className="devfoot" style={{ marginTop: 40 }}>© {new Date().getFullYear()} Sujeet Kansal · Builder mode</div>
      </section>

      <ModeSwitch current="dev" />
    </div>
  );
}
