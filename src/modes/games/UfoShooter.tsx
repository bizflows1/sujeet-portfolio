import { useEffect, useRef, useState } from 'react';

const W = 340, H = 440;
type Status = 'ready' | 'playing' | 'over';

export default function UfoShooter() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<Status>('ready');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const g = useRef({
    px: W / 2, bullets: [] as { x: number; y: number }[], ufos: [] as { x: number; y: number }[],
    frame: 0, score: 0, dir: 1, status: 'ready' as Status, stars: [] as { x: number; y: number }[],
  });

  useEffect(() => { try { setBest(Number(localStorage.getItem('sk-ufo-best') || 0)); } catch { /* */ } }, []);

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d')!; let raf = 0;
    const s = g.current;
    s.stars = Array.from({ length: 40 }, () => ({ x: Math.random() * W, y: Math.random() * H }));
    const reset = () => { s.px = W / 2; s.bullets = []; s.ufos = []; s.frame = 0; s.score = 0; s.dir = 1; };
    const start = () => { reset(); s.status = 'playing'; setStatus('playing'); setScore(0); };
    const shoot = () => { if (s.status !== 'playing') { start(); return; } if (s.bullets.length < 5) s.bullets.push({ x: s.px, y: H - 44 }); };
    const end = () => { if (s.status !== 'playing') return; s.status = 'over'; setStatus('over');
      setBest((b) => { const nb = Math.max(b, s.score); try { localStorage.setItem('sk-ufo-best', String(nb)); } catch { /* */ } return nb; }); };
    const spawnRow = () => { const n = 5, gap = W / n; for (let i = 0; i < n; i++) s.ufos.push({ x: gap * i + gap / 2, y: 30 }); };

    const loop = () => {
      ctx.fillStyle = '#0b0b18'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,255,255,.5)'; s.stars.forEach((st) => { st.y = (st.y + (s.status === 'playing' ? 1 : .3)) % H; ctx.fillRect(st.x, st.y, 2, 2); });
      if (s.status === 'playing') {
        s.frame++;
        if (s.ufos.length === 0) spawnRow();
        // move ufos in formation
        let bump = false;
        s.ufos.forEach((u) => { u.x += s.dir * 0.7; if (u.x < 16 || u.x > W - 16) bump = true; });
        if (bump) { s.dir *= -1; s.ufos.forEach((u) => { u.y += 16; }); }
        else if (s.frame % 90 === 0) s.ufos.forEach((u) => { u.y += 8; });
        s.bullets.forEach((b) => { b.y -= 8; }); s.bullets = s.bullets.filter((b) => b.y > -10);
        // collisions
        for (const b of s.bullets) for (const u of s.ufos) {
          if (Math.abs(b.x - u.x) < 16 && Math.abs(b.y - u.y) < 14) { u.y = 9999; b.y = -99; s.score++; setScore(s.score); }
        }
        s.ufos = s.ufos.filter((u) => u.y < 9000);
        for (const u of s.ufos) if (u.y > H - 54) end();
      }
      // ufos
      s.ufos.forEach((u) => {
        ctx.fillStyle = '#ff5cf0'; ctx.fillRect(u.x - 14, u.y - 4, 28, 8); ctx.fillRect(u.x - 8, u.y - 12, 16, 8);
        ctx.fillStyle = '#a8e6cf'; ctx.fillRect(u.x - 10, u.y + 4, 4, 4); ctx.fillRect(u.x + 6, u.y + 4, 4, 4);
      });
      // bullets
      ctx.fillStyle = '#fff'; s.bullets.forEach((b) => ctx.fillRect(b.x - 2, b.y, 4, 10));
      // ship
      ctx.fillStyle = '#5cc8ff'; ctx.beginPath(); ctx.moveTo(s.px, H - 44); ctx.lineTo(s.px - 16, H - 20); ctx.lineTo(s.px + 16, H - 20); ctx.closePath(); ctx.fill();
      // score
      ctx.fillStyle = '#a8e6cf'; ctx.font = "16px 'IBM Plex Mono', monospace"; ctx.textAlign = 'left'; ctx.fillText('kills ' + s.score, 10, 22);
      raf = requestAnimationFrame(loop);
    };
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code)) e.preventDefault();
      if (e.code === 'ArrowLeft') { e.preventDefault(); s.px = Math.max(16, s.px - 22); }
      else if (e.code === 'ArrowRight') { e.preventDefault(); s.px = Math.min(W - 16, s.px + 22); }
      else if (e.code === 'Space') { e.preventDefault(); shoot(); }
    };
    const onMove = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); s.px = Math.max(16, Math.min(W - 16, ((e.clientX - r.left) / r.width) * W)); };
    const onDown = () => { canvas.focus(); shoot(); };
    canvas.addEventListener('keydown', onKey); canvas.addEventListener('pointermove', onMove); canvas.addEventListener('pointerdown', onDown);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); canvas.removeEventListener('keydown', onKey); canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerdown', onDown); };
  }, []);

  return (
    <div className="mini-game">
      <div className="mini-game__bar"><span>▸ ufo-defense</span><span>kills {score} · hi {best}</span></div>
      <div className="mini-game__screen">
        <canvas ref={canvasRef} width={W} height={H} tabIndex={0} aria-label="UFO shooter game" />
        {status !== 'playing' && (
          <div className="mini-game__ov" onClick={() => canvasRef.current?.dispatchEvent(new Event('pointerdown'))}>
            <b>{status === 'over' ? `INVADED · ${score} kills` : 'UFO DEFENSE'}</b>
            <span>move mouse · click / SPACE to {status === 'over' ? 'retry' : 'shoot'}</span>
          </div>
        )}
      </div>
    </div>
  );
}
