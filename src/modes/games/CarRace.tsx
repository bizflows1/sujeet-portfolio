import { useEffect, useRef, useState } from 'react';

const W = 300, H = 420, LANES = 3, LW = W / LANES, CARW = 54, CARH = 84;
type Status = 'ready' | 'playing' | 'over';
const laneX = (l: number) => l * LW + (LW - CARW) / 2;

export default function CarRace() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<Status>('ready');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const g = useRef({ lane: 1, enemies: [] as { lane: number; y: number }[], frame: 0, score: 0, speed: 4, dash: 0, status: 'ready' as Status });

  useEffect(() => { try { setBest(Number(localStorage.getItem('sk-car-best') || 0)); } catch { /* */ } }, []);

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d')!; let raf = 0;
    const reset = () => { const s = g.current; s.lane = 1; s.enemies = []; s.frame = 0; s.score = 0; s.speed = 4; };
    const start = () => { reset(); g.current.status = 'playing'; setStatus('playing'); setScore(0); };
    const move = (dir: number) => {
      const s = g.current;
      if (s.status !== 'playing') { start(); return; }
      s.lane = Math.max(0, Math.min(LANES - 1, s.lane + dir));
    };
    const end = () => { if (g.current.status !== 'playing') return; g.current.status = 'over'; setStatus('over');
      setBest((b) => { const nb = Math.max(b, g.current.score); try { localStorage.setItem('sk-car-best', String(nb)); } catch { /* */ } return nb; }); };
    const car = (x: number, y: number, body: string) => {
      ctx.fillStyle = body; ctx.fillRect(x, y, CARW, CARH);
      ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillRect(x + 8, y + 12, CARW - 16, 20); ctx.fillRect(x + 8, y + CARH - 30, CARW - 16, 16);
      ctx.fillStyle = '#111'; ctx.fillRect(x - 4, y + 8, 6, 18); ctx.fillRect(x + CARW - 2, y + 8, 6, 18); ctx.fillRect(x - 4, y + CARH - 26, 6, 18); ctx.fillRect(x + CARW - 2, y + CARH - 26, 6, 18);
    };
    const loop = () => {
      const s = g.current;
      ctx.fillStyle = '#26262c'; ctx.fillRect(0, 0, W, H);
      // lane dashes
      s.dash = (s.dash + (s.status === 'playing' ? s.speed : 1)) % 60;
      ctx.strokeStyle = '#e9e4d6'; ctx.lineWidth = 4; ctx.setLineDash([30, 30]); ctx.lineDashOffset = -s.dash;
      for (let l = 1; l < LANES; l++) { ctx.beginPath(); ctx.moveTo(l * LW, 0); ctx.lineTo(l * LW, H); ctx.stroke(); }
      ctx.setLineDash([]);
      if (s.status === 'playing') {
        s.frame++; s.speed = Math.min(9, 4 + s.frame * 0.003);
        if (s.frame % Math.max(38, 80 - Math.floor(s.frame / 20)) === 0) s.enemies.push({ lane: Math.floor(Math.random() * LANES), y: -CARH });
        s.enemies.forEach((e) => { e.y += s.speed; });
        s.enemies = s.enemies.filter((e) => e.y < H + CARH);
        s.score = Math.floor(s.frame / 6); setScore(s.score);
        const py = H - CARH - 12;
        for (const e of s.enemies) if (e.lane === s.lane && e.y + CARH > py && e.y < py + CARH) end();
      }
      s.enemies.forEach((e) => car(laneX(e.lane), e.y, '#e07a3c'));
      car(laneX(s.lane), H - CARH - 12, '#5cc8ff');
      raf = requestAnimationFrame(loop);
    };
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code)) e.preventDefault();
      if (e.code === 'ArrowLeft') { e.preventDefault(); move(-1); }
      else if (e.code === 'ArrowRight') { e.preventDefault(); move(1); }
      else if (e.code === 'Space') { e.preventDefault(); if (g.current.status !== 'playing') start(); }
    };
    const onPtr = (e: PointerEvent) => {
      canvas.focus();
      const r = canvas.getBoundingClientRect();
      if (g.current.status !== 'playing') { start(); return; }
      move(e.clientX - r.left < r.width / 2 ? -1 : 1);
    };
    canvas.addEventListener('keydown', onKey); canvas.addEventListener('pointerdown', onPtr);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); canvas.removeEventListener('keydown', onKey); canvas.removeEventListener('pointerdown', onPtr); };
  }, []);

  return (
    <div className="mini-game">
      <div className="mini-game__bar"><span>▸ lane-runner</span><span>score {score} · hi {best}</span></div>
      <div className="mini-game__screen">
        <canvas ref={canvasRef} width={W} height={H} tabIndex={0} aria-label="Car race game" />
        {status !== 'playing' && (
          <div className="mini-game__ov" onClick={() => canvasRef.current?.dispatchEvent(new PointerEvent('pointerdown', { clientX: 0 }))}>
            <b>{status === 'over' ? `CRASHED · ${score}` : 'LANE RUNNER'}</b>
            <span>← → / tap sides · SPACE to {status === 'over' ? 'retry' : 'start'}</span>
          </div>
        )}
      </div>
    </div>
  );
}
