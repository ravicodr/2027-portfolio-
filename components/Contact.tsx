'use client';

import { useState } from 'react';
import { Send, Mail, Phone, Linkedin, Github } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { profile } from '@/lib/data';
import Reveal from './Reveal';

const field =
  'w-full border border-white/15 bg-night/80 px-4 py-3 text-sm text-fog placeholder:text-steel outline-none focus:border-blood transition';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Message sent! I'll get back to you soon.");
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        toast.error(data.error || 'Failed to send message');
      }
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const links = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: `${profile.phone} (call or WhatsApp)`, href: profile.phoneHref },
    { icon: Linkedin, label: 'LinkedIn', href: profile.linkedin },
    { icon: Github, label: 'github.com/ravicodr', href: profile.github },
  ];

  return (
    <section id="contact" className="relative overflow-hidden px-5 py-24">
      <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: "url('/gotham-dark.jpg')" }} />
      <div className="absolute inset-0 bg-gradient-to-b from-night via-night/40 to-night" />
      <Toaster position="top-center" />
      <Reveal className="relative mx-auto max-w-6xl"><div className="relative grid overflow-hidden border border-white/10 bg-night/70 backdrop-blur-sm lg:grid-cols-2">
        <div className="p-8 sm:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blood">Contact</p>
          <h2 className="mt-2 font-display text-6xl leading-none sm:text-7xl">Let&apos;s build something together</h2>
          <p className="mt-4 text-[15px] text-steel max-w-md">
            Tell me about your product or problem. I&apos;ll reply with a clear plan and a fixed quote.
          </p>
          <ul className="mt-8 space-y-3">
            {links.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                   className="inline-flex items-center gap-3 text-sm font-medium hover:text-blood transition-colors">
                  <span className="grid h-10 w-10 place-items-center bg-ash text-blood"><Icon size={18} /></span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <form onSubmit={onSubmit} className="border-t border-white/10 p-8 sm:p-12 space-y-4 lg:border-l lg:border-t-0">
          <div className="grid sm:grid-cols-2 gap-4">
            <input name="name" value={form.name} onChange={onChange} required placeholder="Your name" className={field} />
            <input name="email" type="email" value={form.email} onChange={onChange} required placeholder="Email" className={field} />
          </div>
          <input name="subject" value={form.subject} onChange={onChange} required minLength={5} placeholder="Subject" className={field} />
          <textarea name="message" value={form.message} onChange={onChange} required minLength={10} rows={5} placeholder="Tell me about your project" className={field} />
          <button disabled={loading}
                  className="inline-flex items-center gap-2 bg-blood px-7 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-night disabled:opacity-60">
            {loading ? 'Sending…' : 'Send message'} <Send size={15} />
          </button>
        </form>
      </div></Reveal>
    </section>
  );
}
