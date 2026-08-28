import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { profileInfo, projects, Project } from '../data/portfolioData';
import ModeSwitch from './ModeSwitch';
import './both.css';

const TYPE_TEXT = "Glad you stopped by. I build secure, full-stack products — and break them for fun. Here's everything.";

export default function BothMode() {
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { setTyped(TYPE_TEXT); setDone(true); return; }
    let i = 0;
    const start = setTimeout(function tick() {
      i++;
      setTyped(TYPE_TEXT.slice(0, i));
      if (i >= TYPE_TEXT.length) { setDone(true); return; }
      setTimeout(tick, 34);
    }, 500);
    return () => clearTimeout(start);
  }, []);

  const copyEmail = () => { try { navigator.clipboard.writeText(profileInfo.email); } catch { /* ignore */ } };

  return (
    <div className="m-both">
      <div className="bnav">
        <Link to="/" className="bnav__logo">Sujeet Kansal<span style={{ color: 'var(--dim)' }}>✳</span></Link>
        <div className="bnav__links">
          <a href="#work">Work</a>
          <Link to="/dev">Builder</Link>
          <Link to="/hack">Breaker</Link>
        </div>
        <a href={`mailto:${profileInfo.email}`} className="bnav__cta">Get in touch</a>
      </div>

      <section className="bhero">
        <div className="bhero__grain" />
        <div className="wrap">
          <div className="bhero__inner">
            <div className="bhero__intro">Hi, I'm Sujeet —<br />software engineer &amp; certified ethical hacker.</div>
            <p className="bhero__type">
              {typed}{!done && <span className="bhero__cursor" />}
            </p>
            <div className="bhero__pills">
              <Link to="/dev" className="b-pill">See what I build</Link>
              <Link to="/hack" className="b-pill">See what I break</Link>
              <a href={profileInfo.resumeUrl} download className="b-pill">Résumé</a>
              <button className="b-pill b-pill--out" onClick={copyEmail}>Copy: {profileInfo.email}</button>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="bwork">
        <div className="wrap">
          <div className="bwork__head">
            <h2>Everything</h2>
            <span>{projects.length} projects · client · AI · mobile · security</span>
          </div>
          <div className="bgrid">
            {projects.map((p: Project) => (
              <a key={p.id} className="b-card" href={p.liveUrl || p.githubUrl || '#'} target="_blank" rel="noopener noreferrer">
                <span className="b-card__cat">{p.category === 'ai-ml' ? 'AI / ML' : p.category === 'security-iot' ? 'Security' : p.category}</span>
                <span className="b-card__title">{p.title}</span>
                <span className="b-card__sub">{p.subtitle}</span>
                <span className="b-card__tags">
                  {p.techStack.slice(0, 4).map((t) => <span key={t} className="b-card__tag">{t}</span>)}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="bwork" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="bfoot__big">Let's build something.</div>
          <div className="bfoot">
            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
              <a href={`mailto:${profileInfo.email}`}>{profileInfo.email}</a>
              <a href={profileInfo.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={profileInfo.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={profileInfo.mainSite} target="_blank" rel="noopener noreferrer">BizFlows</a>
            </div>
            <span style={{ color: 'var(--dim)', fontSize: 13 }}>© {new Date().getFullYear()} Sujeet Kansal</span>
          </div>
        </div>
      </footer>

      <ModeSwitch current="all" />
    </div>
  );
}
