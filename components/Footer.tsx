import { profile } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="px-5 pb-10">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-steel">
        <p className="font-display text-xl tracking-widest text-fog">RJ<span className="text-blood">.</span></p>
        <p>© {new Date().getFullYear()} {profile.first} Jadhav · {profile.location}</p>
      </div>
    </footer>
  );
}
