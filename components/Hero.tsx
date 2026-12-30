import { ArrowDownRight, Github, Linkedin, Mail, FileText } from 'lucide-react';
import { profile, stats } from '@/lib/data';

export default function Hero() {
  return (
    <section id="top" className="relative pt-28 pb-16 px-5 overflow-hidden">
      <div className="mx-auto max-w-6xl grid lg:grid-cols-[1.15fr_1fr] rounded-[2.5rem] overflow-hidden border border-ink/10 bg-blush">
        {/* left panel */}
        <div className="relative p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-cream/80 px-4 py-1.5 text-xs font-semibold tracking-wide">
            <span className="h-2 w-2 rounded-full bg-teal" /> Available for new projects
          </span>
          <h1 className="mt-6 leading-[0.95]">
            <span className="block font-serif italic font-bold text-6xl sm:text-7xl lg:text-8xl text-ink">{profile.first}</span>
            <span className="block font-sans font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tight text-ink">{profile.last}</span>
          </h1>
          <p className="mt-3 font-serif italic text-xl text-plum">{profile.role}</p>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink/80">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-ink text-cream px-6 py-3 text-sm font-semibold hover:bg-plum transition-colors">
              Start a project <ArrowDownRight size={16} />
            </a>
            <a href="#work" className="rounded-full border-2 border-ink px-6 py-3 text-sm font-semibold hover:bg-ink hover:text-cream transition-colors">
              View work
            </a>
            <a href="/resume.pdf" className="inline-flex items-center gap-2 rounded-full bg-cream/70 px-6 py-3 text-sm font-semibold hover:bg-cream transition-colors">
              <FileText size={16} /> Resume
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            {[
              { icon: Github, href: profile.github, label: 'GitHub' },
              { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
              { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} aria-label={label} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                 className="grid h-10 w-10 place-items-center rounded-full bg-cream/80 hover:bg-orange hover:text-white transition-colors">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* right panel */}
        <div className="relative min-h-[360px] bg-cream/60">
          <span className="absolute -top-10 -right-10 h-56 w-56 rounded-full bg-plum/80" />
          <span className="absolute top-24 left-10 h-20 w-20 rounded-full bg-teal" />
          <span className="absolute top-20 left-6 h-28 w-28 rounded-full border-2 border-orange" />
          <span className="absolute bottom-10 right-10 h-40 w-40 rounded-full bg-orange" />
          <div className="absolute inset-0 grid place-items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/profile.jpg" alt="Ravindra Jadhav"
                 className="relative h-64 w-64 sm:h-72 sm:w-72 rounded-full object-cover object-top border-[6px] border-cream shadow-xl" />
          </div>
          <span className="absolute top-6 right-8 font-serif text-4xl text-cream/90">01</span>
        </div>
      </div>

      {/* stats */}
      <div className="mx-auto mt-6 max-w-6xl grid grid-cols-3 gap-3 sm:gap-6">
        {stats.map((s) => (
          <div key={s.label} className="rounded-3xl border border-ink/10 bg-cream px-4 py-5 text-center">
            <div className="font-serif text-3xl sm:text-4xl font-bold">{s.value}</div>
            <div className="mt-1 text-xs sm:text-sm text-muted">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
