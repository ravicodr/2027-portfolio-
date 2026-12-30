import { ExternalLink, Github } from 'lucide-react';
import { projects } from '@/lib/data';

const toneBg = { peach: 'bg-blush', teal: 'bg-[#bfe3df]', orange: 'bg-[#fbd3b5]', purple: 'bg-[#dccaef]' } as const;

export default function Work() {
  return (
    <section id="work" className="px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-serif italic text-plum text-lg">02 · Selected work</p>
        <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-bold">Things I&apos;ve built</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <article key={p.title}
                     className={`${toneBg[p.tone]} rounded-[2rem] border border-ink/10 p-7 sm:p-8 flex flex-col ${i === 0 || i === projects.length - 1 ? 'md:col-span-2' : ''}`}>
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full bg-cream/80 px-3 py-1 text-xs font-semibold">{p.kind}</span>
                <span className="font-serif text-2xl text-ink/50">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="mt-4 font-serif text-3xl font-bold">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/80 max-w-2xl">{p.blurb}</p>
              <ul className="mt-4 space-y-2 text-sm text-ink/80">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />{h}</li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <span key={t} className="rounded-full bg-cream/70 px-3 py-1 text-xs font-medium">{t}</span>
                ))}
              </div>
              <div className="mt-6 flex gap-3 pt-1">
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer"
                     className="inline-flex items-center gap-2 rounded-full bg-ink text-cream px-5 py-2.5 text-sm font-semibold hover:bg-plum transition-colors">
                    Live demo <ExternalLink size={14} />
                  </a>
                )}
                {p.code && (
                  <a href={p.code} target="_blank" rel="noreferrer"
                     className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-5 py-2 text-sm font-semibold hover:bg-ink hover:text-cream transition-colors">
                    <Github size={14} /> Code
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
