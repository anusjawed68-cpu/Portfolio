import React from 'react';
import { Copy, X } from 'lucide-react';
import ProjectPreview from './ProjectPreview';

export function ProjectModal({ project, profile, accent, onClose, copyText }) {
  if (!project) return null;
  return (
    <div
      data-modal-open="true"
      className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-[var(--card-bg)] border border-white/15 overflow-hidden shadow-2xl animate-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <span className="text-xs font-mono text-zinc-400">
            {project.index} // {project.category}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg border border-white/15 text-zinc-300 hover:text-white"
            aria-label="Close project modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6 space-y-5">
          <div className="h-44 rounded-xl overflow-hidden border border-white/10">
            <ProjectPreview type={project.preview} accentHex={accent.hex} />
          </div>
          <div>
            <h3 className="text-2xl font-black text-white">{project.title}</h3>
            <p className="text-sm text-zinc-400 mt-1">{project.description}</p>
          </div>
          <ul className="space-y-2">
            {project.highlights.map((h) => (
              <li key={h} className="text-xs sm:text-sm text-zinc-300 flex items-start gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                  style={{ backgroundColor: accent.hex }}
                />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <span key={s} className="text-[11px] font-mono px-2.5 py-1 rounded bg-white/[0.06] text-zinc-300">
                  {s}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => copyText(profile.github)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono font-bold text-black"
              style={{ backgroundColor: accent.hex }}
            >
              Copy GitHub Link
              <Copy className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CertModal({ cert, accent, onClose }) {
  if (!cert) return null;
  return (
    <div
      data-modal-open="true"
      className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[var(--card-bg)] border border-white/15 p-6 space-y-4 animate-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono uppercase" style={{ color: accent.hex }}>
            {cert.issuer}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg border border-white/15"
            aria-label="Close certificate"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <h3 className="text-xl font-black text-white">{cert.title}</h3>
        <p className="text-sm text-zinc-400 leading-relaxed">{cert.summary}</p>
        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-zinc-500">
          <span>ID: {cert.credential}</span>
          <span>{cert.year}</span>
        </div>
      </div>
    </div>
  );
}
