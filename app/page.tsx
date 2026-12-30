import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Work from '@/components/Work';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <Hero />
      <div className="relative">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="fog absolute -left-1/4 top-[10%] h-[40vh] w-[150%] rounded-full bg-white/[0.04] blur-3xl" />
          <div className="fog absolute -right-1/4 top-[55%] h-[40vh] w-[150%] rounded-full bg-white/[0.035] blur-3xl [animation-delay:-9s]" />
        </div>
      <About />
      <Work />
      <Skills />
      <Experience />
      </div>
      <Contact />
      <Footer />
    </main>
  );
}
