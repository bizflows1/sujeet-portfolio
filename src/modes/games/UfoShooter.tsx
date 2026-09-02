import { useEffect, useRef, useState } from 'react';
import { attachInput, makeClock, rectsHit } from './lib';

// Hold to fire, steer with the keys or the mouse. The ship is a proper
// interceptor now — nose, swept wings, canopy, twin engines — not a triangle.
const W = 340, H = 440;
const SHIP_Y = H - 46;
const SHOT_MS = 130;

type Status = 'ready' | 'playing' | 'over';
type Ufo = { x: number; y: number; ty: number; alive: boolean };
type Spark = { x: number; y: number; vx: number; vy: number; life: number };

export default function UfoShooter() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<Status>('ready');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  const g = useRef({
    px: W / 2, vx: 0, aim: null as number | null, cool: 0, thrust: 0,
    bullets: [] as { x: number; y: number }[],
    ufos: [] as Ufo[], sparks: [] as Spark[],
    stars: [] as { x: number; y: number; z: number }[],
    frame: 0, score: 0, dir: 1, wave: 1, status: 'ready' as Status,
  });

  useEffect(() => { try { setBest(Number(localStorage.getItem('sk-ufo-best') || 0)); } catch { /* */ } }, []);

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let raf = 0;
    const clock = makeClock();
    const s = g.current;

    s.stars = Array.from({ length: 60 }, () => ({ x: Math.random() * W, y: Math.random() * H, z: 0.4 + Math.random() * 1.6 }));

    const spawnWave = () => {
      const cols = 5, rows = Math.min(3, 1 + Math.floor(s.wave / 2));
      const gap = W / cols;
      s.ufos = [];
      for (let r = 0; r < rows; r++) {
        for (let i = 0; i < cols; i++) s.ufos.push({ x: gap * i + gap / 2, y: 42 + r * 40, ty: 42 + r * 40, alive: true });
      }
    };
    const reset = () => {
      s.px = W / 2; s.vx = 0; s.bullets = []; s.sparks = []; s.frame = 0; s.score = 0; s.dir = 1; s.wave = 1;
      spawnWave();
    };
    const start = () => { reset(); s.status = 'playing'; setStatus('playing'); setScore(0); };
    const end = () => {
      if (s.status !== 'playing') return;
      s.status = 'over'; setStatus('over');
      setBest((b) => {
        const nb = Math.max(b, s.score);
        try { localStorage.setItem('sk-ufo-best', String(nb)); } catch { /* */ }
        return nb;
      });
    };
    const shoot = () => {
      if (s.status !== 'playing') { start(); return; }
      if (s.cool > 0 || s.bullets.length >= 7) return;
      s.bullets.push({ x: s.px, y: SHIP_Y - 18 });
      s.cool = SHOT_MS;
    };
    const burst = (x: number, y: number) => {
      for (let i = 0; i < 12; i++) {
        const a = (Math.PI * 2 * i) / 12 + Math.random();
        const v = 1.4 + Math.random() * 2.4;
        s.sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1 });
      }
    };

    /* ---------- sprites ---------- */

    const drawShip = (x: number, y: number, lean: number, thrust: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(lean * 0.05);

      // engine flare
      if (thrust > 0.05) {
        const f = 10 + thrust * 12 + Math.random() * 4;
        const grd = ctx.createLinearGradient(0, 8, 0, 8 + f);
        grd.addColorStop(0, 'rgba(92,200,255,.95)');
        grd.addColorStop(1, 'rgba(92,200,255,0)');
        ctx.fillStyle = grd;
        [-8, 8].forEach((ox) => {
          ctx.beginPath();
          ctx.moveTo(ox - 4, 8); ctx.lineTo(ox + 4, 8); ctx.lineTo(ox, 8 + f);
          ctx.closePath(); ctx.fill();
        });
      }

      ctx.lineJoin = 'round';
      // swept wings
      ctx.beginPath();
      ctx.moveTo(0, -6);
      ctx.lineTo(17, 6); ctx.lineTo(15, 11); ctx.lineTo(5, 9);
      ctx.lineTo(5, 12); ctx.lineTo(-5, 12); ctx.lineTo(-5, 9);
      ctx.lineTo(-15, 11); ctx.lineTo(-17, 6);
      ctx.closePath();
      ctx.fillStyle = '#2f6f96'; ctx.fill();

      // fuselage
      ctx.beginPath();
      ctx.moveTo(0, -16);
      ctx.quadraticCurveTo(6, -8, 6.5, 6);
      ctx.lineTo(4, 10); ctx.lineTo(-4, 10); ctx.lineTo(-6.5, 6);
      ctx.quadraticCurveTo(-6, -8, 0, -16);
      ctx.closePath();
      ctx.fillStyle = '#5cc8ff'; ctx.fill();
      // highlight down the spine
      ctx.beginPath();
      ctx.moveTo(0, -15); ctx.quadraticCurveTo(2.6, -6, 2.4, 8);
      ctx.lineTo(0, 8); ctx.closePath();
      ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill();
      // canopy
      ctx.beginPath();
      ctx.ellipse(0, -5, 3.4, 5.4, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#0b1f2e'; ctx.fill();
      ctx.beginPath();
      ctx.ellipse(-1, -6.5, 1.3, 2.2, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(168,230,207,.85)'; ctx.fill();
      // engine nozzles
      ctx.fillStyle = '#1d3a4d';
      [-8, 8].forEach((ox) => { ctx.beginPath(); ctx.roundRect(ox - 4, 4, 8, 6, 2); ctx.fill(); });
      ctx.restore();
    };

    const drawUfo = (u: Ufo, t: number) => {
      ctx.save();
      ctx.translate(u.x, u.y + Math.sin(t * 0.05 + u.x) * 2);
      // glow
      const grd = ctx.createRadialGradient(0, 2, 2, 0, 2, 22);
      grd.addColorStop(0, 'rgba(255,92,240,.35)');
      grd.addColorStop(1, 'rgba(255,92,240,0)');
      ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(0, 2, 22, 0, Math.PI * 2); ctx.fill();
      // dome
      ctx.beginPath(); ctx.ellipse(0, -3, 8, 7, 0, Math.PI, 0); ctx.closePath();
      ctx.fillStyle = 'rgba(168,230,207,.9)'; ctx.fill();
      ctx.beginPath(); ctx.ellipse(-2.5, -6, 2, 2.6, -0.4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill();
      // hull
      ctx.beginPath(); ctx.ellipse(0, -1, 17, 6, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#ff5cf0'; ctx.fill();
      ctx.beginPath(); ctx.ellipse(0, -2.6, 17, 3.4, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fill();
      // running lights
      [-10, 0, 10].forEach((lx, i) => {
        ctx.beginPath(); ctx.arc(lx, 2.5, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = Math.floor(t * 0.08 + i) % 3 === 0 ? '#fff2a8' : 'rgba(255,255,255,.45)';
        ctx.fill();
      });
      ctx.restore();
    };

    /* ---------- loop ---------- */

    const loop = () => {
      const dt = clock();
      ctx.fillStyle = '#0b0b18'; ctx.fillRect(0, 0, W, H);

      s.stars.forEach((st) => {
        st.y = (st.y + st.z * (s.status === 'playing' ? 1 : 0.3) * dt) % H;
        ctx.fillStyle = `rgba(255,255,255,${0.2 + st.z * 0.3})`;
        ctx.fillRect(st.x, st.y, st.z > 1.2 ? 2 : 1, st.z > 1.2 ? 2 : 1);
      });

      if (s.cool > 0) s.cool -= dt * 16.7;

      if (s.status === 'playing') {
        s.frame += dt;

        // steering: held keys move continuously, the mouse pulls the ship along
        const accel = 1.5, maxV = 6.4;
        if (held.has('ArrowLeft') || held.has('KeyA')) s.vx = Math.max(-maxV, s.vx - accel * dt);
        else if (held.has('ArrowRight') || held.has('KeyD')) s.vx = Math.min(maxV, s.vx + accel * dt);
        else if (s.aim !== null) s.vx = (s.aim - s.px) * 0.32;
        else s.vx *= Math.pow(0.82, dt);
        s.px = Math.max(20, Math.min(W - 20, s.px + s.vx * dt));
        s.thrust = Math.min(1, Math.abs(s.vx) / maxV + 0.35);

        if (held.has('Space')) shoot();

        // formation
        let bump = false;
        const step = 0.55 + s.wave * 0.12;
        s.ufos.forEach((u) => { u.x += s.dir * step * dt; if (u.x < 20 || u.x > W - 20) bump = true; });
        if (bump) { s.dir *= -1; s.ufos.forEach((u) => { u.ty += 14; }); }
        s.ufos.forEach((u) => { u.y += (u.ty - u.y) * Math.min(1, 0.09 * dt); });

        s.bullets.forEach((b) => { b.y -= 9 * dt; });
        s.bullets = s.bullets.filter((b) => b.y > -12);

        for (const b of s.bullets) {
          for (const u of s.ufos) {
            if (!u.alive) continue;
            if (rectsHit(b.x - 2, b.y - 6, 4, 12, u.x - 16, u.y - 8, 32, 16)) {
              u.alive = false; b.y = -99; burst(u.x, u.y);
              s.score++; setScore(s.score);
            }
          }
        }
        s.ufos = s.ufos.filter((u) => u.alive);
        if (s.ufos.length === 0) { s.wave++; spawnWave(); }
        for (const u of s.ufos) if (u.y > SHIP_Y - 26) end();
      }

      s.sparks.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.life -= 0.045 * dt; });
      s.sparks = s.sparks.filter((p) => p.life > 0);

      s.ufos.forEach((u) => drawUfo(u, s.frame));

      ctx.fillStyle = '#fff';
      s.bullets.forEach((b) => {
        ctx.fillStyle = 'rgba(168,230,207,.55)'; ctx.fillRect(b.x - 2.5, b.y - 2, 5, 14);
        ctx.fillStyle = '#eaffef'; ctx.fillRect(b.x - 1, b.y, 2, 10);
      });

      s.sparks.forEach((p) => {
        ctx.fillStyle = `rgba(255,${Math.floor(150 + p.life * 90)},120,${p.life})`;
        ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
      });

      drawShip(s.px, SHIP_Y, s.vx, s.status === 'playing' ? s.thrust : 0.25);

      ctx.fillStyle = '#a8e6cf'; ctx.font = "16px 'IBM Plex Mono', monospace"; ctx.textAlign = 'left';
      ctx.fillText('kills ' + s.score, 10, 24);
      ctx.textAlign = 'right';
      ctx.fillText('wave ' + s.wave, W - 10, 24);

      raf = requestAnimationFrame(loop);
    };

    const { held, detach } = attachInput(canvas, {
      onKey: (code) => { if (code === 'Space') shoot(); },
      onPointerDown: () => shoot(),
      onPointerMove: (e) => {
        const r = canvas.getBoundingClientRect();
        s.aim = Math.max(20, Math.min(W - 20, ((e.clientX - r.left) / r.width) * W));
      },
    });
    const clearAim = () => { s.aim = null; };
    canvas.addEventListener('pointerleave', clearAim);

    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); detach(); canvas.removeEventListener('pointerleave', clearAim); };
  }, []);

  return (
    <div className="mini-game">
      <div className="mini-game__bar"><span>▸ ufo-defense</span><span>kills {score} · hi {best}</span></div>
      <div className="mini-game__screen">
        <canvas ref={canvasRef} width={W} height={H} tabIndex={0} aria-label="UFO defense — hold to fire" />
        {status !== 'playing' && (
          <div className="mini-game__ov" onClick={() => canvasRef.current?.dispatchEvent(new Event('pointerdown'))}>
            <b>{status === 'over' ? `INVADED · ${score} kills` : 'UFO DEFENSE'}</b>
            <span>mouse / ← → to steer · hold SPACE to {status === 'over' ? 'retry' : 'fire'}</span>
          </div>
        )}
      </div>
    </div>
  );
}
