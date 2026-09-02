import { useEffect, useMemo, useState } from 'react';

const SOLVED = [1, 2, 3, 4, 5, 6, 7, 8, 0];
const adj = (a: number, b: number) => {
  const [ra, ca] = [Math.floor(a / 3), a % 3];
  const [rb, cb] = [Math.floor(b / 3), b % 3];
  return Math.abs(ra - rb) + Math.abs(ca - cb) === 1;
};
function shuffle(): number[] {
  const t = [...SOLVED];
  let blank = 8;
  for (let i = 0; i < 120; i++) {
    const nbrs = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((x) => adj(x, blank));
    const pick = nbrs[Math.floor(Math.random() * nbrs.length)];
    [t[blank], t[pick]] = [t[pick], t[blank]];
    blank = pick;
  }
  return t;
}

export default function SlidePuzzle() {
  const [tiles, setTiles] = useState<number[]>(() => shuffle());
  const [moves, setMoves] = useState(0);
  const won = useMemo(() => tiles.every((v, i) => v === SOLVED[i]), [tiles]);

  const click = (i: number) => {
    if (won) return;
    const blank = tiles.indexOf(0);
    if (!adj(i, blank)) return;
    const t = [...tiles];
    [t[blank], t[i]] = [t[i], t[blank]];
    setTiles(t); setMoves((m) => m + 1);
  };
  const restart = () => { setTiles(shuffle()); setMoves(0); };

  // arrows push a neighbour into the gap — the direction is the way the TILE moves
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const off = { ArrowUp: 3, ArrowDown: -3, ArrowLeft: 1, ArrowRight: -1 }[e.key];
      if (off === undefined) return;
      e.preventDefault();
      const blank = tiles.indexOf(0);
      const from = blank + off;
      if (from < 0 || from > 8 || !adj(from, blank)) return;
      const t = [...tiles];
      [t[blank], t[from]] = [t[from], t[blank]];
      setTiles(t); setMoves((m) => m + 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tiles]);

  return (
    <div className="mini-game">
      <div className="mini-game__bar">
        <span>▸ slide-puzzle</span>
        <span>moves {moves}{won ? ' · solved!' : ''} · <button className="puzzle__reset" onClick={restart}>shuffle</button></span>
      </div>
      <div className="puzzle">
        {tiles.map((v, i) => (
          <button key={i} className={`puzzle__tile ${v === 0 ? 'blank' : ''} ${won ? 'won' : ''}`} onClick={() => click(i)} disabled={v === 0}>
            {v !== 0 ? v : ''}
          </button>
        ))}
      </div>
    </div>
  );
}
