import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { profileInfo, projects, Project } from '../data/portfolioData';
import ModeSwitch from './ModeSwitch';
import UfoShooter from './games/UfoShooter';
import BothBoot from './BothBoot';
import { prefersReducedMotion } from '../hooks/useBoot';
import './both.css';

const TYPE_TEXT = "Glad you stopped in. I build products, then I try to break them. So — what are we building?";

// PLACEHOLDER asset (Mainframe template demo) — replace with your own AI-generated video.
const HERO_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260530_042513_df96a13b-6155-4f6e-8b93-c9dee66fba08.mp4';
const SENSITIVITY = 0.8;

export default function BothMode() {
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);
  // system has to come online before the page is handed over
  const [booted, setBooted] = useState(prefersReducedMotion);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Mainframe hero: scrub the video with horizontal mouse movement.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let prevX: number | null = null;
    let target = 0;
    let seeking = false;
    const doSeek = () => {
      if (!video.duration || Number.isNaN(video.duration)) return;
      if (Math.abs(video.currentTime - target) < 0.01) { seeking = false; return; }
      seeking = true;
      video.currentTime = target;
    };
    const onMove = (e: MouseEvent) => {
      if (prevX === null) { prevX = e.clientX; return; }
      const delta = e.clientX - prevX;
      prevX = e.clientX;
      const dur = video.duration || 0;
      target = Math.max(0, Math.min(dur, target + (delta / window.innerWidth) * SENSITIVITY * dur));
      if (!seeking) doSeek();
    };
    const onSeeked = () => { doSeek(); };
    window.addEventListener('mousemove', onMove);
    video.addEventListener('seeked', onSeeked);
    return () => { window.removeEventListener('mousemove', onMove); video.removeEventListener('seeked', onSeeked); };
  }, []);

  // typing only starts once the preloader is out of the way, otherwise the
  // line finishes behind the curtain and the visitor never sees it type
  useEffect(() => {
    if (!booted) return;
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
  }, [booted]);

  const copyEmail = () => { try { navigator.clipboard.writeText(profileInfo.email); } catch { /* ignore */ } };

  return (
    <div className="m-both">
      {/* Preloader: the merged build assembles, then the panels split apart */}
      {!booted && <BothBoot onDone={() => setBooted(true)} />}
      <div className={`both-enter ${booted ? 'go' : ''}`} aria-hidden="true"><span /><span /></div>

      <div className="bnav">
        <Link to="/" className="bnav__logo">
          <img src="/sujeet_logo.png" alt="" className="bnav__mark" />
          Sujeet Kansal
        </Link>
        <div className="bnav__links">
          <a href="#work">Work</a>
          <Link to="/dev">Builder</Link>
          <Link to="/hack">Breaker</Link>
        </div>
        <a href={`mailto:${profileInfo.email}`} className="bnav__cta">Get in touch</a>
      </div>

      <section className="bhero">
        {/* Mainframe hero — scrub the video by moving the mouse horizontally */}
        <video className="bhero__video" ref={videoRef} src={HERO_VIDEO} muted playsInline preload="auto" />
        <div className="bhero__scrim" />

        <div className="wrap">
          <div className="bhero__inner">
            <div className="bhero__intro">Hey there, meet the merged build —<br />Sujeet Kansal: shipping engineer &amp; certified ethical hacker, one process.</div>
            <p className="bhero__type">
              {typed}{!done && <span className="bhero__cursor" />}
            </p>
            <div className="bhero__pills">
              <Link to="/dev" className="b-pill">Ship a product</Link>
              <Link to="/hack" className="b-pill">Break a product</Link>
              <a href={profileInfo.resumeUrl} download className="b-pill">Résumé</a>
              <button className="b-pill b-pill--out" onClick={copyEmail}>Reach me: {profileInfo.email} ⧉</button>
            </div>
          </div>
        </div>
        <div className="bhero__hint">move your mouse horizontally ⟷</div>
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

      <section className="bwork" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="bwork__head"><h2>Break time</h2><span>defend the grid — move the mouse, click to shoot</span></div>
          <div style={{ maxWidth: 360, color: '#111' }}><UfoShooter /></div>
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
