import { useState } from 'react';
import { ExternalLink, Github, Maximize2 } from 'lucide-react';
import { personalProject } from '../data/portfolio';
import Lightbox from '../components/Lightbox';

const stages: { key: keyof typeof personalProject; label: string }[] = [
  { key: 'objectives', label: 'Challenge' },
  { key: 'methodology', label: 'Approach' },
  { key: 'analysisAreas', label: 'Analysis' },
  { key: 'findings', label: 'Insights' },
  { key: 'recommendations', label: 'Recommendations' },
];

export default function PersonalProject() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const lightboxItems = personalProject.images.map((img) => ({ src: img.src, alt: img.alt }));

  return (
    <section id="personal-project" className="py-24 bg-base-900/40">
      <div className="section-container">
        <p className="section-label">Featured Personal Project</p>
        <h2 className="section-title">{personalProject.title}</h2>
        <p className="mt-4 max-w-2xl text-slate-300">{personalProject.tagline}</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {personalProject.images.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setOpenIndex(idx)}
              className="group relative overflow-hidden rounded-xl border border-white/10"
              aria-label={`View full resolution screenshot: ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/40 group-hover:opacity-100">
                <Maximize2 className="text-white" size={24} />
              </span>
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Project Summary
            </h3>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="font-medium text-slate-200">Problem</dt>
                <dd className="mt-1 text-slate-400">{personalProject.problem}</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-200">Data Source</dt>
                <dd className="mt-1 text-slate-400">{personalProject.dataSource}</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-200">Tools</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {personalProject.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              {personalProject.liveUrl && (
                <a
                  href={personalProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  View Live Project <ExternalLink size={16} />
                </a>
              )}
              {personalProject.repoUrl && (
                <a
                  href={personalProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  View Repository <Github size={16} />
                </a>
              )}
            </div>
          </div>

          <div className="space-y-5">
            {stages.map((stage) => {
              const items = personalProject[stage.key] as string[];
              return (
                <div key={stage.label} className="glass-card p-5">
                  <h4 className="text-sm font-semibold text-accent-400">{stage.label}</h4>
                  <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-300">
                    {items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {openIndex !== null && (
        <Lightbox
          items={lightboxItems}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      )}
    </section>
  );
}
