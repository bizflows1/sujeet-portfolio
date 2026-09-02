import { useState } from 'react';
import { Link } from 'react-router-dom';
import { profileInfo } from '../data/portfolioData';
import './gate.css';

export default function Gate() {
  const [showPhoto, setShowPhoto] = useState(false);
  let last: string | null = null;
  try { last = localStorage.getItem('sk-mode'); } catch { /* */ }
  const lastLabel = last === 'dev' ? 'Builder' : last === 'hack' ? 'Breaker' : last === 'all' ? 'Both' : null;
  const lastPath = last ? `/${last}` : null;

  return (
    <div className="gate">
      <div className="gate__banner">*** THIS SITE IS BEST VIEWED AT 800x600 IN NETSCAPE NAVIGATOR 4.0 ***</div>

      <div className="gate__page">
        <div className="gate__title">
          <h1>SUJEET KANSAL's Home Page</h1>
          <p>Welcome to my personal webpage on the World Wide Web!</p>
        </div>

        <hr />

        <div className="gate__intro">
          <div className="gate__photo" onClick={() => setShowPhoto((v) => !v)} title="click me">
            {showPhoto ? (
              <img src="/sujeet_photo.jpg" alt="Sujeet Kansal" />
            ) : (
              <>
                <svg className="gate__brokenico" viewBox="0 0 52 60" shapeRendering="crispEdges" aria-hidden="true">
                  {/* page with folded corner */}
                  <path d="M12 6 H34 L42 14 V52 H12 Z" fill="#ffffff" stroke="#8f8f8f" strokeWidth="2" />
                  <path d="M34 6 L34 14 L42 14 Z" fill="#e3e3e3" stroke="#8f8f8f" strokeWidth="2" />
                  {/* blue picture */}
                  <rect x="16" y="22" width="21" height="24" fill="#aecbec" />
                  {/* cloud */}
                  <rect x="19" y="28" width="10" height="4" fill="#eff5fc" />
                  <rect x="22" y="26" width="7" height="4" fill="#eff5fc" />
                  {/* green hill */}
                  <path d="M16 46 L22 36 L27 41 L31 37 L37 44 L37 46 Z" fill="#74bf6a" />
                  {/* torn right edge */}
                  <path d="M37 22 L32 27 L37 32 L32 37 L37 42 Z" fill="#ffffff" />
                </svg>
                <span className="gate__photolabel">photo of me (add later)</span>
                <span className="gate__photohint">…click to load — see who I am &rarr;</span>
              </>
            )}
          </div>
          <div className="gate__introtext">
            <p>
              Hi. My name is <b>Sujeet Kansal</b>. I am a B.Tech Computer Science student at
              Bennett University since <b>2023</b> (Cybersecurity specialisation). I know C++,
              Python, Java and some other things. This page is about my projects and my resume.
            </p>
            <p>
              I have not updated this page since <b>2004</b>. Which is impressive, since I was
              born on <b>07-11-2005</b>. Sorry for the inconvenience. Please sign my guestbook.
              {showPhoto && <i>(nice, you clicked the photo — it works!)</i>}
            </p>
          </div>
        </div>

        <hr />

        <div className="gate__choose">
          <h2>Please choose which version of me you would like to see:</h2>
          <p className="note">(the third one is not recommended)</p>
          <div className="gate__btns">
            <Link to="/dev" className="gate__btn">BUILDER</Link>
            <Link to="/hack" className="gate__btn">BREAKER</Link>
            <Link to="/all" className="gate__btn gate__btn--danger">BOTH (EVERYTHING)</Link>
          </div>
          <div className="gate__resume"><a href={profileInfo.resumeUrl} download>or just give me the resume (PDF)</a></div>
          {lastPath && lastLabel && (
            <div className="gate__resume">↵ or resume as <Link to={lastPath}>{lastLabel}</Link></div>
          )}
        </div>

        <hr className="gate__hr--tight" />

        <div className="gate__foot">
          <span>Last modified: 12 Nov 2004</span>
          <span className="gate__counter">000173</span>
          <span>visitors since 1999</span>
        </div>
        <div className="gate__links">
          <a href={`mailto:${profileInfo.email}`}>e-mail me</a>&nbsp; |&nbsp;
          <a href="/all">guestbook</a>&nbsp; |&nbsp;
          <a href={profileInfo.github} target="_blank" rel="noopener noreferrer">my links</a>&nbsp; |&nbsp;
          <a className="visited" href={profileInfo.mainSite} target="_blank" rel="noopener noreferrer">webring</a>
        </div>
        <div className="gate__uc">*** UNDER CONSTRUCTION ***</div>
      </div>
    </div>
  );
}
