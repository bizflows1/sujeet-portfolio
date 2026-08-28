import { useState } from 'react';
import { Link } from 'react-router-dom';
import SlidePuzzle from './games/SlidePuzzle';
import './notfound.css';

// PLACEHOLDER asset (TinyTrails template demo) — replace with your own AI-generated mascot video.
const MASCOT_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260713_234424_b1332b69-2e69-4302-8dbc-40f86846afbd.mp4';

export default function NotFound() {
  const [showGame, setShowGame] = useState(false);
  return (
    <div className="m-404">
      <div className="m-404__big"><span>404</span></div>

      <nav className="m-404__nav">
        <Link to="/" className="m-404__logo">
          <span className="dots"><i /><i /><i /><i /></span> Sujeet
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
          Oops, something went wrong!
          <b>This page does not exist.</b>
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/" className="m-404__home">← Go back home</Link>
          <button className="m-404__home" style={{ background: 'transparent', border: '2px solid #fff' }} onClick={() => setShowGame(true)}>🎮 bored? play</button>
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
