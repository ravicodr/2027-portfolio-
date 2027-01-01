import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="relative px-5 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div className="red-pulse relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/profile.jpg" alt="Ravindra Jadhav, Senior Full Stack Developer" className="h-full w-full object-cover object-top grayscale contrast-125" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(8,8,10,0.9)_100%)]" />
            <div className="absolute inset-0 bg-gradient-to-t from-blood/30 via-transparent to-transparent mix-blend-multiply" />
            <div className="absolute inset-0 border border-white/15" />
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blood">About</p>
          <h2 className="mt-3 font-display text-6xl leading-none sm:text-7xl">Built in the dark,<br />shipped in the light</h2>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-steel">
            I&apos;m a full-stack engineer with 6+ years of experience, 5+ of them on the MERN stack. I build SaaS platforms,
            marketplaces and AI features end to end: clean APIs, solid payments, and interfaces people enjoy using.
          </p>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-steel">
            I clarify scope first, ship in small milestones with regular demos, and document what I build. Available
            immediately, and comfortable working in US time zones.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
