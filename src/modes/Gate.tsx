import { Link } from 'react-router-dom';
import { profileInfo } from '../data/portfolioData';
import './gate.css';

const OPTIONS = [
  { to: '/dev', c: 'dev', name: 'Builder', desc: 'full-stack engineering · shipped products' },
  { to: '/hack', c: 'hack', name: 'Breaker', desc: 'security, red-team & CEH work' },
  { to: '/all', c: 'all', name: 'Both', desc: 'the complete picture — recruiter view' },
];

export default function Gate() {
  let last: string | null = null;
  try { last = localStorage.getItem('sk-mode'); } catch { /* ignore */ }
  const lastPath = last ? `/${last === 'all' ? 'all' : last}` : null;
  const lastLabel = last === 'dev' ? 'Builder' : last === 'hack' ? 'Breaker' : last === 'all' ? 'Both' : null;

  return (
    <div className="gate">
      <div className="gate__top">
        <div className="gate__brand">/ <b>Sujeet Kansal</b></div>
        <div className="gate__meta">portfolio · v2</div>
      </div>

      <div className="gate__center">
        <div className="gate__eyebrow">Select a view<span className="gate__cursor" /></div>
        <h1 className="gate__q">How do you want<br />to <b>see my work?</b></h1>

        <div className="gate__opts">
          {OPTIONS.map((o, i) => (
            <Link key={o.to} to={o.to} className="gate__opt" data-c={o.c}>
              <span className="k">0{i + 1}</span>
              <span>
                <span className="name">{o.name}</span>
                <span className="desc">{o.desc}</span>
              </span>
              <span className="go">→</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="gate__foot">
        <Link to="/all" className="gate__skip">Recruiter? Skip straight to the overview →</Link>
        {lastPath && lastLabel && (
          <div className="gate__resume">↵ resume as <Link to={lastPath}>{lastLabel}</Link></div>
        )}
        <div className="gate__meta">{profileInfo.email}</div>
      </div>
    </div>
  );
}
