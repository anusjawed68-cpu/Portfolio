import React, { useEffect, useRef, useState } from 'react';
import { Cpu, Move, Palette, RotateCcw, Sparkles } from 'lucide-react';
import { ACCENTS } from '../data/portfolioData';

function ElasticPortraitCanvas({ src, accent, toolMode, resetSignal }) {
  const canvasRef = useRef(null);
  const imgRef = useRef(null);
  const stateRef = useRef({
    cols: 16,
    rows: 16,
    pts: [],
    dragging: false,
    pointer: { x: 0, y: 0, prevX: 0, prevY: 0 },
    w: 320,
    h: 340,
    imgRect: { x: 0, y: 0, w: 320, h: 340 },
    ready: false,
  });

  // Reset vertices with elastic snap whenever resetSignal increments
  useEffect(() => {
    const st = stateRef.current;
    st.pts.forEach((p) => {
      p.vx += (p.ox - p.x) * 0.35;
      p.vy += (p.oy - p.y) * 0.35;
    });
  }, [resetSignal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const st = stateRef.current;
    let rafId = 0;

    const initGrid = (w, h, img) => {
      st.w = w;
      st.h = h;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fit portrait cleanly anchored to bottom center
      const imgAspect = img.naturalWidth / Math.max(1, img.naturalHeight);
      const drawH = h * 0.94;
      const drawW = drawH * imgAspect;
      const drawX = (w - drawW) / 2;
      const drawY = h - drawH;
      st.imgRect = { x: drawX, y: drawY, w: drawW, h: drawH };

      const pts = [];
      for (let r = 0; r <= st.rows; r++) {
        for (let c = 0; c <= st.cols; c++) {
          const u = c / st.cols;
          const v = r / st.rows;
          const x = drawX + u * drawW;
          const y = drawY + v * drawH;
          pts.push({
            x,
            y,
            ox: x,
            oy: y,
            vx: 0,
            vy: 0,
            su: u * img.naturalWidth,
            sv: v * img.naturalHeight,
          });
        }
      }
      st.pts = pts;
      st.ready = true;
    };

    const drawTexturedTriangle = (img, p0, p1, p2) => {
      const x0 = p0.x, y0 = p0.y, u0 = p0.su, v0 = p0.sv;
      const x1 = p1.x, y1 = p1.y, u1 = p1.su, v1 = p1.sv;
      const x2 = p2.x, y2 = p2.y, u2 = p2.su, v2 = p2.sv;

      const det = (u1 - u0) * (v2 - v0) - (u2 - u0) * (v1 - v0);
      if (Math.abs(det) < 0.001) return;

      const a = ((x1 - x0) * (v2 - v0) - (x2 - x0) * (v1 - v0)) / det;
      const b = ((y1 - y0) * (v2 - v0) - (y2 - y0) * (v1 - v0)) / det;
      const c = ((u1 - u0) * (x2 - x0) - (u2 - u0) * (x1 - x0)) / det;
      const d = ((u1 - u0) * (y2 - y0) - (u2 - u0) * (y1 - y0)) / det;
      const e = x0 - a * u0 - c * v0;
      const f = y0 - b * u0 - d * v0;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.closePath();
      ctx.clip();
      ctx.transform(a, b, c, d, e, f);
      ctx.drawImage(img, 0, 0);
      ctx.restore();
    };

    const render = () => {
      if (st.ready && imgRef.current) {
        const img = imgRef.current;
        const stiffness = st.dragging ? 0.035 : 0.14;
        const damping = st.dragging ? 0.78 : 0.74;

        // Spring physics update
        for (let i = 0; i < st.pts.length; i++) {
          const p = st.pts[i];
          if (!st.dragging) {
            p.vx = (p.vx + (p.ox - p.x) * stiffness) * damping;
            p.vy = (p.vy + (p.oy - p.y) * stiffness) * damping;
            p.x += p.vx;
            p.y += p.vy;
          } else {
            // Keep gentle tension while holding
            p.x += (p.ox - p.x) * 0.015;
            p.y += (p.oy - p.y) * 0.015;
          }
        }

        ctx.clearRect(0, 0, st.w, st.h);

        // Draw deformed triangle mesh
        const cols1 = st.cols + 1;
        for (let r = 0; r < st.rows; r++) {
          for (let c = 0; c < st.cols; c++) {
            const i00 = r * cols1 + c;
            const i10 = i00 + 1;
            const i01 = i00 + cols1;
            const i11 = i01 + 1;
            const p00 = st.pts[i00];
            const p10 = st.pts[i10];
            const p01 = st.pts[i01];
            const p11 = st.pts[i11];
            drawTexturedTriangle(img, p00, p10, p11);
            drawTexturedTriangle(img, p00, p11, p01);
          }
        }
      }
      rafId = requestAnimationFrame(render);
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      imgRef.current = img;
      const rect = canvas.getBoundingClientRect();
      initGrid(Math.max(220, rect.width), Math.max(260, rect.height), img);
    };
    img.src = src;

    const onResize = () => {
      if (!imgRef.current) return;
      const rect = canvas.getBoundingClientRect();
      initGrid(Math.max(220, rect.width), Math.max(260, rect.height), imgRef.current);
    };
    window.addEventListener('resize', onResize);
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(rafId);
    };
  }, [src]);

  const applyDeform = (x, y, dx, dy) => {
    const st = stateRef.current;
    const radius = 92;
    const radiusSq = radius * radius;
    for (let i = 0; i < st.pts.length; i++) {
      const p = st.pts[i];
      const rx = p.x - x;
      const ry = p.y - y;
      const distSq = rx * rx + ry * ry;
      if (distSq < radiusSq) {
        const influence = Math.exp(-distSq / (radiusSq * 0.42));
        if (toolMode === 'orbit') {
          // Bulge / Puff outward
          const dist = Math.sqrt(distSq) || 1;
          p.x += (rx / dist) * influence * 6.5;
          p.y += (ry / dist) * influence * 6.5;
        } else if (toolMode === 'waves') {
          // Swirl / Twist
          const angle = influence * 0.22;
          const cos = Math.cos(angle);
          const sin = Math.sin(angle);
          p.x = x + rx * cos - ry * sin;
          p.y = y + rx * sin + ry * cos;
        } else {
          // Classic Rubber Stretch
          p.x += dx * influence * 1.15;
          p.y += dy * influence * 1.15;
        }
        // Keep displacement bounded so mesh stays clean
        p.x = p.ox + Math.max(-68, Math.min(68, p.x - p.ox));
        p.y = p.oy + Math.max(-68, Math.min(68, p.y - p.oy));
      }
    }
  };

  const getLocalPos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const pos = getLocalPos(e);
    stateRef.current.dragging = true;
    stateRef.current.pointer = { x: pos.x, y: pos.y, prevX: pos.x, prevY: pos.y };
    if (toolMode !== 'grid') {
      applyDeform(pos.x, pos.y, 0, 0);
    }
  };

  const onPointerMove = (e) => {
    const st = stateRef.current;
    if (!st.dragging) return;
    const pos = getLocalPos(e);
    const dx = pos.x - st.pointer.prevX;
    const dy = pos.y - st.pointer.prevY;
    st.pointer.prevX = pos.x;
    st.pointer.prevY = pos.y;
    applyDeform(pos.x, pos.y, dx, dy);
  };

  const onPointerUp = () => {
    stateRef.current.dragging = false;
  };

  return (
    <canvas
      ref={canvasRef}
      data-interactive="true"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="w-full h-full block touch-none cursor-grab active:cursor-grabbing"
      style={{
        filter:
          toolMode === 'waves'
            ? 'contrast(1.08) saturate(1.12)'
            : 'drop-shadow(0 18px 26px rgba(0,0,0,0.45))',
      }}
    />
  );
}

export default function AboutSection({ profile, accent, accentKey, setAccentKey }) {
  const [widgetMode, setWidgetMode] = useState('grid');
  const [widgetResetSignal, setWidgetResetSignal] = useState(0);

  return (
    <section id="about" className="py-20 sm:py-28 border-b border-white/10 relative">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 relative flex items-center gap-3">
          <div className="flex flex-col gap-2.5 shrink-0">
            {[
              { id: 'grid', icon: Move, title: 'Stretch Face' },
              { id: 'orbit', icon: Cpu, title: 'Bulge / Puff' },
              { id: 'waves', icon: Sparkles, title: 'Swirl Warp' },
            ].map((tool) => {
              const Icon = tool.icon;
              const active = widgetMode === tool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => setWidgetMode(tool.id)}
                  title={tool.title}
                  className="w-9 h-9 rounded-full border flex items-center justify-center transition-all"
                  style={{
                    backgroundColor: active ? accent.hex : '#111114',
                    borderColor: active ? accent.hex : 'rgba(255,255,255,0.15)',
                    color: active ? '#000000' : '#D4D4D8',
                  }}
                >
                  <Icon className="w-4 h-4" />
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                const keys = Object.keys(ACCENTS);
                const next = keys[(keys.indexOf(accentKey) + 1) % keys.length];
                setAccentKey(next);
              }}
              title="Cycle theme palette"
              className="w-9 h-9 rounded-full border border-white/15 bg-[#111114] text-zinc-300 hover:text-white flex items-center justify-center transition-colors"
            >
              <Palette className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setWidgetResetSignal((n) => n + 1)}
              title="Reset face warp"
              className="w-9 h-9 rounded-full border border-white/15 bg-[#111114] text-zinc-300 hover:text-white flex items-center justify-center transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div
            className="relative flex-1 h-80 sm:h-96 rounded-3xl overflow-hidden select-none"
            style={{
              background: `linear-gradient(145deg, ${accent.gradTo}, ${accent.gradFrom})`,
              boxShadow: `0 25px 60px -15px ${accent.hexSoft}`,
            }}
          >
            <div className="absolute inset-0 bg-grid-obsidian opacity-25 pointer-events-none" />
            <div className="absolute top-3.5 left-3.5 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/80 backdrop-blur-sm text-white text-[10px] font-mono uppercase tracking-wider pointer-events-none">
              <Move className="w-3 h-3" style={{ color: accent.hex }} />
              {widgetMode === 'grid'
                ? 'HEY! Drag & stretch my face!'
                : widgetMode === 'orbit'
                ? 'Tap & drag to bulge!'
                : 'Drag to swirl warp!'}
            </div>

            <div className="relative z-10 w-full h-full">
              <ElasticPortraitCanvas
                src={profile.avatar}
                accent={accent}
                toolMode={widgetMode}
                resetSignal={widgetResetSignal}
              />
            </div>

            <div
              className="absolute inset-x-0 bottom-0 h-16 z-20 pointer-events-none"
              style={{ background: 'linear-gradient(to top, rgba(5,7,13,0.72), transparent)' }}
            />
            <span className="absolute bottom-3 right-3.5 z-20 text-[10px] font-mono uppercase tracking-widest text-white/75 pointer-events-none">
              {widgetMode === 'grid' ? 'STRETCH' : widgetMode === 'orbit' ? 'BULGE' : 'SWIRL'}
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <p className="text-xs font-mono uppercase tracking-[0.3em] text-zinc-500">
            01 // ABOUT ME
          </p>
          <h2 className="text-5xl sm:text-6xl font-black italic tracking-tight" style={{ color: accent.hex }}>
            HELLO.
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">{profile.aboutLead}</p>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
            {[
              { num: '15+', label: 'Shipped Builds' },
              { num: '60fps', label: 'Motion Craft' },
              { num: '100%', label: 'Responsive UI' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl sm:text-3xl font-black text-white">{stat.num}</div>
                <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
