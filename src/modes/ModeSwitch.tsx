import { Link } from 'react-router-dom';

/** Floating switcher so viewers can hop between modes without the gate. */
export default function ModeSwitch({ current }: { current: 'dev' | 'hack' | 'all' }) {
  return (
    <nav className="mode-switch" aria-label="Switch mode">
      <Link to="/dev" className={current === 'dev' ? 'active' : ''}>Builder</Link>
      <span className="sep">/</span>
      <Link to="/hack" className={current === 'hack' ? 'active' : ''}>Breaker</Link>
      <span className="sep">/</span>
      <Link to="/all" className={current === 'all' ? 'active' : ''}>Both</Link>
    </nav>
  );
}
