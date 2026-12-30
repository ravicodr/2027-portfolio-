'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '#work', label: 'Work' },
  { href: '#stack', label: 'Stack' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4">
      <nav className="mx-auto max-w-5xl flex items-center justify-between rounded-full bg-cream/85 backdrop-blur border border-ink/10 px-5 py-3 shadow-sm">
        <a href="#top" className="font-serif font-bold italic text-lg">
          Ravindra<span className="text-orange">.</span>
        </a>
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-orange transition-colors">{l.label}</a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="hidden md:inline-block rounded-full bg-ink text-cream text-sm font-semibold px-5 py-2 hover:bg-plum transition-colors">
          Hire me
        </a>
        <button className="md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <ul className="md:hidden mx-auto mt-2 max-w-5xl rounded-3xl bg-cream border border-ink/10 p-5 space-y-4 text-center font-medium">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
