import type { ReactNode } from 'react';
import type { CategoryIconKind } from './stores';

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={className ? `retro-wordmark ${className}` : 'retro-wordmark'}>
      <span className="retro-wordmark-text">
        <b>amazon</b>.com
      </span>
      <svg className="retro-wordmark-swoosh" viewBox="0 0 100 14" aria-hidden="true">
        <path d="M1 1 C 24 15, 66 15, 99 3 C 68 10, 28 10, 1 1 Z" fill="#ff9900" />
      </svg>
    </span>
  );
}

export function CartIcon() {
  return (
    <svg width="24" height="19" viewBox="0 0 24 19" aria-hidden="true">
      <path
        d="M1 4h15.5l-2 8H3.5z"
        fill="#fff"
        stroke="#111"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M5 4.5l1 7M8.5 4.5l.5 7M12 4.5v7M2.2 7h13.4M2.8 9.6h12.2" stroke="#111" strokeWidth="0.8" />
      <path d="M14.5 12l3-10.5H23" fill="none" stroke="#111" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="5.5" cy="16" r="1.9" fill="#111" />
      <circle cx="13" cy="16" r="1.9" fill="#111" />
    </svg>
  );
}

export function SunIcon() {
  const rays = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
      {rays.map((deg) => (
        <path key={deg} d="M16 1.5l2 6h-4z" fill="#ff9900" transform={`rotate(${deg} 16 16)`} />
      ))}
      <circle cx="16" cy="16" r="8.5" fill="#ffcc33" stroke="#ff9900" strokeWidth="1" />
      <path d="M10 13l6-7 6 7z" fill="#d94a2b" transform="rotate(-28 16 10)" />
      <rect x="14.2" y="14" width="4.2" height="11" rx="1" fill="#f7a8d8" stroke="#c96aa8" strokeWidth="0.6" />
    </svg>
  );
}

export function UpArrowIcon() {
  return (
    <svg width="15" height="14" viewBox="0 0 15 14" aria-hidden="true">
      <path d="M7.5 0.5L14.5 8h-4.2v5.5H4.7V8H0.5z" fill="#339900" />
    </svg>
  );
}

export function TriangleIcon() {
  return (
    <svg width="7" height="11" viewBox="0 0 7 11" aria-hidden="true">
      <path d="M0.5 0.5l6 5-6 5z" fill="#cc6600" />
    </svg>
  );
}

const CATEGORY_GLYPHS: Record<CategoryIconKind, ReactNode> = {
  book: (
    <>
      <rect x="6" y="5" width="8.5" height="10.5" rx="1" fill="none" stroke="#fff" strokeWidth="1.5" />
      <path d="M8.6 5v10.5" stroke="#fff" strokeWidth="1.2" />
    </>
  ),
  music: (
    <>
      <path d="M8.5 13.5V6l5.5-1.2v7.4" fill="none" stroke="#fff" strokeWidth="1.4" />
      <ellipse cx="7.2" cy="13.6" rx="1.9" ry="1.5" fill="#fff" />
      <ellipse cx="12.7" cy="12.3" rx="1.9" ry="1.5" fill="#fff" />
    </>
  ),
  video: (
    <>
      <rect x="5.5" y="5" width="9" height="10.5" fill="none" stroke="#fff" strokeWidth="1.4" />
      <path d="M7.4 5v10.5M12.6 5v10.5" stroke="#fff" strokeWidth="1" strokeDasharray="1.4 1.4" />
      <rect x="8.6" y="8.2" width="2.8" height="4" fill="#fff" />
    </>
  ),
  toy: (
    <>
      <circle cx="6.3" cy="6.3" r="2.1" fill="#fff" />
      <circle cx="13.7" cy="6.3" r="2.1" fill="#fff" />
      <circle cx="10" cy="11" r="5" fill="#fff" />
      <circle cx="8.2" cy="10" r="0.8" fill="#8fa3d3" />
      <circle cx="11.8" cy="10" r="0.8" fill="#8fa3d3" />
      <ellipse cx="10" cy="12.6" rx="1.5" ry="1" fill="#8fa3d3" />
    </>
  ),
  audio: (
    <>
      <path d="M5 8.2h2.6L11 5v10L7.6 11.8H5z" fill="#fff" />
      <path d="M12.6 7.4a3.6 3.6 0 010 5.2M14.3 5.6a6 6 0 010 8.8" fill="none" stroke="#fff" strokeWidth="1.1" />
    </>
  ),
};

export function CategoryIcon({ kind }: { kind: CategoryIconKind }) {
  return (
    <svg className="retro-category-icon" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="9.5" fill="#8fa3d3" />
      {CATEGORY_GLYPHS[kind]}
    </svg>
  );
}

export function NotebookIcon() {
  return (
    <svg width="46" height="46" viewBox="0 0 46 46" aria-hidden="true">
      <circle cx="23" cy="23" r="21.5" fill="#e9dfb4" stroke="#6f6648" strokeWidth="1.5" />
      <g transform="rotate(-24 23 23)">
        <rect x="9" y="15" width="29" height="19" rx="1.5" fill="#b98a2e" stroke="#4d3b12" strokeWidth="1" />
        <rect x="10.5" y="13" width="26" height="18" fill="#fffdf2" stroke="#4d3b12" strokeWidth="1" />
        <path d="M23.5 13v18" stroke="#4d3b12" strokeWidth="1" />
        <path d="M13 17h8M13 20h8M13 23h8M13 26h6M26 17h8M26 20h8M26 23h8" stroke="#9a8f6a" strokeWidth="0.9" />
        <path d="M21 12.2v3M23.5 12.2v3M26 12.2v3" stroke="#4d3b12" strokeWidth="1.3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function Sparkle({ x, y, size }: { x: number; y: number; size: number }) {
  const s = size;
  const d = `M0 ${-s} Q ${s * 0.18} ${-s * 0.18} ${s} 0 Q ${s * 0.18} ${s * 0.18} 0 ${s} Q ${-s * 0.18} ${s * 0.18} ${-s} 0 Q ${-s * 0.18} ${-s * 0.18} 0 ${-s} Z`;
  return <path d={d} fill="#fff" transform={`translate(${x} ${y})`} />;
}

/** Original stand-in for the promotional bitmap; no character artwork is reproduced. */
export function HarryPotterPromo() {
  return (
    <svg
      className="retro-promo-art"
      width="236"
      height="150"
      viewBox="0 0 236 150"
      role="img"
      aria-label="Experience the Magic of Harry Potter"
    >
      <defs>
        <radialGradient id="retro-moon" cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#f3f0fb" />
          <stop offset="1" stopColor="#c9c1e3" />
        </radialGradient>
      </defs>
      <circle cx="158" cy="66" r="62" fill="url(#retro-moon)" />
      <path d="M118 104L171 18" stroke="#5b3a1c" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M118 104l9-14.6" stroke="#2f1d0c" strokeWidth="4.4" strokeLinecap="round" />
      <Sparkle x={173} y={15} size={11} />
      <Sparkle x={196} y={44} size={7} />
      <Sparkle x={204} y={82} size={9} />
      <Sparkle x={150} y={38} size={5} />
      <Sparkle x={183} y={108} size={5} />
      <Sparkle x={132} y={62} size={4} />
      <g fill="#46305c" fontFamily="Verdana, 'DejaVu Sans', sans-serif" textAnchor="end">
        <text x="98" y="52" fontSize="17">
          Experience
        </text>
        <text x="98" y="71" fontSize="17">
          <tspan fontSize="12">the </tspan>Magic
        </text>
        <text x="80" y="87" fontSize="12">
          of
        </text>
      </g>
      <text
        x="118"
        y="132"
        textAnchor="middle"
        fontFamily="'Times New Roman', 'Liberation Serif', Times, serif"
        fontSize="42"
        fontWeight="700"
        fill="#f2a41c"
        stroke="#3a2408"
        strokeWidth="3"
        paintOrder="stroke"
        strokeLinejoin="round"
        letterSpacing="-1"
        transform="rotate(-3 118 120)"
      >
        Harry Potter
      </text>
    </svg>
  );
}

export function BookCover() {
  return (
    <svg className="retro-book-cover" width="57" height="76" viewBox="0 0 57 76" aria-hidden="true">
      <defs>
        <linearGradient id="retro-cover" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a8256" />
          <stop offset="0.55" stopColor="#5d5a3c" />
          <stop offset="1" stopColor="#2f2c1e" />
        </linearGradient>
      </defs>
      <rect width="57" height="76" fill="url(#retro-cover)" />
      <rect x="5" y="6" width="47" height="30" fill="#c9b98a" opacity="0.55" />
      <path d="M8 49h41M8 55h41M14 61h29" stroke="#efe6c4" strokeWidth="2.2" />
      <rect x="0.5" y="0.5" width="56" height="75" fill="none" stroke="#1d1b12" />
    </svg>
  );
}
