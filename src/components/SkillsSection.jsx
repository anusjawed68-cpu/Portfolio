import React from 'react';
import { SKILLS } from '../data/portfolioData';

export default function SkillsSection({
  accent,
  activeSkillIdx,
  hoveredSkill,
  setHoveredSkill,
  skillsRunwayRef,
  stackWatermarkRef,
  stackProgressBarRef,
  skillCardRefs,
  smoothScrollToY,
}) {
  const jumpToSkill = (idx) => {
    if (!skillsRunwayRef.current) return;
    const rect = skillsRunwayRef.current.getBoundingClientRect();
    const runwayTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, rect.height - window.innerHeight);
    const targetP = idx / Math.max(1, SKILLS.length - 1);
    smoothScrollToY(runwayTop + targetP * scrollable);
  };

  return (
    <section
      id="skills"
      ref={skillsRunwayRef}
      className="relative border-b border-white/10 min-h-[210vh]"
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden py-16">
        <div className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden">
          <span
            ref={stackWatermarkRef}
            className="outlined-watermark text-[7.5rem] sm:text-[13rem] lg:text-[18rem] font-black tracking-tighter leading-none will-change-transform"
          >
            STACK
          </span>
        </div>

        <div className="relative max-w-6xl w-full mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.3em] text-zinc-500 mb-2">
                02 // CAPABILITIES
              </p>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight">
                TECH <span style={{ color: accent.hex }}>STACK</span>
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400">
                Scroll to rotate arc
              </span>
              <div className="w-24 h-1 rounded-full bg-white/10 overflow-hidden">
                <div
                  ref={stackProgressBarRef}
                  className="h-full w-full origin-left rounded-full will-change-transform"
                  style={{
                    transform: 'scaleX(0.08)',
                    backgroundColor: accent.hex,
                  }}
                />
              </div>
            </div>
          </div>

          <div className="relative h-[320px] sm:h-[360px] flex items-center justify-center">
            {SKILLS.map((skill, idx) => {
              const isHovered = hoveredSkill === skill.name;
              const isCenter = activeSkillIdx === idx;
              return (
                <div
                  key={skill.name}
                  ref={(el) => {
                    skillCardRefs.current[idx] = el;
                  }}
                  data-interactive="true"
                  onMouseEnter={() => setHoveredSkill(skill.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  onClick={() => jumpToSkill(idx)}
                  className="absolute w-44 sm:w-52 rounded-2xl bg-[var(--card-bg)]/95 border border-white/12 p-5 overflow-hidden cursor-pointer select-none will-change-transform"
                  style={{ transition: 'border-color 220ms ease, box-shadow 220ms ease' }}
                >
                  <div
                    className="absolute -top-8 -right-8 w-28 h-28 rounded-full blur-2xl pointer-events-none transition-opacity duration-300"
                    style={{
                      background: skill.glow,
                      opacity: isHovered || isCenter ? 0.36 : 0.14,
                    }}
                  />
                  <div className="relative space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center font-mono font-black text-base border"
                        style={{
                          backgroundColor: `${skill.glow}1F`,
                          borderColor: `${skill.glow}66`,
                          color: skill.glow,
                        }}
                      >
                        {skill.short}
                      </div>
                      <span className="text-[10px] font-mono text-zinc-500">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">{skill.name}</h3>
                      <p className="text-[11px] font-mono text-zinc-400 mt-0.5">{skill.tag}</p>
                    </div>
                    <div
                      className="h-[2px] w-full rounded-full opacity-70"
                      style={{
                        background: `linear-gradient(90deg, ${skill.glow}, transparent)`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
            {SKILLS.map((skill, idx) => {
              const isCurrent = activeSkillIdx === idx;
              return (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() => jumpToSkill(idx)}
                  className="px-2.5 py-1 rounded-full text-[10px] font-mono border transition-all duration-200"
                  style={{
                    backgroundColor: isCurrent ? `${skill.glow}22` : 'rgba(255,255,255,0.02)',
                    borderColor: isCurrent ? skill.glow : 'rgba(255,255,255,0.1)',
                    color: isCurrent ? '#FFFFFF' : '#71717A',
                  }}
                >
                  {skill.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
