'use client';

import { useEffect, useState } from 'react';
import { ExternalLink, Github, X, Eye } from 'lucide-react';
import { projects } from '@/lib/data';
import Reveal from './Reveal';
import details from '@/lib/projectDetails.json';

type Detail = { shot: string; summary: string; layers: { name: string; items: string[]; note: string }[]; decisions: string[]; status: string };
const D = details as Record<string, Detail>;

export default function Work() {
  const [open, setOpen] = useState<number | null>(null);
  const [tab, setTab] = useState<'built' | 'preview'>('built');
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open]);
  const cur = open !== null ? projects[open] : null;
  const det = cur ? D[cur.title] : null;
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
              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" onClick={() => { setTab('built'); setOpen(i); }} className="inline-flex items-center gap-2 border border-blood px-5 py-2.5 text-sm font-semibold text-blood transition hover:bg-blood hover:text-white"><Eye size={14} /> Preview &amp; how it&apos;s built</button>
                {p.demo && D[p.title]?.status !== 'offline' && (<a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-blood px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-night">Live demo <ExternalLink size={14} /></a>)}
                {p.code && (<a href={p.code} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-white/30 px-5 py-2.5 text-sm font-semibold transition hover:border-blood hover:text-blood"><Github size={14} /> Code</a>)}
              </div>
            </article></Reveal>
          ))}
        </div>
      </div>

      {cur && det && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-6" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={`${cur.title} details`}>
          <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border border-white/15 bg-coal shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4 border-b border-white/10 p-5 sm:p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-blood">{cur.kind}</p>
                <h3 className="mt-1 font-display text-4xl tracking-wide sm:text-5xl">{cur.title}</h3>
              </div>
              <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="shrink-0 border border-white/20 p-2 transition hover:border-blood hover:text-blood"><X size={18} /></button>
            </div>
            <div className="flex gap-6 border-b border-white/10 px-5 text-sm font-semibold sm:px-6">
              {(['built', 'preview'] as const).map((t) => (
                <button key={t} type="button" onClick={() => setTab(t)} className={`-mb-px border-b-2 py-3 transition ${tab === t ? 'border-blood text-fog' : 'border-transparent text-steel hover:text-fog'}`}>{t === 'built' ? 'How it’s built' : 'Preview'}</button>
              ))}
            </div>
            <div className="overflow-y-auto p-5 sm:p-6">
              {tab === 'built' ? (
                <div className="space-y-7">
                  <p className="text-[15px] leading-relaxed text-fog/80">{det.summary}</p>
                  <div>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-steel">Architecture</p>
                    <div className="grid gap-2 md:grid-cols-4">
                      {det.layers.map((l, k) => (
                        <div key={l.name} className="relative border border-white/10 bg-white/[0.04] p-4">
                          <p className="font-display text-2xl text-blood">{l.name}</p>
                          <div className="mt-2 flex flex-wrap gap-1.5">{l.items.map((it) => <span key={it} className="border border-white/15 px-2 py-0.5 text-xs">{it}</span>)}</div>
                          <p className="mt-3 text-xs leading-relaxed text-steel">{l.note}</p>
                          {k < det.layers.length - 1 && <span aria-hidden className="absolute -bottom-2 left-1/2 z-10 -translate-x-1/2 text-blood md:-right-2 md:bottom-auto md:left-auto md:top-1/2 md:-translate-y-1/2 md:translate-x-0 rotate-90 md:rotate-0">→</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-steel">Key decisions</p>
                    <ul className="space-y-2 text-sm text-fog/80">{det.decisions.map((d) => (<li key={d} className="flex gap-3"><span className="mt-2 h-px w-4 shrink-0 bg-blood" />{d}</li>))}</ul>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {det.shot ? (
                    <div className="overflow-hidden border border-white/10">
                      <div className="flex items-center gap-2 border-b border-white/10 bg-ash px-3 py-2 text-xs text-steel"><span className="h-2.5 w-2.5 rounded-full bg-blood" /><span className="h-2.5 w-2.5 rounded-full bg-white/30" /><span className="h-2.5 w-2.5 rounded-full bg-white/30" /><span className="ml-2 truncate">{cur.demo}</span></div>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={det.shot} alt={`${cur.title} screenshot, a project by Ravindra Jadhav`} className="w-full" loading="lazy" />
                    </div>
                  ) : (
                    <div className="border border-white/10 bg-white/[0.04] p-6 text-sm text-steel">{det.status === 'private' ? 'There is no public demo for this project yet. A walkthrough is available on request.' : 'The hosted demo for this project is being redeployed. The full source and setup steps are on GitHub.'}</div>
                  )}
                  <div className="flex flex-wrap gap-3">
                    {cur.demo && det.status !== 'offline' && (<a href={cur.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-blood px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-night">Open live demo <ExternalLink size={14} /></a>)}
                    {cur.code && (<a href={cur.code} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-white/30 px-5 py-2.5 text-sm font-semibold transition hover:border-blood hover:text-blood"><Github size={14} /> View code</a>)}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
