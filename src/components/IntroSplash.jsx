import React from 'react';

export default function IntroSplash({ profile, accent, onSkip }) {
  return (
    <div className="fixed inset-0 z-[80] bg-[#050507] flex flex-col items-center justify-center p-6 overflow-hidden">
      <div
        className="absolute w-[420px] h-[420px] rounded-full blur-[120px] opacity-30 pointer-events-none"
        style={{ background: accent.hex }}
      />
      <div className="relative text-center space-y-4 animate-intro-text">
        <div
          className="w-16 h-16 mx-auto rounded-2xl border flex items-center justify-center font-black text-2xl tracking-tighter"
          style={{
            borderColor: accent.hex,
            boxShadow: `0 0 36px ${accent.hexSoft}`,
          }}
        >
          {profile.initials}
        </div>
        <p className="text-xs font-mono uppercase tracking-[0.35em] text-zinc-400">
          {profile.name} — REACT &amp; MOTION
        </p>
        <div className="w-48 h-[2px] mx-auto bg-white/10 overflow-hidden rounded-full">
          <div
            className="h-full w-full"
            style={{
              background: `linear-gradient(90deg, transparent, ${accent.hex}, #fff, transparent)`,
              backgroundSize: '200% 100%',
              animation: 'laserSweep 1.2s linear infinite',
            }}
          />
        </div>
      </div>
      <button
        type="button"
        onClick={onSkip}
        className="fixed bottom-8 right-8 px-4 py-1.5 rounded-full border border-white/20 text-xs font-mono uppercase tracking-widest text-zinc-300 hover:text-white hover:border-white/50 transition-colors"
      >
        Skip →
      </button>
    </div>
  );
}
