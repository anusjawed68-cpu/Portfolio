import React from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import ProjectPreview from './ProjectPreview';

const CATEGORIES = ['All', 'Web App', 'Design System', 'E-Commerce', 'Finance'];

export default function ProjectsSection({
  accent,
  projectFilter,
  setProjectFilter,
  filteredProjects,
  onSelectProject,
  projectsRunwayRef,
  projectViewportRef,
  projectTrackRef,
  projectProgressBarRef,
  scrollProjectTrack,
}) {
  return (
    <section
      id="projects"
      ref={projectsRunwayRef}
      className="relative border-b border-white/10"
      style={{
        minHeight:
          filteredProjects.length > 1
            ? `${Math.max(170, filteredProjects.length * 52)}vh`
            : '100vh',
      }}
    >
      <div className="sticky top-0 min-h-screen flex flex-col justify-center overflow-hidden py-16">
        <div className="max-w-6xl w-full mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.3em] text-zinc-500 mb-2">
                04 // SELECTED WORK
              </p>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight">
                MY <span style={{ color: accent.hex }}>PROJECTS</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => {
                const active = projectFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setProjectFilter(cat)}
                    className="px-3.5 py-1.5 rounded-full text-xs font-mono border transition-all"
                    style={{
                      backgroundColor: active ? accent.hex : 'transparent',
                      borderColor: active ? accent.hex : 'rgba(255,255,255,0.15)',
                      color: active ? '#000000' : '#A1A1AA',
                      fontWeight: active ? 700 : 500,
                    }}
                  >
                    {cat}
                  </button>
                );
              })}

              <div className="hidden sm:flex items-center gap-1.5 ml-2">
                <button
                  type="button"
                  onClick={() => scrollProjectTrack(-1)}
                  className="w-8 h-8 rounded-full border border-white/15 bg-[#111114] flex items-center justify-center hover:border-white/40"
                  aria-label="Scroll projects left"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollProjectTrack(1)}
                  className="w-8 h-8 rounded-full border border-white/15 bg-[#111114] flex items-center justify-center hover:border-white/40"
                  aria-label="Scroll projects right"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div ref={projectViewportRef} className="overflow-hidden py-2">
            <div
              ref={projectTrackRef}
              className="flex gap-6 w-max will-change-transform"
              style={{ transform: 'translate3d(0px, 0, 0)' }}
            >
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                  data-interactive="true"
                  className="group shrink-0 w-[84vw] sm:w-[370px] rounded-2xl bg-[var(--card-bg)] border border-white/10 hover:border-[var(--accent)] overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
                  style={{ boxShadow: '0 10px 30px -15px rgba(0,0,0,0.7)' }}
                >
                  <div className="relative h-48 overflow-hidden border-b border-white/10">
                    <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
                      <ProjectPreview type={project.preview} accentHex={accent.hex} />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[var(--card-bg)] to-transparent pointer-events-none" />
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border border-white/15 bg-black/70 text-zinc-200 transition-colors duration-200 group-hover:bg-[var(--accent)] group-hover:text-black group-hover:border-transparent">
                      {project.category}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono text-zinc-500">
                          {project.index} // {project.year}
                        </span>
                        <span className="w-8 h-8 rounded-full border border-white/15 text-[var(--accent)] flex items-center justify-center transition-all duration-200 group-hover:bg-[var(--accent)] group-hover:text-black group-hover:border-transparent">
                          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                      <h3 className="text-xl font-black tracking-tight text-white">{project.title}</h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">{project.description}</p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.05] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
              Scroll down to glide projects →
            </span>
            <div className="w-36 sm:w-52 h-1 rounded-full bg-white/10 overflow-hidden">
              <div
                ref={projectProgressBarRef}
                className="h-full w-full origin-left rounded-full will-change-transform"
                style={{
                  transform: 'scaleX(0.1)',
                  background: `linear-gradient(90deg, ${accent.gradFrom}, ${accent.gradTo})`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
