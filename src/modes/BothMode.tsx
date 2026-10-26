import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { profileInfo, projects, Project, experiences, certifications, education, achievements } from '../data/portfolioData';
import ModeSwitch from './ModeSwitch';
import UfoShooter from './games/UfoShooter';
import BothBoot from './BothBoot';
import { prefersReducedMotion } from '../hooks/useBoot';
import './both.css';

const TYPE_TEXT = "Glad you stopped in. I build products, then I try to break them. So — what are we building?";

const CATEGORY_LABELS: Record<string, string> = {
  client: 'Client work',
  personal: 'Personal',
  'ai-ml': 'AI / ML',
  hackathon: 'Hackathon',
  'security-iot': 'Security',
};
const VISIBLE_COUNT = 9;

// Scrubbed by horizontal mouse movement, not played — so it is encoded all-intra
// (every frame a keyframe), otherwise each seek decodes from the last keyframe
// and the scrub feels like mud.
const HERO_VIDEO = '/both_hero.mp4';
const SENSITIVITY = 0.8;

export default function BothMode() {
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);
  // The hero only reacts once the mouse actually travels, so the nudge stays put
  // until it does — then retires, since it has done its job.
  const [hintSeen, setHintSeen] = useState(false);
  // system has to come online before the page is handed over
  const [booted, setBooted] = useState(prefersReducedMotion);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [category, setCategory] = useState<'all' | Project['category']>('all');
  const [showAll, setShowAll] = useState(false);

  const projectCategories = Array.from(new Set(projects.map((p) => p.category)));
  const filteredProjects = category === 'all' ? projects : projects.filter((p) => p.category === category);
  const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, VISIBLE_COUNT);

  // Mainframe hero: scrub the video with horizontal mouse movement.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let prevX: number | null = null;
    let target = 0;
    let seeking = false;
    let nudged = false;
    const doSeek = () => {
      if (!video.duration || Number.isNaN(video.duration)) return;
      if (Math.abs(video.currentTime - target) < 0.01) { seeking = false; return; }
      seeking = true;
      video.currentTime = target;
    };
    const onMove = (e: MouseEvent) => {
      if (prevX === null) { prevX = e.clientX; return; }
      if (!nudged && Math.abs(e.clientX - prevX) > 2) { nudged = true; setHintSeen(true); }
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
          <img src="/sujeet_avatar.png" alt="" className="bnav__mark" />
          Sujeet Kansal
        </Link>
        <div className="bnav__links">
          <a href="#work">Work</a>
          <Link to="/dev">Builder</Link>
          <a href="#experience">Experience</a>
          <a href="#credentials">Credentials</a>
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
        <div className={`bhero__hint ${hintSeen ? 'is-gone' : ''}`} aria-hidden="true">move your mouse horizontally ⟷</div>
      </section>

      <section id="experience" className="bwork">
        <div className="wrap">
          <div className="bwork__head">
            <h2>Experience</h2>
            <span>{experiences.length} roles · internships &amp; client engagements</span>
          </div>
          <div className="bexp">
            {experiences.map((e) => (
              <article key={e.company + e.period} className="bexp__row">
                <div className="bexp__when">{e.period}</div>
                <div className="bexp__what">
                  <h3>{e.role}</h3>
                  <div className="bexp__co">
                    {e.companyUrl
                      ? <a href={e.companyUrl} target="_blank" rel="noopener noreferrer">{e.company}</a>
                      : e.company}
                    <span className="bexp__loc">{e.location}</span>
                  </div>
                  <ul>
                    {e.highlights.map((h) => <li key={h}>{h}</li>)}
                  </ul>
                  {e.certificateUrl && (
                    <a className="bexp__cert" href={e.certificateUrl} target="_blank" rel="noopener noreferrer">
                      Certificate ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="bwork">
        <div className="wrap">
          <div className="bwork__head">
            <h2>Everything</h2>
            <select
              className="bwork__select"
              value={category}
              onChange={(e) => { setCategory(e.target.value as typeof category); setShowAll(false); }}
              aria-label="Filter projects by category"
            >
              <option value="all">All {projects.length} projects</option>
              {projectCategories.map((c) => (
                <option key={c} value={c}>
                  {CATEGORY_LABELS[c] || c} ({projects.filter((p) => p.category === c).length})
                </option>
              ))}
            </select>
          </div>
          <div className="bgrid">
            {displayedProjects.map((p: Project) => (
              <a key={p.id} className="b-card" href={p.liveUrl || p.githubUrl || '#'} target="_blank" rel="noopener noreferrer">
                <span className="b-card__cat">{CATEGORY_LABELS[p.category] || p.category}</span>
                <span className="b-card__title">{p.title}</span>
                <span className="b-card__sub">{p.subtitle}</span>
                <span className="b-card__tags">
                  {p.techStack.slice(0, 4).map((t) => <span key={t} className="b-card__tag">{t}</span>)}
                </span>
              </a>
            ))}
          </div>
          {filteredProjects.length > VISIBLE_COUNT && (
            <button className="bwork__more" onClick={() => setShowAll((v) => !v)}>
              {showAll ? 'Show less' : `Show all ${filteredProjects.length}`}
            </button>
          )}
        </div>
      </section>

      <section id="credentials" className="bwork">
        <div className="wrap">
          <div className="bwork__head">
            <h2>Credentials</h2>
            <span>{certifications.length} certifications · CEH · Cisco · NPTEL · IBM</span>
          </div>
          <div className="bcert">
            {certifications.map((c) => {
              const href = c.certificateUrl || c.badgeUrl;
              const Tag = href ? 'a' : 'div';
              return (
                <Tag
                  key={c.title + c.period}
                  className="bcert__row"
                  {...(href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="bcert__title">{c.title}</span>
                  <span className="bcert__meta">
                    {c.issuer} · {c.period}
                    {c.score && <> · <b>{c.score}</b></>}
                  </span>
                  {c.credentialId && <span className="bcert__id">{c.credentialId}</span>}
                  {href && <span className="bcert__go">↗</span>}
                </Tag>
              );
            })}
          </div>
        </div>
      </section>

      <section id="education" className="bwork">
        <div className="wrap">
          <div className="bwork__head">
            <h2>Education</h2>
            <span>{education.college.specialization} specialisation</span>
          </div>
          <div className="bedu">
            <div className="bedu__main">
              <h3>{education.college.degree}</h3>
              <div className="bedu__inst">{education.college.institution} · {education.college.location}</div>
              <div className="bedu__facts">
                <span><b>{education.college.period}</b> </span>
                <span>SGPA <b>{education.college.sgpa}</b></span>
                <span>{education.college.status}</span>
              </div>
              <div className="bedu__schools">
                {education.schools.map((s) => (
                  <div key={s.name} className="bedu__school">
                    <span>{s.name}</span>
                    <span>{s.location}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bedu__side">
              <h4>Achievements</h4>
              {achievements.map((a) => (
                <div key={a.title} className="bedu__ach">
                  <strong>{a.title}</strong>
                  <p>{a.detail}</p>
                </div>
              ))}
            </div>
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
            </div>
            <span style={{ color: 'var(--dim)', fontSize: 13 }}>© {new Date().getFullYear()} Sujeet Kansal</span>
          </div>
        </div>
      </footer>

      <ModeSwitch current="all" />
    </div>
  );
}
