import React from 'react';

export default function ProjectPreview({ type, accentHex }) {
  if (type === 'desk') {
    return (
      <div className="w-full h-full bg-[#09090B] p-4 flex flex-col gap-3 relative overflow-hidden">
        <div
          className="absolute -top-10 -right-10 w-36 h-36 rounded-full blur-2xl opacity-30"
          style={{ background: accentHex }}
        />
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full" style={{ background: accentHex }} />
            <span className="w-16 h-2 rounded bg-white/25" />
          </div>
          <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-white/10 text-white/70">LIVE</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {['98.4%', '14ms', '24/7'].map((stat) => (
            <div key={stat} className="rounded-lg bg-white/[0.04] border border-white/10 p-2">
              <div className="text-[11px] font-mono font-bold text-white">{stat}</div>
              <div className="w-8 h-1 rounded bg-white/20 mt-1" />
            </div>
          ))}
        </div>
        <div className="space-y-1.5 mt-auto">
          {[78, 54, 92].map((w, i) => (
            <div key={i} className="h-4 rounded bg-white/[0.04] border border-white/5 px-2 flex items-center justify-between">
              <div className="h-1.5 rounded bg-white/25" style={{ width: `${w}%` }} />
              <span className="w-2 h-2 rounded-full" style={{ background: i === 0 ? accentHex : 'rgba(255,255,255,0.2)' }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'system') {
    return (
      <div className="w-full h-full bg-[#09090B] p-4 flex flex-col justify-between relative overflow-hidden">
        <div
          className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full blur-2xl opacity-30"
          style={{ background: accentHex }}
        />
        <div className="flex gap-2">
          <span className="px-2.5 py-1 rounded-full text-[10px] font-mono text-black font-bold" style={{ background: accentHex }}>
            TOKEN
          </span>
          <span className="px-2.5 py-1 rounded-full text-[10px] font-mono border border-white/20 text-white/70">
            MOTION
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 my-2">
          <div className="h-16 rounded-xl border border-white/15 bg-white/[0.03] p-2.5 flex flex-col justify-between">
            <span className="text-lg font-black tracking-tight text-white">Aa</span>
            <span className="text-[9px] font-mono text-white/50">CONDENSED 800</span>
          </div>
          <div className="h-16 rounded-xl border border-white/15 bg-white/[0.03] p-2.5 flex items-end gap-1.5">
            <span className="w-4 h-6 rounded" style={{ background: accentHex }} />
            <span className="w-4 h-9 rounded bg-white/80" />
            <span className="w-4 h-4 rounded bg-white/25" />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'store') {
    return (
      <div className="w-full h-full bg-[#09090B] p-4 flex gap-3 relative overflow-hidden">
        <div
          className="absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl opacity-25"
          style={{ background: accentHex }}
        />
        <div className="w-1/2 rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-2.5 flex flex-col justify-between">
          <span className="w-8 h-3 rounded text-[8px] font-mono flex items-center justify-center text-black font-bold" style={{ background: accentHex }}>
            NEW
          </span>
          <div className="space-y-1">
            <span className="block w-14 h-2 rounded bg-white/30" />
            <span className="block w-9 h-1.5 rounded bg-white/15" />
          </div>
        </div>
        <div className="w-1/2 flex flex-col justify-between">
          <div className="space-y-2">
            <span className="block w-20 h-2.5 rounded bg-white/30" />
            <span className="block w-full h-1.5 rounded bg-white/10" />
            <span className="block w-4/5 h-1.5 rounded bg-white/10" />
          </div>
          <div className="h-7 rounded-lg flex items-center justify-center text-[10px] font-mono font-bold text-black" style={{ background: accentHex }}>
            CHECKOUT →
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#09090B] p-4 flex flex-col justify-between relative overflow-hidden">
      <div
        className="absolute -top-8 left-1/2 -translate-x-1/2 w-40 h-24 rounded-full blur-2xl opacity-25"
        style={{ background: accentHex }}
      />
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-mono text-white/60 uppercase tracking-wider">Overview</span>
        <span className="w-2 h-2 rounded-full" style={{ background: accentHex }} />
      </div>
      <div className="flex items-end gap-2 h-20 pt-2">
        {[35, 62, 48, 86, 68, 95, 74].map((h, i) => (
          <div key={i} className="flex-1 rounded-t bg-white/10 overflow-hidden h-full flex items-end">
            <div
              className="w-full rounded-t transition-all duration-500"
              style={{
                height: `${h}%`,
                background: i === 5 ? accentHex : 'rgba(255,255,255,0.28)',
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
