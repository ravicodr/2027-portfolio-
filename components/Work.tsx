import { ExternalLink, Github } from 'lucide-react';
import { projects } from '@/lib/data';
import Reveal from './Reveal';

export default function Work() {
  return (
    <section id="work" className="relative px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal><p className="text-xs font-semibold uppercase tracking-[0.35em] text-blood">Selected work</p>
        <h2 className="mt-3 font-display text-6xl sm:text-7xl">Things I&apos;ve built</h2></Reveal>

        <div className="mt-12 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.1} className={i === 0 ? 'md:col-span-2' : ''}><article className={`group flex h-full flex-col bg-coal p-7 transition hover:bg-ash sm:p-9`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-steel">{p.kind}</span>
                <span className="font-display text-3xl text-white/20 transition group-hover:text-blood">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="mt-4 font-display text-4xl tracking-wide">{p.title}</h3>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-steel">{p.blurb}</p>
              <ul className="mt-4 space-y-2 text-sm text-fog/80">
                {p.highlights.map((h) => (<li key={h} className="flex gap-3"><span className="mt-2 h-px w-4 shrink-0 bg-blood" />{h}</li>))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.stack.map((t) => (<span key={t} className="border border-white/15 px-3 py-1 text-xs text-steel">{t}</span>))}
              </div>
              <div className="mt-6 flex gap-3">
                {p.demo && (<a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-blood px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-night">Live demo <ExternalLink size={14} /></a>)}
                {p.code && (<a href={p.code} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-white/30 px-5 py-2.5 text-sm font-semibold transition hover:border-blood hover:text-blood"><Github size={14} /> Code</a>)}
              </div>
            </article></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
