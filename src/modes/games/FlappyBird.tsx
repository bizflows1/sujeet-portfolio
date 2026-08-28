import { useEffect, useRef, useState } from 'react';

const W = 300, H = 400, GROUND = 40, PW = 52, GAP = 132, R = 12;
type Status = 'ready' | 'playing' | 'over';

export default function FlappyBird() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<Status>('ready');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  const g = useRef({
    y: H / 2, vy: 0, frame: 0, score: 0,
    pipes: [] as { x: number; top: number; scored: boolean }[],
    status: 'ready' as Status,
  });

  useEffect(() => { try { setBest(Number(localStorage.getItem('sk-flappy-best') || 0)); } catch { /* */ } }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let raf = 0;

    const reset = () => { g.current.y = H / 2; g.current.vy = 0; g.current.frame = 0; g.current.score = 0; g.current.pipes = []; };

    const flap = () => {
      const s = g.current.status;
      if (s === 'ready') { g.current.status = 'playing'; setStatus('playing'); g.current.vy = -7.2; }
      else if (s === 'playing') { g.current.vy = -7.2; }
      else { reset(); g.current.status = 'playing'; setStatus('playing'); setScore(0); }
    };

    const draw = () => {
      const st = g.current;
      // bg
      ctx.fillStyle = '#e8d5f2'; ctx.fillRect(0, 0, W, H);
      // pipes
      ctx.strokeStyle = '#4a3b52'; ctx.lineWidth = 3;
      st.pipes.forEach((p) => {
        ctx.fillStyle = '#ffd89b';
        ctx.fillRect(p.x, 0, PW, p.top); ctx.strokeRect(p.x, 0, PW, p.top);
        const by = p.top + GAP;
        ctx.fillRect(p.x, by, PW, H - GROUND - by); ctx.strokeRect(p.x, by, PW, H - GROUND - by);
      });
      // ground
      ctx.fillStyle = '#ffb8a1'; ctx.fillRect(0, H - GROUND, W, GROUND);
      ctx.strokeStyle = '#4a3b52'; ctx.beginPath(); ctx.moveTo(0, H - GROUND); ctx.lineTo(W, H - GROUND); ctx.stroke();
      // bird
      ctx.fillStyle = '#a8e6cf'; ctx.strokeStyle = '#4a3b52'; ctx.lineWidth = 3;
      ctx.fillRect(70 - R, st.y - R, R * 2, R * 2); ctx.strokeRect(70 - R, st.y - R, R * 2, R * 2);
      ctx.fillStyle = '#4a3b52'; ctx.fillRect(70 + 2, st.y - 6, 5, 5);
      // score
      ctx.fillStyle = '#4a3b52'; ctx.font = "20px 'Press Start 2P', monospace"; ctx.textAlign = 'center';
      ctx.fillText(String(st.score), W / 2, 44);
    };

    const loop = () => {
      const st = g.current;
      if (st.status === 'playing') {
        st.frame++;
        st.vy += 0.45; st.y += st.vy;
        if (st.frame % 92 === 0) {
          const top = 50 + Math.random() * (H - GROUND - GAP - 100);
          st.pipes.push({ x: W, top, scored: false });
        }
        st.pipes.forEach((p) => { p.x -= 2.4; });
        st.pipes = st.pipes.filter((p) => p.x + PW > -4);
        // score + collision
        for (const p of st.pipes) {
          if (!p.scored && p.x + PW < 70 - R) { p.scored = true; st.score++; setScore(st.score); }
          const hitX = 70 + R > p.x && 70 - R < p.x + PW;
          const hitY = st.y - R < p.top || st.y + R > p.top + GAP;
          if (hitX && hitY) end();
        }
        if (st.y + R > H - GROUND || st.y - R < 0) end();
      }
      draw();
      raf = requestAnimationFrame(loop);
    };

    const end = () => {
      if (g.current.status !== 'playing') return;
      g.current.status = 'over'; setStatus('over');
      setBest((b) => {
        const nb = Math.max(b, g.current.score);
        try { localStorage.setItem('sk-flappy-best', String(nb)); } catch { /* */ }
        return nb;
      });
    };

    const onKey = (e: KeyboardEvent) => { if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code)) e.preventDefault(); if (e.code === 'Space' || e.code === 'ArrowUp') flap(); };
    const onPointer = () => { canvas.focus(); flap(); };
    canvas.addEventListener('keydown', onKey);
    canvas.addEventListener('pointerdown', onPointer);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); canvas.removeEventListener('keydown', onKey); canvas.removeEventListener('pointerdown', onPointer); };
  }, []);

  return (
    <div className="mini-game">
      <div className="mini-game__bar"><span>▸ flappy.exe</span><span>score {score} · hi {best}</span></div>
      <div className="mini-game__screen">
        <canvas ref={canvasRef} width={W} height={H} tabIndex={0} aria-label="Flappy Bird game" />
        {status !== 'playing' && (
          <div className="mini-game__ov" onClick={() => canvasRef.current?.dispatchEvent(new Event('pointerdown'))}>
            <b>{status === 'over' ? `GAME OVER · ${score}` : 'FLAPPY BIRD'}</b>
            <span>click / SPACE to {status === 'over' ? 'retry' : 'flap'}</span>
          </div>
        )}
      </div>
    </div>
  );
}
