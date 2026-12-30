import { skills } from '@/lib/data';

export default function Skills() {
  return (
    <section id="stack" className="px-5 py-20">
      <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-ink text-cream p-8 sm:p-12">
        <p className="font-serif italic text-blush text-lg">03 · Toolbox</p>
        <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-bold">What I work with</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, i) => (
            <div key={g.group}>
              <h3 className="flex items-center gap-2 text-sm font-semibold tracking-wide uppercase text-blush">
                <span className={`h-2.5 w-2.5 rounded-full ${['bg-orange', 'bg-teal', 'bg-plum', 'bg-rose', 'bg-orange', 'bg-teal'][i]}`} />
                {g.group}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span key={s} className="rounded-full border border-cream/25 px-3 py-1 text-sm">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
