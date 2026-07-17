import { Briefcase } from 'lucide-react';
import { experience } from '../data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="section-container">
        <p className="section-label">Experience</p>
        <h2 className="section-title">Professional Experience</h2>

        <ol className="mt-10 space-y-10 border-l border-white/10 pl-8">
          {experience.map((job) => (
            <li key={`${job.company}-${job.dates}`} className="relative">
              <span className="absolute -left-[41px] flex h-8 w-8 items-center justify-center rounded-full bg-accent-500/15 text-accent-400 ring-4 ring-base-950">
                <Briefcase size={16} />
              </span>

              <div className="glass-card p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">{job.role}</h3>
                  <span className="text-sm text-slate-400">{job.dates}</span>
                </div>
                <p className="text-sm font-medium text-accent-400">
                  {job.company}
                  {job.location ? ` · ${job.location}` : ''}
                </p>

                <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-slate-300">
                  {job.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2">
                  {job.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
