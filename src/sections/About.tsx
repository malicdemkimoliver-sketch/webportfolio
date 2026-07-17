import { CheckCircle2 } from 'lucide-react';
import { aboutParagraphs, aboutHighlights } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="section-container grid gap-12 lg:grid-cols-[1fr_0.8fr]">
        <div>
          <p className="section-label">About</p>
          <h2 className="section-title">Grounded in data, built for stakeholders</h2>
          <div className="mt-6 space-y-4 text-slate-300">
            {aboutParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
            Verified Highlights
          </h3>
          <ul className="mt-4 space-y-4">
            {aboutHighlights.map((h) => (
              <li key={h} className="flex items-start gap-3">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent-400" />
                <span className="text-sm text-slate-300">{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
