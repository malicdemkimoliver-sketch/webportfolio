import { GraduationCap, Award } from 'lucide-react';
import { skillCategories, education, certifications } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-base-900/40">
      <div className="section-container">
        <p className="section-label">Skills</p>
        <h2 className="section-title">Skills & Competencies</h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat) => (
            <div key={cat.category} className="glass-card p-5">
              <h3 className="text-sm font-semibold text-white">{cat.category}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 text-accent-400">
              <GraduationCap size={18} />
              <h3 className="text-sm font-semibold uppercase tracking-wide">Education</h3>
            </div>
            <p className="mt-3 font-medium text-white">{education.degree}</p>
            <p className="text-sm text-slate-400">
              {education.school} · {education.dates}
            </p>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center gap-2 text-accent-400">
              <Award size={18} />
              <h3 className="text-sm font-semibold uppercase tracking-wide">Certifications</h3>
            </div>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
              {certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
