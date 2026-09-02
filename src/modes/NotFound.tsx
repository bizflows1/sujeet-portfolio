import { useState } from 'react';
import { Link } from 'react-router-dom';
import SlidePuzzle from './games/SlidePuzzle';
import './notfound.css';

// The 404 mascot: a moth, after the first real computer bug. Square, pure-white
// background (the CSS multiply-blends it away) and ping-pong looped.
const MASCOT_VIDEO = '/moth_404.mp4';

export default function NotFound() {
  const [showGame, setShowGame] = useState(false);
  return (
    <div className="m-404">
      <div className="m-404__big"><span>404</span></div>

      <nav className="m-404__nav">
        <Link to="/" className="m-404__logo">
          <img src="/sujeet_avatar.png" alt="" className="m-404__mark" /> Sujeet
        </Link>
        <div className="m-404__pills">
          <Link to="/dev">Builder</Link>
          <Link to="/hack">Breaker</Link>
          <Link to="/all">Both</Link>
        </div>
        <Link to="/" className="m-404__menu">☰ Menu</Link>
      </nav>

      <div className="m-404__stage">
        <div className="m-404__mascot">
          <video src={MASCOT_VIDEO} autoPlay loop muted playsInline />
        </div>
        <p className="m-404__msg">
          Meet the world&rsquo;s first computer bug.
          <b>
            In 1947 he flew into Harvard&rsquo;s Mark II and jammed Relay #70. The
            engineers taped him into the logbook &mdash; &ldquo;first actual case of
            bug being found.&rdquo;
          </b>
          <i>He hasn&rsquo;t stopped since. This page is his latest work.</i>
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/" className="m-404__home">← Go back home</Link>
          <button className="m-404__home m-404__home--ghost" onClick={() => setShowGame(true)}>🎮 bored? play</button>
        </div>
      </div>

      {showGame && (
        <div className="m-404__gameov" onClick={() => setShowGame(false)}>
          <div className="m-404__gamebox" onClick={(e) => e.stopPropagation()}>
            <div className="m-404__gamehd"><span>while you're lost — solve this</span><button onClick={() => setShowGame(false)}>✕</button></div>
            <SlidePuzzle />
          </div>
        </div>
      )}
    </div>
  );
}
