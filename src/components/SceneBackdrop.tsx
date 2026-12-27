import React from 'react';
import { SceneBackdropId } from '../game/types';

interface BackdropSpec {
  gradient: string;
  accentGlow: string;
  svgScene: React.ReactNode;
  dustCount: number;
  dustColor: string;
}

const SPECS: Record<SceneBackdropId, BackdropSpec> = {
  courtyard_morning: {
    gradient: 'linear-gradient(180deg, #2b2117 0%, #1c150f 55%, #110d0a 100%)',
    accentGlow: 'radial-gradient(ellipse 65% 45% at 72% 28%, rgba(224,183,115,0.22), transparent 72%)',
    dustCount: 10,
    dustColor: 'rgba(232,208,158,0.45)',
    svgScene: (
      <svg viewBox="0 0 1200 700" className="h-full w-full opacity-35" preserveAspectRatio="xMidYMid slice" fill="none">
        {/* Sun-washed school courtyard arches & chalk circle */}
        <path d="M80 620V160h1040v460" stroke="#c8a96e" strokeWidth="1" opacity="0.35" />
        {[220, 420, 620, 820, 1020].map((x) => (
          <g key={x}>
            <path d={`M${x - 65} 480V260a65 65 0 0 1 130 0v220`} stroke="#c8a96e" strokeWidth="1.2" opacity="0.4" />
            <line x1={x - 75} y1="480" x2={x + 75} y2="480" stroke="#c8a96e" strokeWidth="0.9" opacity="0.3" />
          </g>
        ))}
        <ellipse cx="600" cy="610" rx="340" ry="52" stroke="#f2e8d5" strokeWidth="1.2" strokeDasharray="8 10" opacity="0.28" />
        <line x1="0" y1="540" x2="1200" y2="540" stroke="#c8a96e" strokeWidth="0.8" opacity="0.22" />
      </svg>
    ),
  },
  school_corridor: {
    gradient: 'linear-gradient(180deg, #1f1914 0%, #16110e 58%, #0f0c0a 100%)',
    accentGlow: 'radial-gradient(ellipse 55% 40% at 50% 34%, rgba(200,169,110,0.18), transparent 72%)',
    dustCount: 8,
    dustColor: 'rgba(202,186,162,0.35)',
    svgScene: (
      <svg viewBox="0 0 1200 700" className="h-full w-full opacity-35" preserveAspectRatio="xMidYMid slice" fill="none">
        {/* Perspective hallway */}
        <path d="M0 0L460 220v230L0 700M1200 0L740 220v230l460 250" stroke="#c8a96e" strokeWidth="1" opacity="0.35" />
        <rect x="460" y="220" width="280" height="230" stroke="#c8a96e" strokeWidth="1.1" opacity="0.38" />
        <line x1="0" y1="160" x2="460" y2="275" stroke="#c8a96e" strokeWidth="0.7" opacity="0.22" />
        <line x1="1200" y1="160" x2="740" y2="275" stroke="#c8a96e" strokeWidth="0.7" opacity="0.22" />
        <line x1="140" y1="80" x2="140" y2="610" stroke="#c8a96e" strokeWidth="0.8" opacity="0.25" />
        <line x1="280" y1="140" x2="280" y2="540" stroke="#c8a96e" strokeWidth="0.8" opacity="0.25" />
        <line x1="920" y1="140" x2="920" y2="540" stroke="#c8a96e" strokeWidth="0.8" opacity="0.25" />
        <line x1="1060" y1="80" x2="1060" y2="610" stroke="#c8a96e" strokeWidth="0.8" opacity="0.25" />
      </svg>
    ),
  },
  house_gate: {
    gradient: 'linear-gradient(180deg, #1b1411 0%, #140f0c 52%, #0c0907 100%)',
    accentGlow: 'radial-gradient(ellipse 46% 52% at 64% 42%, rgba(208,162,102,0.19), transparent 72%)',
    dustCount: 6,
    dustColor: 'rgba(200,169,110,0.32)',
    svgScene: (
      <svg viewBox="0 0 1200 700" className="h-full w-full opacity-40" preserveAspectRatio="xMidYMid slice" fill="none">
        {/* Half-open doorway & wrought iron gate */}
        <rect x="440" y="130" width="320" height="470" stroke="#c8a96e" strokeWidth="1.2" opacity="0.45" />
        <rect x="468" y="156" width="264" height="444" fill="rgba(200,169,110,0.04)" stroke="#c8a96e" strokeWidth="0.8" opacity="0.3" />
        <path d="M468 156L565 186v390l-97 24Z" fill="rgba(12,9,7,0.65)" stroke="#c8a96e" strokeWidth="0.9" opacity="0.4" />
        {[120, 175, 230, 285, 915, 970, 1025, 1080].map((x) => (
          <line key={x} x1={x} y1="210" x2={x} y2="620" stroke="#c8a96e" strokeWidth="1" opacity="0.22" />
        ))}
        <line x1="0" y1="600" x2="1200" y2="600" stroke="#c8a96e" strokeWidth="1" opacity="0.32" />
        <line x1="400" y1="640" x2="800" y2="640" stroke="#c8a96e" strokeWidth="0.7" opacity="0.25" />
      </svg>
    ),
  },
  afterimage_room: {
    gradient: 'linear-gradient(180deg, #171519 0%, #120f11 58%, #0c0a09 100%)',
    accentGlow: 'radial-gradient(ellipse 48% 42% at 32% 40%, rgba(132,150,174,0.18), transparent 72%)',
    dustCount: 8,
    dustColor: 'rgba(180,194,210,0.3)',
    svgScene: (
      <svg viewBox="0 0 1200 700" className="h-full w-full opacity-35" preserveAspectRatio="xMidYMid slice" fill="none">
        {/* Dim window & monitor reflection rectangles */}
        <rect x="180" y="150" width="280" height="320" stroke="#9ab0c4" strokeWidth="1" opacity="0.3" />
        <line x1="320" y1="150" x2="320" y2="470" stroke="#9ab0c4" strokeWidth="0.8" opacity="0.22" />
        <line x1="180" y1="310" x2="460" y2="310" stroke="#9ab0c4" strokeWidth="0.8" opacity="0.22" />
        <rect x="680" y="290" width="310" height="190" stroke="#c8a96e" strokeWidth="1" opacity="0.35" />
        <line x1="620" y1="530" x2="1080" y2="530" stroke="#c8a96e" strokeWidth="0.9" opacity="0.3" />
      </svg>
    ),
  },
  study_desk: {
    gradient: 'linear-gradient(180deg, #211812 0%, #16100c 58%, #0e0b08 100%)',
    accentGlow: 'radial-gradient(ellipse 52% 46% at 50% 34%, rgba(219,179,112,0.22), transparent 72%)',
    dustCount: 10,
    dustColor: 'rgba(226,196,138,0.4)',
    svgScene: (
      <svg viewBox="0 0 1200 700" className="h-full w-full opacity-35" preserveAspectRatio="xMidYMid slice" fill="none">
        {/* Bookshelves & warm desk lamp geometry echoing reference sheet backdrop */}
        {[90, 260, 820, 990].map((x) => (
          <g key={x}>
            <rect x={x} y="90" width="120" height="440" stroke="#c8a96e" strokeWidth="0.9" opacity="0.28" />
            {[170, 250, 330, 410].map((y) => (
              <line key={y} x1={x} y1={y} x2={x + 120} y2={y} stroke="#c8a96e" strokeWidth="0.7" opacity="0.24" />
            ))}
          </g>
        ))}
        <circle cx="600" cy="210" r="140" stroke="#c8a96e" strokeWidth="0.6" strokeDasharray="3 6" opacity="0.28" />
        <line x1="220" y1="540" x2="980" y2="540" stroke="#c8a96e" strokeWidth="1.2" opacity="0.38" />
      </svg>
    ),
  },
  december_window: {
    gradient: 'linear-gradient(180deg, #16181c 0%, #111214 55%, #0c0a09 100%)',
    accentGlow: 'radial-gradient(ellipse 50% 42% at 62% 30%, rgba(164,178,196,0.18), transparent 72%)',
    dustCount: 12,
    dustColor: 'rgba(210,220,235,0.32)',
    svgScene: (
      <svg viewBox="0 0 1200 700" className="h-full w-full opacity-32" preserveAspectRatio="xMidYMid slice" fill="none">
        {/* Tall winter window panes */}
        <rect x="360" y="90" width="480" height="470" stroke="#b5c2d1" strokeWidth="1.1" opacity="0.36" />
        <line x1="600" y1="90" x2="600" y2="560" stroke="#b5c2d1" strokeWidth="1" opacity="0.3" />
        <line x1="360" y1="310" x2="840" y2="310" stroke="#b5c2d1" strokeWidth="0.9" opacity="0.26" />
        {[420, 485, 550, 660, 725, 790].map((x, idx) => (
          <line
            key={x}
            x1={x}
            y1={120 + (idx % 3) * 35}
            x2={x - 10}
            y2={240 + (idx % 2) * 80}
            stroke="#d4e0ec"
            strokeWidth="0.7"
            opacity="0.24"
          />
        ))}
        <line x1="120" y1="560" x2="1080" y2="560" stroke="#c8a96e" strokeWidth="0.8" opacity="0.28" />
      </svg>
    ),
  },
  beyonder_threshold: {
    gradient: 'linear-gradient(180deg, #0e0b08 0%, #090706 60%, #060504 100%)',
    accentGlow: 'radial-gradient(ellipse 42% 42% at 50% 42%, rgba(200,169,110,0.22), transparent 72%)',
    dustCount: 14,
    dustColor: 'rgba(200,169,110,0.52)',
    svgScene: (
      <svg viewBox="0 0 1200 700" className="h-full w-full opacity-38" preserveAspectRatio="xMidYMid slice" fill="none">
        {/* Concentric liminal study rings */}
        <circle cx="600" cy="330" r="260" stroke="#c8a96e" strokeWidth="0.7" strokeDasharray="4 8" opacity="0.32" />
        <circle cx="600" cy="330" r="190" stroke="#c8a96e" strokeWidth="0.9" opacity="0.36" />
        <circle cx="600" cy="330" r="115" stroke="#c8a96e" strokeWidth="0.6" strokeDasharray="2 5" opacity="0.3" />
        <line x1="600" y1="0" x2="600" y2="700" stroke="#c8a96e" strokeWidth="0.5" opacity="0.16" />
        <line x1="150" y1="330" x2="1050" y2="330" stroke="#c8a96e" strokeWidth="0.5" opacity="0.16" />
      </svg>
    ),
  },
  ensemble_horizon: {
    gradient: 'linear-gradient(180deg, #282018 0%, #1a140f 52%, #110d0a 100%)',
    accentGlow: 'radial-gradient(ellipse 70% 42% at 50% 58%, rgba(220,185,120,0.24), transparent 72%)',
    dustCount: 12,
    dustColor: 'rgba(242,226,188,0.42)',
    svgScene: (
      <svg viewBox="0 0 1200 700" className="h-full w-full opacity-38" preserveAspectRatio="xMidYMid slice" fill="none">
        <line x1="0" y1="450" x2="1200" y2="450" stroke="#c8a96e" strokeWidth="1" opacity="0.38" />
        <path d="M180 450a420 420 0 0 1 840 0" stroke="#c8a96e" strokeWidth="0.8" strokeDasharray="4 6" opacity="0.32" />
        <path d="M310 450a290 290 0 0 1 580 0" stroke="#f2e8d5" strokeWidth="0.7" opacity="0.22" />
        {[260, 420, 600, 780, 940].map((x) => (
          <line key={x} x1={x} y1="450" x2="600" y2="690" stroke="#c8a96e" strokeWidth="0.5" opacity="0.16" />
        ))}
      </svg>
    ),
  },
};

export function SceneBackdrop({
  backdrop,
  reducedMotion = false,
}: {
  backdrop: SceneBackdropId;
  reducedMotion?: boolean;
}) {
  const spec = SPECS[backdrop] ?? SPECS.study_desk;
  const particles = Array.from({ length: reducedMotion ? 0 : spec.dustCount }, (_, i) => ({
    left: `${(i * 19 + 7) % 94}%`,
    top: `${(i * 23 + 12) % 80}%`,
    size: `${2 + (i % 3)}px`,
    dur: `${10 + (i % 5) * 2.5}s`,
    delay: `${-(i * 1.7)}s`,
  }));

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden transition-all duration-700"
      style={{ background: spec.gradient }}
      aria-hidden="true"
    >
      <div className="absolute inset-0" style={{ background: spec.accentGlow }} />
      <div className="absolute inset-0">{spec.svgScene}</div>
      {particles.map((p, idx) => (
        <span
          key={idx}
          className="animate-dust absolute rounded-full"
          style={
            {
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              backgroundColor: spec.dustColor,
              '--dur': p.dur,
              '--delay': p.delay,
            } as React.CSSProperties
          }
        />
      ))}
      <div className="film-vignette absolute inset-0" />
    </div>
  );
}
