'use client';
import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => setLight(document.documentElement.classList.contains('light')), []);

  const toggle = () => {
    const next = !light;
    document.documentElement.classList.toggle('light', next);
    try { localStorage.setItem('theme', next ? 'light' : 'dark'); } catch {}
    setLight(next);
  };

  return (
    <button type="button" onClick={toggle} aria-pressed={light} aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}
      title={light ? 'Dark theme' : 'Light theme'} className="grid h-9 w-9 place-items-center border border-line/20 text-fog transition hover:border-blood hover:text-blood">
      {light ? <Moon size={17} /> : <Sun size={17} />}
    </button>
  );
}
