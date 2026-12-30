import { experience } from '@/lib/data';

export default function Experience() {
  return (
    <section id="experience" className="px-5 py-20">
      <div className="mx-auto max-w-4xl">
        <p className="font-serif italic text-plum text-lg">04 · Experience</p>
        <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-bold">Where I&apos;ve worked</h2>
        <ol className="mt-10 relative border-l-2 border-ink/15 pl-8 space-y-10">
          {experience.map((e) => (
            <li key={e.company} className="relative">
              <span className="absolute -left-[2.6rem] top-1.5 h-4 w-4 rounded-full bg-orange border-4 border-cream" />
              <p className="text-sm font-semibold text-muted">{e.period} · {e.place}</p>
              <h3 className="mt-1 font-serif text-2xl font-bold">{e.role} <span className="text-plum italic">at {e.company}</span></h3>
              <ul className="mt-3 space-y-2 text-[15px] text-ink/80">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
