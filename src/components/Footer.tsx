import { Github, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 bg-base-900/60 py-10">
      <div className="section-container flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-semibold text-white">{personalInfo.name}</p>
          <p className="text-sm text-slate-400">{personalInfo.title}</p>
        </div>

        <div className="flex items-center gap-4">
          {personalInfo.github && (
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-slate-400 hover:text-accent-400"
            >
              <Github size={20} />
            </a>
          )}
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="text-slate-400 hover:text-accent-400"
          >
            <Linkedin size={20} />
          </a>
        </div>

        <p className="text-xs text-slate-500">
          © {year} {personalInfo.name}. Built with React and deployed on GitHub Pages.
        </p>
      </div>
    </footer>
  );
}
