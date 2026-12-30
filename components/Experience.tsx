import Reveal from './Reveal';
import { experience, certification } from '@/lib/data';

export default function Experience() {
  return (
    <section id="experience" className="relative px-5 py-24">
      <div className="mx-auto max-w-4xl">
        <Reveal><p className="text-xs font-semibold uppercase tracking-[0.35em] text-blood">Experience</p>
        <h2 className="mt-3 font-display text-6xl sm:text-7xl">Where I&apos;ve worked</h2></Reveal>
        <ol className="relative mt-12 space-y-12 border-l border-white/15 pl-8">
          {experience.map((e) => (
            <li key={e.company} className="relative"><Reveal>
              <span className="absolute -left-[2.45rem] top-2 h-3 w-3 rotate-45 bg-blood" />
              <p className="text-xs font-semibold uppercase tracking-widest text-steel">{e.period} · {e.place}</p>
              <h3 className="mt-1 font-display text-3xl tracking-wide">{e.role} <span className="text-blood">/ {e.company}</span></h3>
              <ul className="mt-3 space-y-2 text-[15px] text-fog/80">
                {e.points.map((p) => (<li key={p} className="flex gap-3"><span className="mt-2 h-px w-4 shrink-0 bg-blood" />{p}</li>))}
              </ul>
            </Reveal></li>
          ))}
        </ol>
        <Reveal><p className="mt-12 border border-white/10 bg-white/[0.04] px-5 py-4 text-sm text-fog/80"><span className="font-semibold text-blood">Certification · </span>{certification}</p></Reveal>
      </div>
    </section>
  );
}
