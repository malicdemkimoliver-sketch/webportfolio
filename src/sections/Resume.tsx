import { Download, FileText } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export default function Resume() {
  return (
    <section id="resume" className="py-24">
      <div className="section-container">
        <p className="section-label">Resume</p>
        <h2 className="section-title">Full Resume</h2>

        <div className="glass-card mt-8 flex flex-col items-center gap-6 p-8 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent-500/15 text-accent-400">
              <FileText size={26} />
            </div>
            <div>
              <p className="font-semibold text-white">{personalInfo.name} — Resume</p>
              <p className="mt-1 max-w-md text-sm text-slate-400">
                A complete overview of my experience across BI analytics, data analysis, and risk
                review, including technical skills, employment history, and certifications.
              </p>
              {personalInfo.resumeLastUpdated && (
                <p className="mt-1 text-xs text-slate-500">
                  Last updated: {personalInfo.resumeLastUpdated}
                </p>
              )}
            </div>
          </div>

          <a href={personalInfo.resumeUrl} download className="btn-primary shrink-0">
            Download Resume <Download size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
