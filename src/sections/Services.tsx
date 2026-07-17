import {
  LayoutDashboard,
  Repeat,
  Database,
  ShieldAlert,
  Sparkles,
  FileBarChart2,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import { services } from '../data/portfolio';

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  Repeat,
  Database,
  ShieldAlert,
  Sparkles,
  FileBarChart2,
  TrendingUp,
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-base-900/40">
      <div className="section-container">
        <p className="section-label">Services</p>
        <h2 className="section-title">How I help stakeholders</h2>
        <p className="mt-4 max-w-2xl text-slate-300">
          Each service below maps directly to work I have done — not just tools I know.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon] ?? Sparkles;
            return (
              <div key={service.title} className="glass-card flex flex-col p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500/15 text-accent-400">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm text-slate-300">{service.description}</p>
                <p className="mt-3 text-sm font-medium text-accent-400">{service.outcome}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
