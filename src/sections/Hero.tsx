import { motion } from 'framer-motion';
import { ArrowDown, Download, Github, Linkedin } from 'lucide-react';
import { personalInfo, contactConfig } from '../data/portfolio';

const metrics = [
  { label: 'Rows analyzed daily', value: '10K+' },
  { label: 'Manual reporting cut', value: '30%' },
  { label: 'Fraud loss reduction', value: '40-50%' },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(650px circle at 15% 20%, rgba(59,130,246,0.16), transparent 55%), radial-gradient(600px circle at 85% 15%, rgba(139,92,246,0.14), transparent 55%)',
        }}
      />
      <div className="section-container grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">{personalInfo.title}</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight text-white sm:text-5xl">
            I transform complex business data into dashboards and decisions.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-300">{personalInfo.summary}</p>
          <p className="mt-3 text-sm text-accent-400">{contactConfig.availability}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#dashboards" className="btn-primary">
              View My Work <ArrowDown size={16} />
            </a>
            <a href={personalInfo.resumeUrl} download className="btn-secondary">
              Download Resume <Download size={16} />
            </a>
          </div>

          <div className="mt-6 flex items-center gap-4">
            {personalInfo.github && (
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-accent-400"
                aria-label="GitHub profile"
              >
                <Github size={20} />
              </a>
            )}
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-accent-400"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-col items-center"
        >
          {personalInfo.photo && (
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[28px] bg-gradient-to-br from-accent-500/40 via-accent-violet/30 to-accent-cyan/30 blur-xl"
              />
              <img
                src={personalInfo.photo}
                alt={`Portrait of ${personalInfo.name}, ${personalInfo.title}`}
                width={320}
                height={320}
                className="relative aspect-square w-56 rounded-3xl border border-white/15 object-cover shadow-2xl sm:w-64"
              />
            </div>
          )}

          <div className="glass-card mt-6 w-full max-w-xs p-5" aria-hidden="true">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Reporting Overview</span>
              <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-400">Live</span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {metrics.map((m) => (
                <div key={m.label} className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-center">
                  <p className="text-lg font-bold text-white">{m.value}</p>
                  <p className="mt-1 text-[10px] leading-tight text-slate-400">{m.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex h-16 items-end gap-1.5">
              {[40, 65, 50, 80, 60, 95, 70].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-accent-500/30 to-accent-400"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
