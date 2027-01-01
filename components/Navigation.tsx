'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const links = [
  { href: '#work', label: 'Work' },
  { href: '#stack', label: 'Stack' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-night/70 backdrop-blur-md border-b border-line/10">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#top" className="font-display text-2xl tracking-widest">RJ<span className="text-blood">.</span></a>
        <ul className="hidden items-center gap-8 text-sm font-medium md:flex">
          {links.map((l) => (
            <li key={l.href}><a href={l.href} className="text-steel transition hover:text-blood">{l.label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
        <ThemeToggle />
        <a href="#contact" className="hidden bg-blood px-5 py-2 text-sm font-semibold text-white transition hover:bg-fog hover:text-night md:inline-block">Hire me</a>
        <button className="md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </nav>
      {open && (
        <ul className="space-y-4 border-t border-line/10 bg-night px-5 py-5 text-center md:hidden">
          {links.map((l) => (<li key={l.href}><a href={l.href} onClick={() => setOpen(false)}>{l.label}</a></li>))}
        </ul>
      )}
    </header>
  );
}
