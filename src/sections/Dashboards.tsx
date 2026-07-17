import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { dashboardProjects } from '../data/portfolio';
import Lightbox from '../components/Lightbox';

export default function Dashboards() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const lightboxItems = dashboardProjects.map((d) => ({
    src: d.image,
    alt: `${d.title} dashboard screenshot`,
    title: d.title,
  }));

  return (
    <section id="dashboards" className="py-24">
      <div className="section-container">
        <p className="section-label">Dashboard Portfolio</p>
        <h2 className="section-title">Dashboards I've built</h2>
        <p className="mt-4 max-w-2xl text-slate-300">
          A selection of the executive and operational dashboards I have developed. Click any
          dashboard to view it full resolution.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {dashboardProjects.map((project, idx) => (
            <div key={project.id} className="glass-card overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenIndex(idx)}
                className="group relative block w-full"
                aria-label={`View full resolution: ${project.title}`}
              >
                <img
                  src={project.image}
                  alt={`${project.title} dashboard screenshot`}
                  loading="lazy"
                  className="aspect-video w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/40 group-hover:opacity-100">
                  <Maximize2 className="text-white" size={26} />
                </span>
              </button>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{project.context}</p>

                <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-slate-400">
                  {project.focus.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setOpenIndex(idx)}
                  className="mt-4 text-sm font-semibold text-accent-400 hover:text-accent-300"
                >
                  View Dashboard →
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-xs text-slate-500">
          Portfolio examples may use anonymized, aggregated, or demonstration data to protect
          confidential business information.
        </p>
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
