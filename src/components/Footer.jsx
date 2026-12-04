import React from 'react';
import { ArrowUp, Github } from 'lucide-react';

export default function Footer({ profile, accent, scrollToSection }) {
  return (
    <footer className="relative pt-14 pb-10 overflow-hidden">
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[540px] h-[220px] rounded-full blur-[120px] opacity-20 pointer-events-none"
        style={{ background: accent.hex }}
      />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-400">
          <div className="flex flex-wrap items-center justify-center gap-5">
            {['home', 'about', 'skills', 'projects', 'contact'].map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => scrollToSection(sec)}
                className="uppercase tracking-wider hover:text-white transition-colors"
              >
                {sec}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/15 hover:border-white/40 text-white transition-colors"
          >
            Back to Top
            <ArrowUp className="w-3.5 h-3.5" style={{ color: accent.hex }} />
          </button>
        </div>

        <div className="text-center select-none overflow-hidden py-2">
          <div className="footer-beam-text text-5xl sm:text-8xl lg:text-[7.5rem] font-black uppercase tracking-tighter leading-none">
            {profile.name}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-white/10 text-[11px] font-mono text-zinc-500">
          <span>© {new Date().getFullYear()} {profile.name} — React &amp; Tailwind CSS</span>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
          >
            <Github className="w-3.5 h-3.5" style={{ color: accent.hex }} />
            <span>github.com/anusjawed68-cpu</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
