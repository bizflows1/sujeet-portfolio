import { useEffect, useRef, useState } from 'react';
import { attachInput, makeClock, roundRect, rectsHit } from './lib';

// Three-lane dodge. Traffic is a real mix — bikes, cars, tempos and trucks —
// each with its own footprint, so the gaps you can take actually differ.
const W = 300, H = 420, LANES = 3, LW = W / LANES;
type Status = 'ready' | 'playing' | 'over';
type Kind = 'bike' | 'car' | 'tempo' | 'truck';

const SIZE: Record<Kind, { w: number; h: number }> = {
  bike: { w: 30, h: 64 },
  car: { w: 54, h: 92 },
  tempo: { w: 60, h: 112 },
  truck: { w: 66, h: 142 },
};
const PLAYER = { w: 52, h: 90 };
const BODIES = ['#e07a3c', '#d94f4f', '#4f9d69', '#c9a227', '#7a6ff0', '#3f8fb0'];

const laneCentre = (l: number) => l * LW + LW / 2;

export default function CarRace() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<Status>('ready');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  const g = useRef({
    lane: 1, x: laneCentre(1), tilt: 0,
    traffic: [] as { kind: Kind; lane: number; y: number; colour: string }[],
    frame: 0, score: 0, speed: 4, dash: 0, free: 1, status: 'ready' as Status,
  });

  useEffect(() => { try { setBest(Number(localStorage.getItem('sk-car-best') || 0)); } catch { /* */ } }, []);

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let raf = 0;
    const clock = makeClock();

    const reset = () => {
      const s = g.current;
      s.lane = 1; s.x = laneCentre(1); s.tilt = 0; s.traffic = []; s.frame = 0; s.score = 0; s.speed = 4; s.free = 1;
    };
    const start = () => { reset(); g.current.status = 'playing'; setStatus('playing'); setScore(0); };
    const move = (dir: number) => {
      const s = g.current;
      if (s.status !== 'playing') { start(); return; }
      s.lane = Math.max(0, Math.min(LANES - 1, s.lane + dir));
    };
    const end = () => {
      if (g.current.status !== 'playing') return;
      g.current.status = 'over'; setStatus('over');
      setBest((b) => {
        const nb = Math.max(b, g.current.score);
        try { localStorage.setItem('sk-car-best', String(nb)); } catch { /* */ }
        return nb;
      });
    };

    /* ---------- vehicle painting ---------- */

    const wheels = (x: number, y: number, w: number, pairs: number[]) => {
      ctx.fillStyle = '#15151a';
      pairs.forEach((oy) => {
        roundRect(ctx, x - 4, y + oy, 7, 18, 3); ctx.fill();
        roundRect(ctx, x + w - 3, y + oy, 7, 18, 3); ctx.fill();
      });
    };
    const glass = (x: number, y: number, w: number, h: number, inset: number) => {
      roundRect(ctx, x + inset, y, w - inset * 2, h, 4);
      ctx.fillStyle = '#1b2735'; ctx.fill();
      ctx.save(); ctx.clip();
      ctx.fillStyle = 'rgba(255,255,255,.18)';
      ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + w * 0.55, y); ctx.lineTo(x + w * 0.8, y); ctx.lineTo(x + w * 0.25, y + h);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    };
    const lamps = (x: number, y: number, w: number, front: boolean) => {
      ctx.fillStyle = front ? '#ffe9a8' : '#e2564a';
      roundRect(ctx, x + 6, y, 12, 5, 2.5); ctx.fill();
      roundRect(ctx, x + w - 18, y, 12, 5, 2.5); ctx.fill();
    };

    const drawCar = (x: number, y: number, w: number, h: number, colour: string) => {
      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,.28)';
      roundRect(ctx, x + 3, y + 6, w, h, 12); ctx.fill();
      wheels(x, y, w, [14, h - 32]);
      // body, waisted slightly so it isn't a plain capsule
      ctx.beginPath();
      ctx.moveTo(x + 9, y);
      ctx.lineTo(x + w - 9, y);
      ctx.quadraticCurveTo(x + w, y + h * 0.06, x + w, y + h * 0.2);
      ctx.lineTo(x + w, y + h * 0.82);
      ctx.quadraticCurveTo(x + w, y + h, x + w - 10, y + h);
      ctx.lineTo(x + 10, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h * 0.82);
      ctx.lineTo(x, y + h * 0.2);
      ctx.quadraticCurveTo(x, y + h * 0.06, x + 9, y);
      ctx.closePath();
      ctx.fillStyle = colour; ctx.fill();
      // bonnet + roof shading
      roundRect(ctx, x + 5, y + h * 0.3, w - 10, h * 0.36, 6);
      ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fill();
      glass(x, y + h * 0.14, w, h * 0.19, 7);   // windscreen
      glass(x, y + h * 0.68, w, h * 0.15, 9);   // rear window
      ctx.fillStyle = colour;
      roundRect(ctx, x - 4, y + h * 0.3, 5, 8, 2); ctx.fill();
      roundRect(ctx, x + w - 1, y + h * 0.3, 5, 8, 2); ctx.fill();
      lamps(x, y + 4, w, true);
      lamps(x, y + h - 9, w, false);
      ctx.restore();
    };

    const drawTempo = (x: number, y: number, w: number, h: number, colour: string) => {
      ctx.fillStyle = 'rgba(0,0,0,.28)';
      roundRect(ctx, x + 3, y + 6, w, h, 8); ctx.fill();
      wheels(x, y, w, [16, h - 34]);
      roundRect(ctx, x, y, w, h, 8);
      ctx.fillStyle = colour; ctx.fill();
      // cargo box
      roundRect(ctx, x + 3, y + h * 0.34, w - 6, h * 0.6, 5);
      ctx.fillStyle = '#efeade'; ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 1.5;
      for (let i = 1; i < 5; i++) {
        const ly = y + h * 0.34 + (h * 0.6 / 5) * i;
        ctx.beginPath(); ctx.moveTo(x + 5, ly); ctx.lineTo(x + w - 5, ly); ctx.stroke();
      }
      glass(x, y + h * 0.1, w, h * 0.19, 6);
      lamps(x, y + 5, w, true);
      lamps(x, y + h - 9, w, false);
    };

    const drawTruck = (x: number, y: number, w: number, h: number, colour: string) => {
      ctx.fillStyle = 'rgba(0,0,0,.3)';
      roundRect(ctx, x + 3, y + 6, w, h, 7); ctx.fill();
      wheels(x, y, w, [18, h * 0.52, h - 34]);
      // cab
      roundRect(ctx, x, y, w, h * 0.3, 7);
      ctx.fillStyle = colour; ctx.fill();
      glass(x, y + h * 0.08, w, h * 0.14, 7);
      lamps(x, y + 4, w, true);
      // trailer
      roundRect(ctx, x + 2, y + h * 0.33, w - 4, h * 0.65, 4);
      ctx.fillStyle = '#d9d3c4'; ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,.22)'; ctx.lineWidth = 1.6;
      for (let i = 1; i < 7; i++) {
        const ly = y + h * 0.33 + (h * 0.65 / 7) * i;
        ctx.beginPath(); ctx.moveTo(x + 4, ly); ctx.lineTo(x + w - 4, ly); ctx.stroke();
      }
      ctx.fillStyle = colour;
      roundRect(ctx, x + 2, y + h * 0.33, w - 4, 6, 3); ctx.fill();
    };

    const drawBike = (x: number, y: number, w: number, h: number, colour: string) => {
      const cx = x + w / 2;
      ctx.fillStyle = 'rgba(0,0,0,.3)';
      ctx.beginPath(); ctx.ellipse(cx + 3, y + h * 0.6, w * 0.4, h * 0.42, 0, 0, Math.PI * 2); ctx.fill();
      // wheels
      ctx.fillStyle = '#15151a';
      roundRect(ctx, cx - 5, y + 2, 10, 20, 5); ctx.fill();
      roundRect(ctx, cx - 5, y + h - 22, 10, 20, 5); ctx.fill();
      // frame + tank
      roundRect(ctx, cx - 8, y + 16, 16, h - 32, 6);
      ctx.fillStyle = colour; ctx.fill();
      // handlebar
      ctx.strokeStyle = '#2a2a30'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - 12, y + 20); ctx.lineTo(cx + 12, y + 20); ctx.stroke();
      ctx.lineCap = 'butt';
      // rider
      ctx.fillStyle = '#2f3440';
      roundRect(ctx, cx - 10, y + 24, 20, 22, 8); ctx.fill();
      ctx.beginPath(); ctx.arc(cx, y + 24, 8, 0, Math.PI * 2);
      ctx.fillStyle = '#e6e1d5'; ctx.fill();
      ctx.beginPath(); ctx.arc(cx, y + 25, 5.5, Math.PI * 0.15, Math.PI * 0.85);
      ctx.fillStyle = '#1b2735'; ctx.fill();
      ctx.fillStyle = '#ffe9a8';
      roundRect(ctx, cx - 4, y + 6, 8, 4, 2); ctx.fill();
      ctx.fillStyle = '#e2564a';
      roundRect(ctx, cx - 3, y + h - 8, 6, 3, 1.5); ctx.fill();
    };

    const paint = (kind: Kind, x: number, y: number, colour: string, oncoming: boolean) => {
      const { w, h } = SIZE[kind];
      ctx.save();
      if (oncoming) {
        // spin it to face the player instead of drawing a second, mirrored sprite
        ctx.translate(x + w / 2, y + h / 2);
        ctx.rotate(Math.PI);
        ctx.translate(-(x + w / 2), -(y + h / 2));
      }
      if (kind === 'truck') drawTruck(x, y, w, h, colour);
      else if (kind === 'tempo') drawTempo(x, y, w, h, colour);
      else if (kind === 'bike') drawBike(x, y, w, h, colour);
      else drawCar(x, y, w, h, colour);
      ctx.restore();
    };

    /* ---------- loop ---------- */

    const loop = () => {
      const s = g.current;
      const dt = clock();

      ctx.fillStyle = '#26262c'; ctx.fillRect(0, 0, W, H);
      // kerbs
      ctx.fillStyle = '#3a3a42'; ctx.fillRect(0, 0, 6, H); ctx.fillRect(W - 6, 0, 6, H);
      s.dash = (s.dash + (s.status === 'playing' ? s.speed : 1) * dt) % 60;
      ctx.strokeStyle = '#e9e4d6'; ctx.lineWidth = 4;
      ctx.setLineDash([30, 30]); ctx.lineDashOffset = -s.dash;
      for (let l = 1; l < LANES; l++) { ctx.beginPath(); ctx.moveTo(l * LW, 0); ctx.lineTo(l * LW, H); ctx.stroke(); }
      ctx.setLineDash([]);

      // steering: snap toward the target lane fast enough to feel instant
      const targetX = laneCentre(s.lane);
      const dx = targetX - s.x;
      s.x += dx * Math.min(1, 0.34 * dt);
      s.tilt = Math.max(-0.16, Math.min(0.16, dx * 0.006));

      if (s.status === 'playing') {
        s.frame += dt;
        s.speed = Math.min(9.5, 4 + s.frame * 0.0032);
        // the faster it gets, the more road you need between rows
        const gapNeeded = 175 + s.speed * 30;
        const last = s.traffic[s.traffic.length - 1];
        if (!last || last.y > gapNeeded - SIZE[last.kind].h) {
          // the open lane never jumps more than one across, so it's always
          // reachable from wherever the last row left you
          s.free = Math.max(0, Math.min(LANES - 1, s.free + (Math.floor(Math.random() * 3) - 1)));
          const fill = Math.random() < 0.34 ? 2 : 1;
          const lanes = [0, 1, 2].filter((l) => l !== s.free)
            .sort(() => Math.random() - 0.5).slice(0, fill);
          for (const lane of lanes) {
            const r = Math.random();
            const kind: Kind = r < 0.32 ? 'bike' : r < 0.7 ? 'car' : r < 0.88 ? 'tempo' : 'truck';
            s.traffic.push({
              kind, lane, y: -SIZE[kind].h - 10,
              colour: BODIES[Math.floor(Math.random() * BODIES.length)],
            });
          }
        }
        s.traffic.forEach((e) => { e.y += s.speed * dt; });
        s.traffic = s.traffic.filter((e) => e.y < H + 40);
        s.score = Math.floor(s.frame / 6); setScore(s.score);

        const py = H - PLAYER.h - 14;
        const px = s.x - PLAYER.w / 2;
        for (const e of s.traffic) {
          const sz = SIZE[e.kind];
          const ex = laneCentre(e.lane) - sz.w / 2;
          if (rectsHit(px + 5, py + 6, PLAYER.w - 10, PLAYER.h - 12, ex + 4, e.y + 5, sz.w - 8, sz.h - 10)) end();
        }
      }

      s.traffic.forEach((e) => paint(e.kind, laneCentre(e.lane) - SIZE[e.kind].w / 2, e.y, e.colour, true));

      // player, leaning into the lane change
      ctx.save();
      ctx.translate(s.x, H - PLAYER.h / 2 - 14);
      ctx.rotate(s.tilt);
      drawCar(-PLAYER.w / 2, -PLAYER.h / 2, PLAYER.w, PLAYER.h, '#5cc8ff');
      ctx.restore();

      raf = requestAnimationFrame(loop);
    };

    const { detach } = attachInput(canvas, {
      onKey: (code) => {
        if (code === 'ArrowLeft' || code === 'KeyA') move(-1);
        else if (code === 'ArrowRight' || code === 'KeyD') move(1);
        else if (code === 'Space') { if (g.current.status !== 'playing') start(); }
      },
      onPointerDown: (e) => {
        if (g.current.status !== 'playing') { start(); return; }
        const r = canvas.getBoundingClientRect();
        move(e.clientX - r.left < r.width / 2 ? -1 : 1);
      },
    });

    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); detach(); };
  }, []);

  return (
    <div className="mini-game">
      <div className="mini-game__bar"><span>▸ lane-runner</span><span>score {score} · hi {best}</span></div>
      <div className="mini-game__screen">
        <canvas ref={canvasRef} width={W} height={H} tabIndex={0} aria-label="Lane runner — dodge the traffic" />
        {status !== 'playing' && (
          <div className="mini-game__ov" onClick={() => canvasRef.current?.dispatchEvent(new PointerEvent('pointerdown', { clientX: 0 }))}>
            <b>{status === 'over' ? `CRASHED · ${score}` : 'LANE RUNNER'}</b>
            <span>← → / A D / tap sides · SPACE to {status === 'over' ? 'retry' : 'start'}</span>
          </div>
        )}
      </div>
    </div>
  );
}
