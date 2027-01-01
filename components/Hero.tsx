import { ArrowDownRight, Github, Linkedin, Mail, FileText, MessageCircle } from 'lucide-react';
import RainGlass from './RainGlass';
import { profile, stats } from '@/lib/data';

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-night">
      <div className="relative min-h-[max(100svh,820px)] md:min-h-[100svh]">
        {/* artwork */}
        <div data-rain-art className="absolute inset-0 -z-30 bg-night bg-no-repeat bg-[length:auto_44%] bg-[position:50%_-14px] md:top-14 md:left-[32%] md:bg-cover md:bg-center md:[mask-image:linear-gradient(to_right,transparent,black_30%)]" style={{ backgroundImage: "url('/hero.jpg')" }} />
        <RainGlass src="/hero.jpg" />
        {/* fog + lightning */}
        <div className="fog absolute -left-1/4 bottom-[8%] -z-10 h-[30%] w-[150%] rounded-full bg-line/[0.07] blur-3xl" />
        <div className="fog absolute -right-1/4 bottom-[26%] -z-10 h-[24%] w-[150%] rounded-full bg-line/[0.05] blur-3xl [animation-delay:-11s]" />
        <div className="lightning pointer-events-none absolute inset-0 -z-10 bg-white/70 mix-blend-soft-light" />
        {/* vignette + text legibility */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_62%_55%,transparent_30%,rgb(var(--night)/0.85)_100%)]" />
        <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-night/90 via-night/40 to-transparent md:block lg:via-night/20" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night via-night/40 via-45% to-transparent md:hidden" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" />

        <div className="relative z-10 mx-auto flex min-h-[max(100svh,820px)] md:min-h-[100svh] max-w-6xl flex-col justify-end px-6 pb-24 pt-32 lg:justify-center lg:pb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blood">Available for new projects</p>
          <h1 className="mt-3 font-display leading-[0.86] text-fog">
            <span className="block text-7xl sm:text-8xl xl:text-[9.5rem]">Ravindra</span>{' '}
            <span className="block text-7xl text-transparent [-webkit-text-stroke:2px_rgb(var(--fog))] sm:text-8xl xl:text-[9.5rem]">Jadhav</span>
          </h1>
          <p className="mt-4 font-display text-2xl tracking-[0.3em] text-steel">{profile.role}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-fog/70">{profile.tagline}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#contact" className="red-pulse inline-flex items-center gap-2 bg-blood px-6 py-3 text-sm font-semibold text-white transition hover:bg-fog hover:text-night">
              Start a project <ArrowDownRight size={16} />
            </a>
            <a href="#work" className="border border-line/40 px-6 py-3 text-sm font-semibold transition hover:border-blood hover:text-blood">View work</a>
            <a href="/resume.pdf" className="inline-flex items-center gap-2 px-3 py-3 text-sm font-semibold text-steel transition hover:text-fog"><FileText size={16} /> Resume</a>
          </div>
          <div className="mt-6 flex items-center gap-4 text-steel">
            {[
              { icon: MessageCircle, href: profile.whatsapp, label: 'WhatsApp' },
              { icon: Github, href: profile.github, label: 'GitHub' },
              { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
              { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} aria-label={label} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="transition hover:text-blood"><Icon size={20} /></a>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-3 border-y border-line/10 bg-night">
        {stats.map((s) => (
          <div key={s.label} className="border-r border-line/10 px-4 py-6 text-center last:border-r-0">
            <div className="font-display text-4xl text-blood sm:text-5xl">{s.value}</div>
            <div className="mt-1 text-xs uppercase tracking-widest text-steel">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
