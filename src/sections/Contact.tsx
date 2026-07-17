import { useState, type FormEvent } from 'react';
import { Mail, Linkedin, Github, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { personalInfo, contactConfig } from '../data/portfolio';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sent'>('idle');
  const usingFormspree = Boolean(contactConfig.formspreeEndpoint);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (usingFormspree) {
      try {
        const res = await fetch(contactConfig.formspreeEndpoint, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' },
        });
        if (res.ok) {
          setStatus('sent');
          form.reset();
          return;
        }
      } catch {
        // fall through to mailto fallback below
      }
    }

    // mailto: fallback (no backend required)
    const subject = encodeURIComponent(String(data.get('subject') || 'Portfolio inquiry'));
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nCompany: ${data.get('company')}\n\n${data.get(
        'message'
      )}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setStatus('sent');
    form.reset();
  }

  return (
    <section id="contact" className="py-24 bg-base-900/40">
      <div className="section-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="section-label">Contact</p>
          <h2 className="section-title">Let's work together</h2>
          <p className="mt-4 text-slate-300">{contactConfig.availability}</p>

          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-accent-400" />
              <a href={`mailto:${personalInfo.email}`} className="hover:text-accent-400">
                {personalInfo.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Linkedin size={18} className="text-accent-400" />
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-400"
              >
                LinkedIn Profile
              </a>
            </li>
            {personalInfo.github && (
              <li className="flex items-center gap-3">
                <Github size={18} className="text-accent-400" />
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent-400"
                >
                  GitHub Profile
                </a>
              </li>
            )}
            <li className="flex items-center gap-3">
              <MapPin size={18} className="text-accent-400" />
              <span>{personalInfo.location}</span>
            </li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="glass-card space-y-4 p-6" aria-label="Contact form">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-300">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus-visible:border-accent-400"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-300">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus-visible:border-accent-400"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-slate-300">
                Company
              </label>
              <input
                id="company"
                name="company"
                type="text"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus-visible:border-accent-400"
              />
            </div>
            <div>
              <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-slate-300">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus-visible:border-accent-400"
              />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-300">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus-visible:border-accent-400"
            />
          </div>

          <button type="submit" className="btn-primary">
            Send Message <Send size={16} />
          </button>

          {status === 'sent' && (
            <p className="flex items-center gap-2 text-sm text-emerald-400" role="status">
              <CheckCircle2 size={16} /> Thanks — your email client should now be open to send the message.
            </p>
          )}

          {!usingFormspree && (
            <p className="text-xs text-slate-500">
              This form currently opens your email client. To accept submissions directly, add a
              Formspree endpoint in <code>src/data/portfolio.ts</code> (
              <code>contactConfig.formspreeEndpoint</code>).
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
