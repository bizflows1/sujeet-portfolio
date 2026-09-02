// Shared plumbing for the arcade games — input that reacts on the first press
// and a few drawing helpers, so every game feels the same under the hand.

const GAME_KEYS = new Set([
  'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
  'KeyW', 'KeyA', 'KeyS', 'KeyD',
]);

export type InputHandlers = {
  onKey?: (code: string) => void;
  onKeyUp?: (code: string) => void;
  onPointerDown?: (e: PointerEvent) => void;
  onPointerMove?: (e: PointerEvent) => void;
};

/**
 * Wires a canvas for play. The important part is the hover-focus: without it the
 * first keypress is eaten just to focus the canvas, which reads as input lag.
 * Held keys are exposed as a live Set so games can move per-frame instead of
 * waiting on the OS key-repeat delay.
 */
export function attachInput(canvas: HTMLCanvasElement, h: InputHandlers) {
  const held = new Set<string>();

  const focus = () => { if (document.activeElement !== canvas) canvas.focus({ preventScroll: true }); };
  const onEnter = () => focus();
  const onKeyDown = (e: KeyboardEvent) => {
    if (GAME_KEYS.has(e.code)) e.preventDefault();
    if (e.repeat) return;          // games handle repeat themselves, at frame rate
    held.add(e.code);
    h.onKey?.(e.code);
  };
  const onKeyUp = (e: KeyboardEvent) => { held.delete(e.code); h.onKeyUp?.(e.code); };
  const onBlur = () => held.clear();
  const onDown = (e: PointerEvent) => { focus(); h.onPointerDown?.(e); };
  const onMove = (e: PointerEvent) => h.onPointerMove?.(e);

  canvas.addEventListener('pointerenter', onEnter);
  canvas.addEventListener('keydown', onKeyDown);
  canvas.addEventListener('keyup', onKeyUp);
  canvas.addEventListener('blur', onBlur);
  canvas.addEventListener('pointerdown', onDown);
  if (h.onPointerMove) canvas.addEventListener('pointermove', onMove);

  const detach = () => {
    canvas.removeEventListener('pointerenter', onEnter);
    canvas.removeEventListener('keydown', onKeyDown);
    canvas.removeEventListener('keyup', onKeyUp);
    canvas.removeEventListener('blur', onBlur);
    canvas.removeEventListener('pointerdown', onDown);
    canvas.removeEventListener('pointermove', onMove);
  };
  return { held, detach };
}

/** Frame-rate-independent step, clamped so a background tab can't teleport things. */
export function makeClock() {
  let last = performance.now();
  return () => {
    const now = performance.now();
    const dt = Math.min(3, (now - last) / 16.667); // in 60fps frames
    last = now;
    return dt;
  };
}

export function roundRect(
  ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number,
) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export const fillStroke = (
  ctx: CanvasRenderingContext2D, fill: string, stroke?: string, width = 2,
) => {
  ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
};

export const rectsHit = (
  ax: number, ay: number, aw: number, ah: number,
  bx: number, by: number, bw: number, bh: number,
) => ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
