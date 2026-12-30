'use client';

import { useState } from 'react';
import { Send, Mail, Phone, Linkedin, Github } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { profile } from '@/lib/data';

const field =
  'w-full rounded-2xl border border-ink/15 bg-cream px-4 py-3 text-sm outline-none focus:border-orange focus:ring-2 focus:ring-orange/30 transition';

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
    <section id="contact" className="px-5 py-20">
      <Toaster position="top-center" />
      <div className="mx-auto max-w-6xl grid lg:grid-cols-2 rounded-[2.5rem] overflow-hidden border border-ink/10">
        <div className="bg-blush p-8 sm:p-12">
          <p className="font-serif italic text-plum text-lg">05 · Contact</p>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-bold leading-tight">Let&apos;s build something together</h2>
          <p className="mt-4 text-[15px] text-ink/80 max-w-md">
            Tell me about your product or problem. I&apos;ll reply with a clear plan and a fixed quote.
          </p>
          <ul className="mt-8 space-y-3">
            {links.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                   className="inline-flex items-center gap-3 text-sm font-medium hover:text-plum transition-colors">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-cream"><Icon size={18} /></span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <form onSubmit={onSubmit} className="bg-cream p-8 sm:p-12 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <input name="name" value={form.name} onChange={onChange} required placeholder="Your name" className={field} />
            <input name="email" type="email" value={form.email} onChange={onChange} required placeholder="Email" className={field} />
          </div>
          <input name="subject" value={form.subject} onChange={onChange} required minLength={5} placeholder="Subject" className={field} />
          <textarea name="message" value={form.message} onChange={onChange} required minLength={10} rows={5} placeholder="Tell me about your project" className={field} />
          <button disabled={loading}
                  className="inline-flex items-center gap-2 rounded-full bg-ink text-cream px-7 py-3 text-sm font-semibold hover:bg-plum transition-colors disabled:opacity-60">
            {loading ? 'Sending…' : 'Send message'} <Send size={15} />
          </button>
        </form>
      </div>
    </section>
  );
}
