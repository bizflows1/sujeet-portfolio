import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Gate from './modes/Gate';
import DevMode from './modes/DevMode';
import HackMode from './modes/HackMode';
import BothMode from './modes/BothMode';
import NotFound from './modes/NotFound';

const MODE_BY_PATH: Record<string, string> = {
  '/dev': 'dev',
  '/hack': 'hack',
  '/all': 'all',
};

export default function App() {
  const location = useLocation();

  // Remember the last mode chosen, and jump to top on route change.
  useEffect(() => {
    const mode = MODE_BY_PATH[location.pathname];
    if (mode) {
      try { localStorage.setItem('sk-mode', mode); } catch { /* ignore */ }
    }
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <Routes>
      <Route path="/" element={<Gate />} />
      <Route path="/dev" element={<DevMode />} />
      <Route path="/hack" element={<HackMode />} />
      <Route path="/all" element={<BothMode />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
