import { useEffect, useRef, useState } from 'react';
import { attachInput } from './lib';

// Same flap physics as before — only the bird is now a fire-breathing dragon,
// drawn with curves instead of squares so it holds up at 340px wide.
const W = 300, H = 400, GROUND = 40, PW = 52, GAP = 140, R = 16;
type Status = 'ready' | 'playing' | 'over';

const INK = '#4a3b52', BG = '#e8d5f2', PEACH = '#ffd89b', MINT = '#a8e6cf', CORAL = '#ffb8a1';

export default function Emberwing() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<Status>('ready');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  const g = useRef({
    y: H / 2, vy: 0, frame: 0, score: 0, wing: 0, fire: 0, combo: 0,
    pipes: [] as { x: number; top: number; scored: boolean }[],
    status: 'ready' as Status,
  });

  useEffect(() => { try { setBest(Number(localStorage.getItem('sk-flappy-best') || 0)); } catch { /* */ } }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let raf = 0;

    const reset = () => { const s = g.current; s.y = H / 2; s.vy = 0; s.frame = 0; s.score = 0; s.pipes = []; s.fire = 0; s.combo = 0; };

    const flap = () => {
      const s = g.current.status;
      const st = g.current;
      const stoke = () => { st.combo = Math.min(6, st.combo + 1); st.fire = 12 + st.combo * 3; };
      if (s === 'ready') { st.status = 'playing'; setStatus('playing'); st.vy = -7.2; stoke(); }
      else if (s === 'playing') { st.vy = -7.2; stoke(); }
      else { reset(); g.current.status = 'playing'; setStatus('playing'); setScore(0); }
    };

    /** the dragon: tail, wing, body, head — outlined, so it reads on lavender */
    const drawDragon = (cx: number, cy: number, vy: number, wing: number, fire: number, combo: number) => {
      const tilt = Math.max(-0.38, Math.min(0.72, vy / 15));
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tilt);
      ctx.scale(1.34, 1.34);
      ctx.lineJoin = 'round';
      ctx.lineWidth = 1.9;
      ctx.strokeStyle = INK;

      // tail, curling back with a fin on the end
      ctx.beginPath();
      ctx.moveTo(-9, 1);
      ctx.quadraticCurveTo(-22, -2, -27, -9);
      ctx.quadraticCurveTo(-20, -6, -19, -1);
      ctx.quadraticCurveTo(-25, 4, -28, 3);
      ctx.quadraticCurveTo(-19, 7, -9, 6);
      ctx.closePath();
      ctx.fillStyle = CORAL; ctx.fill(); ctx.stroke();

      // far wing, held a beat behind the near one
      const drawWing = (phase: number, fill: string, alpha: number) => {
        const lift = Math.sin(phase) * 0.85;
        ctx.save();
        ctx.translate(-2, -5);
        ctx.rotate(-0.35 + lift * 0.55);
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-8, -20, -21, -24);
        ctx.quadraticCurveTo(-16, -14, -17, -9);
        ctx.quadraticCurveTo(-10, -11, -5, -4);
        ctx.closePath();
        ctx.fillStyle = fill; ctx.fill(); ctx.stroke();
        ctx.restore();
        ctx.globalAlpha = 1;
      };
      drawWing(wing - 0.9, '#e8a58c', 0.75);

      // body
      ctx.beginPath();
      ctx.ellipse(-1, 0, 17, 9.5, -0.08, 0, Math.PI * 2);
      ctx.fillStyle = CORAL; ctx.fill(); ctx.stroke();
      // belly plates
      ctx.beginPath();
      ctx.ellipse(2, 3.8, 11, 4.6, -0.06, 0, Math.PI * 2);
      ctx.fillStyle = PEACH; ctx.fill();
      ctx.beginPath();
      for (let i = -1; i <= 1; i++) { ctx.moveTo(2 + i * 5, 1); ctx.lineTo(2 + i * 5, 8); }
      ctx.lineWidth = 1.1; ctx.strokeStyle = 'rgba(74,59,82,.35)'; ctx.stroke();
      ctx.lineWidth = 2.4; ctx.strokeStyle = INK;

      // back spines
      ctx.beginPath();
      ctx.moveTo(-8, -9); ctx.lineTo(-6, -14); ctx.lineTo(-3, -9);
      ctx.lineTo(-1, -13); ctx.lineTo(2, -9);
      ctx.fillStyle = PEACH; ctx.fill(); ctx.stroke();

      // neck
      ctx.beginPath();
      ctx.moveTo(6, -6); ctx.quadraticCurveTo(11, -12, 15, -10);
      ctx.quadraticCurveTo(12, -4, 9, -1);
      ctx.closePath();
      ctx.fillStyle = CORAL; ctx.fill(); ctx.stroke();
      // head + snout
      ctx.beginPath();
      ctx.ellipse(14, -8, 8.5, 6.8, -0.2, 0, Math.PI * 2);
      ctx.fillStyle = CORAL; ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(15, -11); ctx.quadraticCurveTo(28, -10.5, 29, -5);
      ctx.quadraticCurveTo(27, -1, 15, -1.5);
      ctx.closePath();
      ctx.fillStyle = CORAL; ctx.fill(); ctx.stroke();
      // jaw line + a tooth, so the head reads as a snout not a beak
      ctx.beginPath(); ctx.moveTo(17, -5.4); ctx.lineTo(27.5, -4.8);
      ctx.lineWidth = 1.2; ctx.stroke(); ctx.lineWidth = 1.9;
      ctx.beginPath(); ctx.moveTo(24, -4.6); ctx.lineTo(25.4, -1.8); ctx.lineTo(26.4, -4.6);
      ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill();
      // horn
      ctx.beginPath();
      ctx.moveTo(8, -12); ctx.quadraticCurveTo(9, -22, 15, -24);
      ctx.quadraticCurveTo(13, -17, 14.5, -11.5);
      ctx.closePath();
      ctx.fillStyle = PEACH; ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(5, -11); ctx.quadraticCurveTo(4, -18, 8.5, -20);
      ctx.quadraticCurveTo(7.5, -15, 9, -10.5);
      ctx.closePath();
      ctx.fillStyle = '#f0c07f'; ctx.fill(); ctx.stroke();
      // eye
      ctx.beginPath(); ctx.arc(14.5, -8, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = '#fff'; ctx.fill();
      ctx.beginPath(); ctx.arc(15.2, -8, 1.2, 0, Math.PI * 2);
      ctx.fillStyle = INK; ctx.fill();

      // near wing, on top of the body
      drawWing(wing, MINT, 1);

      // fire breath, only right after a flap
      if (fire > 0) {
        const k = Math.min(1, fire / 12);
        const reach = 22 + combo * 11;              // one flap ~22, mashing ~90
        ctx.globalAlpha = Math.min(1, k * 1.4);
        const flame = (len: number, rad: number, col: string) => {
          const flick = len * (0.9 + Math.random() * 0.2);
          ctx.beginPath();
          ctx.moveTo(29, -8);
          ctx.quadraticCurveTo(29 + flick * 0.5, -8 - rad, 29 + flick, -5.5);
          ctx.quadraticCurveTo(29 + flick * 0.5, -3 + rad, 29, -2.5);
          ctx.closePath();
          ctx.fillStyle = col; ctx.fill();
        };
        flame(reach * k, 6.5 + combo * 0.6, '#ff5a4d');
        flame(reach * k * 0.7, 4.4, '#ff9d5c');
        flame(reach * k * 0.4, 2.6, PEACH);
        ctx.globalAlpha = 1;
      }
      ctx.restore();
    };

    const draw = () => {
      const st = g.current;
      ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);

      // towers
      ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.lineJoin = 'miter';
      st.pipes.forEach((p) => {
        const by = p.top + GAP;
        ctx.fillStyle = PEACH;
        ctx.fillRect(p.x, 0, PW, p.top); ctx.strokeRect(p.x, 0, PW, p.top);
        ctx.fillRect(p.x - 4, p.top - 16, PW + 8, 16); ctx.strokeRect(p.x - 4, p.top - 16, PW + 8, 16);
        ctx.fillRect(p.x, by, PW, H - GROUND - by); ctx.strokeRect(p.x, by, PW, H - GROUND - by);
        ctx.fillRect(p.x - 4, by, PW + 8, 16); ctx.strokeRect(p.x - 4, by, PW + 8, 16);
      });

      // ground
      ctx.fillStyle = CORAL; ctx.fillRect(0, H - GROUND, W, GROUND);
      ctx.beginPath(); ctx.moveTo(0, H - GROUND); ctx.lineTo(W, H - GROUND); ctx.stroke();
      ctx.strokeStyle = 'rgba(74,59,82,.35)'; ctx.lineWidth = 2;
      for (let i = -1; i < 10; i++) {
        const x = i * 34 - (st.frame * 2.4) % 34;
        ctx.beginPath(); ctx.moveTo(x, H - GROUND + 12); ctx.lineTo(x + 16, H - GROUND + 12); ctx.stroke();
      }

      drawDragon(72, st.y, st.vy, st.wing, st.fire, st.combo);

      ctx.fillStyle = INK; ctx.font = "20px 'Press Start 2P', monospace"; ctx.textAlign = 'center';
      ctx.fillText(String(st.score), W / 2, 46);
    };

    const loop = () => {
      const st = g.current;
      st.wing += st.status === 'playing' ? 0.3 : 0.16;
      if (st.fire > 0) st.fire--;
      else if (st.status === 'playing' && st.frame % 46 === 0) st.fire = 7;
      // the combo bleeds off if you stop flapping, so the flame shrinks back
      if (st.status === 'playing' && st.frame % 22 === 0 && st.combo > 0) st.combo--;
      if (st.status === 'playing') {
        st.frame++;
        st.vy += 0.45; st.y += st.vy;
        if (st.frame % 92 === 0) {
          const top = 50 + Math.random() * (H - GROUND - GAP - 100);
          st.pipes.push({ x: W, top, scored: false });
        }
        st.pipes.forEach((p) => { p.x -= 2.4; });
        st.pipes = st.pipes.filter((p) => p.x + PW > -4);
        for (const p of st.pipes) {
          if (!p.scored && p.x + PW < 72 - R) { p.scored = true; st.score++; setScore(st.score); }
          const hitX = 72 + R > p.x && 72 - R < p.x + PW;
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

    const { detach } = attachInput(canvas, {
      onKey: (code) => { if (code === 'Space' || code === 'ArrowUp' || code === 'KeyW') flap(); },
      onPointerDown: () => flap(),
    });
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); detach(); };
  }, []);

  return (
    <div className="mini-game">
      <div className="mini-game__bar"><span>▸ emberwing.exe</span><span>score {score} · hi {best}</span></div>
      <div className="mini-game__screen">
        <canvas ref={canvasRef} width={W} height={H} tabIndex={0} aria-label="Emberwing — fly the dragon through the towers" />
        {status !== 'playing' && (
          <div className="mini-game__ov" onClick={() => canvasRef.current?.dispatchEvent(new Event('pointerdown'))}>
            <b>{status === 'over' ? `BURNED OUT · ${score}` : 'EMBERWING'}</b>
            <span>click / SPACE to {status === 'over' ? 'retry' : 'flap'}</span>
          </div>
        )}
      </div>
    </div>
  );
}
