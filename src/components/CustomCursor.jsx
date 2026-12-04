import React from 'react';

export default function CustomCursor({ cursorNodeRef, cursorHover, accent }) {
  return (
    <div
      ref={cursorNodeRef}
      className="fixed top-0 left-0 z-[70] pointer-events-none hidden md:block will-change-transform"
      style={{ transform: 'translate3d(-100px, -100px, 0)' }}
    >
      <div
        className="rounded-full border transition-all duration-150 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
        style={{
          width: cursorHover ? 40 : 26,
          height: cursorHover ? 40 : 26,
          borderColor: accent.hex,
          backgroundColor: cursorHover ? accent.hexSoft : 'transparent',
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: accent.hex }}
        />
      </div>
    </div>
  );
}
