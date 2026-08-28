import { useEffect, useRef, useState } from 'react';

const W = 600, H = 180, GY = 150;
type Status = 'ready' | 'playing' | 'over';

export default function DinoRun() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<Status>('ready');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const g = useRef({ y: GY, vy: 0, onG: true, obs: [] as { x: number; w: number; h: number }[], frame: 0, score: 0, speed: 5, status: 'ready' as Status });

  useEffect(() => { try { setBest(Number(localStorage.getItem('sk-dino-best') || 0)); } catch { /* */ } }, []);

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d')!; let raf = 0;
    const reset = () => { const s = g.current; s.y = GY; s.vy = 0; s.onG = true; s.obs = []; s.frame = 0; s.score = 0; s.speed = 5; };
    const jump = () => {
      const s = g.current;
      if (s.status === 'ready') { s.status = 'playing'; setStatus('playing'); s.vy = -10; s.onG = false; }
      else if (s.status === 'playing') { if (s.onG) { s.vy = -10; s.onG = false; } }
      else { reset(); s.status = 'playing'; setStatus('playing'); setScore(0); }
    };
    const end = () => { if (g.current.status !== 'playing') return; g.current.status = 'over'; setStatus('over');
      setBest((b) => { const nb = Math.max(b, g.current.score); try { localStorage.setItem('sk-dino-best', String(nb)); } catch { /* */ } return nb; }); };

    const loop = () => {
      const s = g.current;
      ctx.fillStyle = '#f4f2ee'; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#2b2b2b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, GY + 24); ctx.lineTo(W, GY + 24); ctx.stroke();
      if (s.status === 'playing') {
        s.frame++; s.vy += 0.6; s.y += s.vy;
        if (s.y >= GY) { s.y = GY; s.vy = 0; s.onG = true; }
        s.speed = Math.min(11, 5 + s.frame * 0.002);
        const last = s.obs[s.obs.length - 1];
        if (!last || last.x < W - 180 - Math.random() * 220) s.obs.push({ x: W, w: 14 + Math.random() * 12, h: 24 + Math.random() * 22 });
        s.obs.forEach((o) => { o.x -= s.speed; });
        s.obs = s.obs.filter((o) => o.x + o.w > -4);
        s.score = Math.floor(s.frame / 5); setScore(s.score);
        for (const o of s.obs) {
          if (50 + 20 > o.x && 50 < o.x + o.w && s.y + 24 > GY + 24 - o.h) end();
        }
      }
      // cacti
      ctx.fillStyle = '#2f6b3a';
      s.obs.forEach((o) => ctx.fillRect(o.x, GY + 24 - o.h, o.w, o.h));
      // dino
      ctx.fillStyle = '#2b2b2b'; ctx.fillRect(50, s.y, 20, 24);
      ctx.fillStyle = '#f4f2ee'; ctx.fillRect(64, s.y + 4, 4, 4);
      // score
      ctx.fillStyle = '#2b2b2b'; ctx.font = "16px 'IBM Plex Mono', monospace"; ctx.textAlign = 'right';
      ctx.fillText(String(s.score).padStart(5, '0'), W - 12, 26);
      raf = requestAnimationFrame(loop);
    };
    const onKey = (e: KeyboardEvent) => { if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code)) e.preventDefault(); if (e.code === 'Space' || e.code === 'ArrowUp') jump(); };
    const onPtr = () => { canvas.focus(); jump(); };
    canvas.addEventListener('keydown', onKey); canvas.addEventListener('pointerdown', onPtr);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); canvas.removeEventListener('keydown', onKey); canvas.removeEventListener('pointerdown', onPtr); };
  }, []);

  return (
    <div className="mini-game">
      <div className="mini-game__bar"><span>▸ no-internet.exe</span><span>score {score} · hi {best}</span></div>
      <div className="mini-game__screen">
        <canvas ref={canvasRef} width={W} height={H} tabIndex={0} aria-label="Dinosaur runner game" />
        {status !== 'playing' && (
          <div className="mini-game__ov" onClick={() => canvasRef.current?.dispatchEvent(new Event('pointerdown'))}>
            <b>{status === 'over' ? `GAME OVER · ${score}` : 'DINO RUN'}</b>
            <span>click / SPACE to {status === 'over' ? 'retry' : 'jump'}</span>
          </div>
        )}
      </div>
    </div>
  );
}
