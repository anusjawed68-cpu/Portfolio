import React from 'react';
import { Menu, Palette, X } from 'lucide-react';
import { ACCENTS } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Stack' },
  { id: 'certifications', label: 'Awards' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  profile,
  accent,
  accentKey,
  setAccentKey,
  activeSection,
  mobileMenuOpen,
  setMobileMenuOpen,
  scrollToSection,
  progressBarRef,
}) {
  return (
    <header className="sticky top-0 z-40 bg-[var(--nav-bg)] backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="flex items-center gap-2 font-black tracking-tighter text-base sm:text-lg uppercase"
        >
          <span
            className="w-2.5 h-2.5 rounded-sm rotate-45 inline-block transition-transform duration-300 hover:rotate-90"
            style={{ backgroundColor: accent.hex }}
          />
          <span>{profile.name}</span>
        </button>

        <nav className="hidden md:flex items-center gap-7 text-xs font-mono uppercase tracking-widest">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="transition-colors duration-200 hover:text-white"
                style={{ color: active ? accent.hex : '#A1A1AA' }}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-full bg-white/[0.04] border border-white/10"
            aria-label="Accent color switcher"
          >
            {Object.values(ACCENTS).map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setAccentKey(a.id)}
                title={`${a.label} accent`}
                className={`w-4 h-4 rounded-full transition-transform ${
                  accentKey === a.id ? 'scale-125 ring-2 ring-white/80' : 'opacity-65 hover:opacity-100'
                }`}
                style={{ backgroundColor: a.hex }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg border border-white/15 text-zinc-200"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div className="h-[2px] w-full bg-white/5 relative overflow-hidden">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left will-change-transform"
          style={{
            transform: 'scaleX(0)',
            background: `linear-gradient(90deg, ${accent.gradFrom}, ${accent.gradTo})`,
            boxShadow: `0 0 12px ${accent.hexGlow}`,
          }}
        />
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A0A0D] border-b border-white/10 px-5 py-4 space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="text-left py-2 px-3 rounded-lg bg-white/[0.03] text-xs font-mono uppercase tracking-wider"
                style={{ color: activeSection === item.id ? accent.hex : '#D4D4D8' }}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-white/10">
            <span className="text-xs font-mono text-zinc-400 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5" /> Accent
            </span>
            <div className="flex items-center gap-2">
              {Object.values(ACCENTS).map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setAccentKey(a.id)}
                  className={`w-5 h-5 rounded-full ${accentKey === a.id ? 'ring-2 ring-white' : 'opacity-70'}`}
                  style={{ backgroundColor: a.hex }}
                  aria-label={a.label}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
