import Reveal from './Reveal';
import { skills } from '@/lib/data';

export default function Skills() {
  return (
    <section id="stack" className="relative px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal><p className="text-xs font-semibold uppercase tracking-[0.35em] text-blood">Toolbox</p>
        <h2 className="mt-3 font-display text-6xl sm:text-7xl">What I work with</h2></Reveal>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g) => (
            <Reveal key={g.group}><div className="border-t border-white/15 pt-5">
              <h3 className="font-display text-2xl tracking-widest text-blood">{g.group}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (<span key={s} className="bg-ash px-3 py-1.5 text-sm">{s}</span>))}
              </div>
            </div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
