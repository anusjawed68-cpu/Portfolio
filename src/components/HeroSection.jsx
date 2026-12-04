import React from 'react';
import { ArrowRight, Code2, Download, Layers, Terminal } from 'lucide-react';
import heroBg from '../assets/hero-bg.jpg';

export default function HeroSection({ profile, accent, scrollToSection, copyText, showToast }) {
  return (
    <section id="home" className="relative bg-[var(--page-bg)] border-b border-white/10 overflow-hidden">
      {/* Custom Studio Workspace Background Image */}
      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-right opacity-55 scale-[1.02] pointer-events-none select-none"
      />
      {/* Dark Left-to-Right Editorial Vignette + Subtle Accent Gradient Wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(90deg, color-mix(in srgb, var(--page-bg) 92%, transparent) 0%, color-mix(in srgb, var(--page-bg) 74%, transparent) 48%, color-mix(in srgb, var(--page-bg) 42%, transparent) 100%), linear-gradient(180deg, rgba(7,7,9,0.35) 0%, rgba(7,7,9,0.15) 60%, var(--page-bg) 100%), radial-gradient(ellipse 60% 50% at 82% 28%, ${accent.hexSoft}, transparent 65%)`,
        }}
      />
      <div className="absolute inset-0 bg-grid-obsidian opacity-35 pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                {[Code2, Layers, Terminal].map((Icon, i) => (
                  <span
                    key={i}
                    className="w-8 h-8 rounded-lg border flex items-center justify-center bg-black/40"
                    style={{ borderColor: accent.hexSoft, color: accent.hex }}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                ))}
              </div>
              <span
                className="inline-block -rotate-2 px-3 py-1 rounded text-[11px] font-mono font-bold uppercase tracking-widest text-black"
                style={{ backgroundColor: accent.hex }}
              >
                {profile.badge}
              </span>
            </div>

            <h1 className="text-5xl sm:text-7xl lg:text-[5.5rem] font-black uppercase tracking-tighter leading-[0.92]">
              <span className="block text-white">PORTFOLIO</span>
              <span className="block" style={{ color: accent.hex }}>
                CRAFTED.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed">
              <span className="text-white font-semibold">{profile.role}</span> based in{' '}
              <span className="text-white font-medium">{profile.location}</span>. {profile.bio}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-black transition-all duration-150 hover:translate-x-[2px] hover:translate-y-[2px]"
                style={{
                  backgroundColor: accent.hex,
                  boxShadow: '4px 4px 0px #ffffff',
                }}
              >
                Selected Works
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => {
                  copyText(profile.email);
                  showToast('CV request email copied');
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-[#111114] border border-white/25 transition-all duration-150 hover:translate-x-[2px] hover:translate-y-[2px]"
                style={{
                  boxShadow: `4px 4px 0px ${accent.hex}`,
                }}
              >
                <Download className="w-4 h-4" style={{ color: accent.hex }} />
                Download CV
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 animate-float-slow">
            <div
              className="rounded-2xl bg-[var(--card-bg)]/90 border border-white/15 p-5 space-y-4 backdrop-blur-sm"
              style={{ boxShadow: `0 20px 60px -20px ${accent.hexSoft}` }}
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-full overflow-hidden border-2 shrink-0 bg-gradient-to-b from-white/15 to-transparent"
                    style={{ borderColor: accent.hex }}
                  >
                    <img
                      src={profile.avatar}
                      alt={profile.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white tracking-tight">{profile.name}</div>
                    <div className="text-[10px] font-mono text-zinc-400">Frontend &amp; Full-Stack</div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ONLINE
                </span>
              </div>
              <div className="font-mono text-xs space-y-2.5 text-zinc-300">
                <div className="flex justify-between">
                  <span className="text-zinc-500">focus:</span>
                  <span className="text-white">React + Tailwind</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">motion:</span>
                  <span style={{ color: accent.hex }}>60fps CSS + DOM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">location:</span>
                  <span className="text-white">{profile.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">open_to:</span>
                  <span className="text-emerald-400">Freelance &amp; Roles</span>
                </div>
              </div>
              <div
                className="h-[2px] w-full rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${accent.gradFrom}, ${accent.gradTo}, transparent)`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
