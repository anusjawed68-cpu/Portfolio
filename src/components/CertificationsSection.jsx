import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Award } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export default function CertificationsSection({ accent, onSelectCert }) {
  const [certIndex, setCertIndex] = useState(0);

  return (
    <section id="certifications" className="py-20 sm:py-28 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-12">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-zinc-500 mb-2">
              03 // MILESTONES
            </p>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight">
              CERTIFICATES &amp; <span style={{ color: accent.hex }}>AWARDS</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setCertIndex((prev) => (prev - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length)
              }
              className="w-10 h-10 rounded-full border border-white/15 bg-[#111114] flex items-center justify-center hover:border-white/50 transition-colors"
              aria-label="Previous certificate"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setCertIndex((prev) => (prev + 1) % CERTIFICATIONS.length)}
              className="w-10 h-10 rounded-full border border-white/15 bg-[#111114] flex items-center justify-center hover:border-white/50 transition-colors"
              aria-label="Next certificate"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[0, 1, 2].map((offset) => {
            const cert = CERTIFICATIONS[(certIndex + offset) % CERTIFICATIONS.length];
            return (
              <div
                key={cert.id}
                onClick={() => onSelectCert(cert)}
                data-interactive="true"
                className="group relative rounded-2xl bg-[var(--card-bg)] border border-white/10 overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1"
                style={{ boxShadow: '0 0 0 1px rgba(255,255,255,0.03)' }}
              >
                <div className="relative h-44 bg-grid-obsidian p-5 flex flex-col justify-between border-b border-white/10 overflow-hidden">
                  <div
                    className="absolute inset-0 opacity-20 transition-opacity duration-300 group-hover:opacity-35"
                    style={{
                      background: `radial-gradient(circle at 80% 20%, ${accent.hex}, transparent 65%)`,
                    }}
                  />
                  <div className="relative flex items-center justify-between transition-all duration-300 group-hover:blur-[2px] group-hover:opacity-40">
                    <Award className="w-6 h-6" style={{ color: accent.hex }} />
                    <span className="text-[11px] font-mono text-zinc-400">{cert.year}</span>
                  </div>
                  <div className="relative transition-all duration-300 group-hover:blur-[2px] group-hover:opacity-40">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                      {cert.credential}
                    </p>
                    <p className="text-sm font-bold text-white mt-1 line-clamp-2">{cert.title}</p>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/45">
                    <span
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono font-bold uppercase text-black shadow-lg transform scale-95 group-hover:scale-100 transition-transform"
                      style={{ backgroundColor: accent.hex }}
                    >
                      View Certificate
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-1">
                  <p className="text-[11px] font-mono uppercase tracking-wider" style={{ color: accent.hex }}>
                    {cert.issuer}
                  </p>
                  <h3 className="text-base font-bold text-white">{cert.title}</h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
