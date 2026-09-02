import { useEffect, useRef } from 'react';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Shared preloader plumbing: auto-dismiss after `total` ms, or on any keypress.
 *
 * NOTE: the keyboard skip is armed a beat late on purpose — the gate button's
 * own click/keypress would otherwise bubble in on mount and kill the sequence
 * before it draws a single frame (same trap HackMode documents).
 * `done` is held in a ref so a re-rendering parent can't restart the timers.
 */
export function useBootSkip(total: number, done: () => void) {
  const cb = useRef(done);
  cb.current = done;

  useEffect(() => {
    const fire = () => cb.current();
    const end = setTimeout(fire, total);
    const arm = setTimeout(() => window.addEventListener('keydown', fire), 600);
    return () => {
      clearTimeout(end);
      clearTimeout(arm);
      window.removeEventListener('keydown', fire);
    };
  }, [total]);
}
