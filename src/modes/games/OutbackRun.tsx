import { useEffect, useRef, useState } from 'react';
import { attachInput, makeClock, rectsHit } from './lib';

// Kangaroo outruns the saucers. Portrait canvas so it sits level with Emberwing
// in the arcade grid, and so there's real sky for the UFOs to come in over.
const W = 320, H = 420;
const GY = 344;                    // ground line — the roo's feet rest here
const ROO_X = 52, ROO_W = 46, ROO_H = 56, DUCK_H = 34;

const INK = '#4a3b52', BG = '#e8d5f2', PEACH = '#ffd89b', MINT = '#a8e6cf', CORAL = '#ffb8a1';
const FUR = '#b5735a', FUR_DK = '#96594442';

type Status = 'ready' | 'playing' | 'over';
type Ground = { kind: 'rock' | 'bush'; x: number; w: number; h: number };
type Air = { kind: 'low' | 'high'; x: number; bob: number };

export default function OutbackRun() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<Status>('ready');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  const g = useRef({
    y: 0, vy: 0, onG: true, duck: false,
    ground: [] as Ground[], air: [] as Air[],
    frame: 0, score: 0, speed: 4.6, buffer: 0, coyote: 0, hold: false,
    status: 'ready' as Status,
  });

  useEffect(() => { try { setBest(Number(localStorage.getItem('sk-dino-best') || 0)); } catch { /* */ } }, []);

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let raf = 0;
    const clock = makeClock();

    const reset = () => {
      const s = g.current;
      s.y = 0; s.vy = 0; s.onG = true; s.duck = false;
      s.ground = []; s.air = []; s.frame = 0; s.score = 0; s.speed = 4.6; s.buffer = 0; s.coyote = 0;
    };
    const start = () => { reset(); g.current.status = 'playing'; setStatus('playing'); setScore(0); };

    // jump buffering + coyote time: a press just before landing still counts,
    // which is the difference between "unresponsive" and "tight"
    const jump = () => {
      const s = g.current;
      if (s.status === 'ready') { start(); s.hold = true; s.vy = -13.2; s.onG = false; return; }
      if (s.status === 'over') { start(); return; }
      s.hold = true;
      if (s.onG || s.coyote > 0) { s.vy = -13.2; s.onG = false; s.coyote = 0; }
      else s.buffer = 8;
    };
    const end = () => {
      if (g.current.status !== 'playing') return;
      g.current.status = 'over'; setStatus('over');
      setBest((b) => {
        const nb = Math.max(b, g.current.score);
        try { localStorage.setItem('sk-dino-best', String(nb)); } catch { /* */ }
        return nb;
      });
    };

    /* ---------- sprites ---------- */

    const drawRoo = (x: number, baseY: number, t: number, airborne: boolean, duck: boolean) => {
      const cycle = Math.sin(t * 0.34);
      ctx.save();
      ctx.translate(x, baseY);
      if (duck) ctx.scale(1, 0.66);
      ctx.lineWidth = 2.2; ctx.strokeStyle = INK; ctx.lineJoin = 'round';

      // tail — thick at the hip, tapering to a point, straightens in the air
      ctx.beginPath();
      ctx.moveTo(2, -26);
      ctx.quadraticCurveTo(-18, -22 + (airborne ? -8 : cycle * 2), -38, airborne ? -18 : -3);
      ctx.quadraticCurveTo(-20, -12 + (airborne ? -5 : cycle * 2), -1, -15);
      ctx.closePath();
      ctx.fillStyle = FUR; ctx.fill(); ctx.stroke();

      // hind leg: chunky thigh, thin shin, long foot
      const legLift = airborne ? -12 : Math.max(0, cycle) * 6;
      ctx.beginPath();
      ctx.moveTo(4, -40);
      ctx.quadraticCurveTo(-10, -34, -8, -20 - legLift);
      ctx.quadraticCurveTo(-6, -12 - legLift, 2, -11 - legLift);
      ctx.quadraticCurveTo(6, -22 - legLift, 14, -30);
      ctx.closePath();
      ctx.fillStyle = FUR; ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-6, -13 - legLift);
      ctx.lineTo(18, -11 - legLift);
      ctx.quadraticCurveTo(22, -7 - legLift, 16, -4 - legLift);
      ctx.lineTo(-5, -5 - legLift);
      ctx.quadraticCurveTo(-10, -9 - legLift, -6, -13 - legLift);
      ctx.closePath();
      ctx.fillStyle = FUR; ctx.fill(); ctx.stroke();

      // body: a long torso raked forward, not a circle
      ctx.beginPath();
      ctx.moveTo(-2, -20);
      ctx.quadraticCurveTo(-6, -36, 6, -47);
      ctx.quadraticCurveTo(14, -54, 20, -48);
      ctx.quadraticCurveTo(24, -40, 18, -30);
      ctx.quadraticCurveTo(12, -20, 2, -18);
      ctx.closePath();
      ctx.fillStyle = FUR; ctx.fill(); ctx.stroke();
      // chest + pouch, following the same rake
      ctx.beginPath();
      ctx.moveTo(8, -22);
      ctx.quadraticCurveTo(20, -26, 20, -38);
      ctx.quadraticCurveTo(14, -30, 6, -24);
      ctx.closePath();
      ctx.fillStyle = PEACH; ctx.fill();
      ctx.strokeStyle = FUR_DK; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = 2.2;

      // arm
      ctx.beginPath();
      ctx.moveTo(17, -42);
      ctx.quadraticCurveTo(25, -38, 24, -31 + (airborne ? -2 : cycle));
      ctx.lineWidth = 4.5; ctx.strokeStyle = FUR; ctx.lineCap = 'round'; ctx.stroke();
      ctx.lineWidth = 2.2; ctx.strokeStyle = INK; ctx.lineCap = 'butt';

      // head, longer than it is tall
      ctx.beginPath();
      ctx.ellipse(21, -53, 11, 8, -0.2, 0, Math.PI * 2);
      ctx.fillStyle = FUR; ctx.fill(); ctx.stroke();
      // muzzle
      ctx.beginPath();
      ctx.moveTo(26, -58); ctx.quadraticCurveTo(38, -55, 37, -49);
      ctx.quadraticCurveTo(33, -46, 25, -49);
      ctx.closePath();
      ctx.fillStyle = FUR; ctx.fill(); ctx.stroke();
      // ears
      [0, 1].forEach((i) => {
        ctx.beginPath();
        ctx.ellipse(15 + i * 7, -66 - i, 3.4, 9.5, -0.34 + i * 0.28, 0, Math.PI * 2);
        ctx.fillStyle = FUR; ctx.fill(); ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(15 + i * 7, -66 - i, 1.4, 5.4, -0.34 + i * 0.28, 0, Math.PI * 2);
        ctx.fillStyle = PEACH; ctx.fill();
      });
      // eye + nose
      ctx.beginPath(); ctx.arc(25, -55, 2.2, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
      ctx.beginPath(); ctx.arc(25.7, -55, 1.2, 0, Math.PI * 2); ctx.fillStyle = INK; ctx.fill();
      ctx.beginPath(); ctx.arc(36, -51.5, 1.6, 0, Math.PI * 2); ctx.fillStyle = INK; ctx.fill();

      ctx.restore();
    };

    const drawUfo = (x: number, y: number, t: number) => {
      ctx.save();
      ctx.translate(x, y + Math.sin(t * 0.09) * 3);
      ctx.lineWidth = 2.2; ctx.strokeStyle = INK; ctx.lineJoin = 'round';

      // beam
      ctx.beginPath();
      ctx.moveTo(-9, 5); ctx.lineTo(-20, 26); ctx.lineTo(20, 26); ctx.lineTo(9, 5);
      ctx.closePath();
      ctx.fillStyle = 'rgba(255,216,155,.42)'; ctx.fill();

      // dome
      ctx.beginPath();
      ctx.ellipse(0, -4, 11, 10, 0, Math.PI, 0);
      ctx.closePath();
      ctx.fillStyle = 'rgba(255,255,255,.82)'; ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-6, -8); ctx.quadraticCurveTo(-3, -13, 2, -12);
      ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = 2.2;

      // saucer
      ctx.beginPath(); ctx.ellipse(0, -2, 24, 8, 0, 0, Math.PI * 2);
      ctx.fillStyle = MINT; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -4, 24, 5, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill();

      // lights
      [-14, 0, 14].forEach((lx, i) => {
        const on = Math.floor(t * 0.12 + i) % 3 === 0;
        ctx.beginPath(); ctx.arc(lx, 2, 3, 0, Math.PI * 2);
        ctx.fillStyle = on ? '#ff6b6b' : CORAL; ctx.fill(); ctx.stroke();
      });
      ctx.restore();
    };

    const drawRock = (o: Ground) => {
      const y = GY - o.h;
      ctx.beginPath();
      ctx.moveTo(o.x, GY);
      ctx.lineTo(o.x + o.w * 0.18, y + o.h * 0.25);
      ctx.lineTo(o.x + o.w * 0.52, y);
      ctx.lineTo(o.x + o.w * 0.86, y + o.h * 0.38);
      ctx.lineTo(o.x + o.w, GY);
      ctx.closePath();
      ctx.fillStyle = '#c3a9d4'; ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(o.x + o.w * 0.52, y); ctx.lineTo(o.x + o.w * 0.44, GY);
      ctx.strokeStyle = 'rgba(74,59,82,.35)'; ctx.lineWidth = 1.6; ctx.stroke();
    };

    const drawBush = (o: Ground) => {
      ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
      ctx.fillStyle = MINT;
      ctx.beginPath();
      ctx.ellipse(o.x + o.w / 2, GY - o.h * 0.42, o.w * 0.52, o.h * 0.44, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(o.x + o.w / 2 + i * 5, GY);
        ctx.lineTo(o.x + o.w / 2 + i * 8, GY - o.h);
        ctx.stroke();
      }
      ctx.lineCap = 'butt';
    };

    /* ---------- loop ---------- */

    const loop = () => {
      const s = g.current;
      const dt = clock();

      // sky
      ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);
      // sun + dunes, parked behind everything
      ctx.beginPath(); ctx.arc(252, 74, 26, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,216,155,.75)'; ctx.fill();
      const dune = (off: number, h: number, col: string) => {
        ctx.beginPath();
        ctx.moveTo(0, GY);
        for (let x = 0; x <= W; x += 20) ctx.lineTo(x, GY - h - Math.sin((x + off) * 0.012) * h * 0.55);
        ctx.lineTo(W, GY); ctx.closePath();
        ctx.fillStyle = col; ctx.fill();
      };
      dune(-s.frame * 0.18, 54, 'rgba(74,59,82,.10)');
      dune(-s.frame * 0.36 + 120, 30, 'rgba(74,59,82,.14)');

      if (s.status === 'playing') {
        s.frame += dt;
        s.speed = Math.min(10.5, 4.6 + s.frame * 0.0022);

        // gravity: heavier on the way down, and cut short if the key is released
        s.vy += (s.vy < 0 ? 0.62 : 0.9) * dt;
        if (!s.hold && s.vy < -6.5) s.vy = -6.5;
        if (s.duck && !s.onG) s.vy += 0.55 * dt;
        s.y += s.vy * dt;
        if (s.y >= 0) {
          s.y = 0; s.vy = 0;
          if (!s.onG) { s.onG = true; if (s.buffer > 0) { s.vy = -13.2; s.onG = false; s.buffer = 0; } }
          s.coyote = 6;
        } else {
          s.onG = false;
          s.coyote = Math.max(0, s.coyote - dt);
        }
        s.buffer = Math.max(0, s.buffer - dt);

        // spawn: ground clutter, then saucers once you're warmed up
        const lastG = s.ground[s.ground.length - 1];
        const lastA = s.air[s.air.length - 1];
        const lastX = Math.max(lastG ? lastG.x : -999, lastA ? lastA.x : -999);
        if (lastX < W - 132 - Math.random() * 130) {
          const wantsAir = s.frame > 330 && Math.random() < 0.34;
          if (wantsAir) s.air.push({ kind: Math.random() < 0.5 ? 'low' : 'high', x: W + 20, bob: 0 });
          else if (Math.random() < 0.55) s.ground.push({ kind: 'rock', x: W, w: 26 + Math.random() * 16, h: 22 + Math.random() * 16 });
          else s.ground.push({ kind: 'bush', x: W, w: 24 + Math.random() * 12, h: 26 + Math.random() * 14 });
        }
        s.ground.forEach((o) => { o.x -= s.speed * dt; });
        s.air.forEach((o) => { o.x -= (s.speed + 1.6) * dt; });
        s.ground = s.ground.filter((o) => o.x + o.w > -8);
        s.air = s.air.filter((o) => o.x > -50);

        s.score = Math.floor(s.frame / 5); setScore(s.score);

        // collisions — a little forgiving on the roo's box
        const rooH = s.duck && s.onG ? DUCK_H : ROO_H;
        const rx = ROO_X + 6, rw = ROO_W - 14;
        const ry = GY + s.y - rooH, rh = rooH;
        for (const o of s.ground) if (rectsHit(rx, ry, rw, rh, o.x + 3, GY - o.h, o.w - 6, o.h)) end();
        for (const o of s.air) {
          const uy = o.kind === 'low' ? GY - 52 : GY - 118;
          if (rectsHit(rx, ry, rw, rh, o.x - 20, uy - 12, 40, 22)) end();
        }
      }

      // ground line + moving hatch
      ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(0, GY); ctx.lineTo(W, GY); ctx.stroke();
      ctx.strokeStyle = 'rgba(74,59,82,.28)'; ctx.lineWidth = 2;
      for (let i = 0; i < 12; i++) {
        const x = i * 40 - (s.frame * s.speed) % 40;
        ctx.beginPath(); ctx.moveTo(x, GY + 12); ctx.lineTo(x + 18, GY + 12); ctx.stroke();
      }

      s.ground.forEach((o) => (o.kind === 'rock' ? drawRock(o) : drawBush(o)));
      s.air.forEach((o) => drawUfo(o.x, o.kind === 'low' ? GY - 52 : GY - 118, s.frame));
      drawRoo(ROO_X, GY + s.y, s.frame, !s.onG, s.duck && s.onG);

      ctx.fillStyle = INK; ctx.font = "16px 'IBM Plex Mono', monospace"; ctx.textAlign = 'right';
      ctx.fillText(String(s.score).padStart(5, '0'), W - 12, 28);

      raf = requestAnimationFrame(loop);
    };

    const { held, detach } = attachInput(canvas, {
      onKey: (code) => {
        if (code === 'Space' || code === 'ArrowUp' || code === 'KeyW') jump();
        if (code === 'ArrowDown' || code === 'KeyS') g.current.duck = true;
      },
      onKeyUp: (code) => {
        if (code === 'Space' || code === 'ArrowUp' || code === 'KeyW') g.current.hold = false;
        if (code === 'ArrowDown' || code === 'KeyS') g.current.duck = false;
      },
      onPointerDown: () => jump(),
    });
    // release the "held" flag when the pointer lets go, for the tap-to-jump path
    void held;

    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); detach(); };
  }, []);

  return (
    <div className="mini-game">
      <div className="mini-game__bar"><span>▸ outback.exe</span><span>score {score} · hi {best}</span></div>
      <div className="mini-game__screen">
        <canvas ref={canvasRef} width={W} height={H} tabIndex={0} aria-label="Outback Abduction — hop the rocks, dodge the saucers" />
        {status !== 'playing' && (
          <div className="mini-game__ov" onClick={() => canvasRef.current?.dispatchEvent(new Event('pointerdown'))}>
            <b>{status === 'over' ? `ABDUCTED · ${score}` : 'OUTBACK ABDUCTION'}</b>
            <span>SPACE / tap to hop · hold for height · ↓ to duck</span>
          </div>
        )}
      </div>
    </div>
  );
}
