export function AmazonLogo() {
  return (
    <svg className="logo-svg" viewBox="0 0 230 52" role="img" aria-label="amazon.com">
      <text x="0" y="32" fill="#111" fontFamily="Arial, Helvetica, sans-serif" fontSize="34" fontWeight="700">
        amazon
        <tspan fontSize="16" dy="-10">.com</tspan>
      </text>
      <path
        d="M8 38c42 14 108 14 156-4"
        fill="none"
        stroke="#ff9900"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path d="M156 28l14 7.2-16 4.4" fill="#ff9900" />
    </svg>
  );
}

export function CartGlyph() {
  return (
    <svg className="cart-svg" viewBox="0 0 28 22" aria-hidden="true">
      <path
        d="M2 3h3l2.2 9.2h12.4l2.2-6.4H8"
        fill="none"
        stroke="#222"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="11" cy="18.2" r="1.6" fill="#222" />
      <circle cx="18.2" cy="18.2" r="1.6" fill="#222" />
    </svg>
  );
}

export function SunGlyph() {
  return (
    <svg className="sun-svg" viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="16" cy="18" r="7" fill="#ffcc33" stroke="#e09000" strokeWidth="1" />
      <g stroke="#f0a000" strokeWidth="2" strokeLinecap="round">
        <path d="M16 6v3" />
        <path d="M16 27v3" />
        <path d="M6 18h3" />
        <path d="M23 18h3" />
        <path d="M8.5 10.5l2 2" />
        <path d="M21.5 23.5l2 2" />
        <path d="M8.5 25.5l2-2" />
        <path d="M21.5 12.5l2-2" />
      </g>
      <path d="M24 8h8l-2 4 2 4h-8z" fill="#e23b3b" />
      <path d="M24 8v8" stroke="#b42323" strokeWidth="1" />
    </svg>
  );
}

export function ZShopsMark() {
  return (
    <svg className="zmark" viewBox="0 0 42 42" role="img" aria-label="zShops">
      <rect x="1" y="1" width="40" height="40" fill="#fff" stroke="#222" strokeWidth="1.5" />
      <text
        x="21"
        y="27"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="16"
        fontWeight="700"
        fill="#111"
      >
        zS
      </text>
    </svg>
  );
}

export function NotepadMark() {
  return (
    <svg className="notepad" viewBox="0 0 46 40" aria-hidden="true">
      <rect x="8" y="4" width="34" height="32" rx="3" fill="#fffef6" stroke="#222" strokeWidth="1.4" />
      <path d="M8 10h34M14 16h22M14 21h22M14 26h14" stroke="#c8b48a" strokeWidth="1.2" />
      <circle cx="6" cy="10" r="2" fill="none" stroke="#222" strokeWidth="1.2" />
      <circle cx="6" cy="18" r="2" fill="none" stroke="#222" strokeWidth="1.2" />
      <circle cx="6" cy="26" r="2" fill="none" stroke="#222" strokeWidth="1.2" />
      <path d="M6 12v4M6 20v4" stroke="#222" strokeWidth="1" />
    </svg>
  );
}

export function ReleaseIcon({ kind }: { kind: "book" | "music" | "video" | "toy" | "audio" }) {
  return (
    <svg className="rel-icon" viewBox="0 0 18 18" aria-hidden="true">
      {kind === "book" ? (
        <>
          <rect x="3" y="2" width="12" height="14" rx="1" fill="#eef3fb" stroke="#003399" strokeWidth="1.2" />
          <path d="M6 2v14" stroke="#003399" strokeWidth="1" />
        </>
      ) : null}
      {kind === "music" ? (
        <>
          <circle cx="6" cy="13" r="2.2" fill="none" stroke="#003399" strokeWidth="1.3" />
          <circle cx="12.5" cy="11.5" r="2.2" fill="none" stroke="#003399" strokeWidth="1.3" />
          <path d="M8.2 13V4.5l6.3-1.5V11.5" fill="none" stroke="#003399" strokeWidth="1.3" />
        </>
      ) : null}
      {kind === "video" ? (
        <>
          <rect x="2" y="4" width="14" height="10" rx="1" fill="#eef3fb" stroke="#003399" strokeWidth="1.2" />
          <path d="M5 4v10M9 4v10M13 4v10M2 7.5h14M2 10.5h14" stroke="#003399" strokeWidth="0.7" />
        </>
      ) : null}
      {kind === "toy" ? (
        <>
          <circle cx="9" cy="7" r="3" fill="#eef3fb" stroke="#003399" strokeWidth="1.2" />
          <path d="M5 15c.6-2.4 2-3.5 4-3.5s3.4 1.1 4 3.5" fill="none" stroke="#003399" strokeWidth="1.2" />
        </>
      ) : null}
      {kind === "audio" ? (
        <>
          <rect x="3" y="6" width="4" height="8" rx="1" fill="#eef3fb" stroke="#003399" strokeWidth="1.2" />
          <rect x="11" y="6" width="4" height="8" rx="1" fill="#eef3fb" stroke="#003399" strokeWidth="1.2" />
          <path d="M7 8h4" stroke="#003399" strokeWidth="1.2" />
        </>
      ) : null}
    </svg>
  );
}

export function BookCover() {
  return (
    <svg className="cover" viewBox="0 0 54 74" role="img" aria-label="Book cover">
      <rect width="54" height="74" fill="#1a140c" />
      <rect x="3" y="3" width="48" height="68" fill="#3a2a18" />
      <rect x="6" y="6" width="42" height="52" fill="#6e542c" />
      <path d="M6 40c8-12 14-8 20-18 7 8 12 6 22-8v36H6z" fill="#243228" />
      <path d="M8 48c10-4 14 2 20-4 6 6 10 2 18-6v16H8z" fill="#8d7344" />
      <rect x="6" y="60" width="42" height="8" fill="#c2a15a" />
      <path d="M10 66h34" stroke="#6a4e22" strokeWidth="0.6" />
    </svg>
  );
}

export function WizardHero() {
  return (
    <svg className="hero-art" viewBox="0 0 360 150" aria-hidden="true">
      <defs>
        <mask id="moon-mask">
          <rect width="360" height="150" fill="black" />
          <circle cx="286" cy="78" r="46" fill="white" />
          <circle cx="308" cy="70" r="38" fill="black" />
        </mask>
      </defs>
      <circle cx="286" cy="78" r="46" fill="#d9c6f2" mask="url(#moon-mask)" />
      <g fill="#f6e7a1">
        <path d="M250 36l1.6 3.2 3.4.4-2.6 2.2 1 3.2-3.4-2-3.4 2 .9-3.2-2.6-2.2 3.4-.4z" />
        <path d="M322 48l1.2 2.4 2.6.3-2 1.6.7 2.4-2.5-1.5-2.5 1.5.7-2.4-2-1.6 2.6-.3z" />
        <path d="M246 96l1.2 2.2 2.4.2-1.8 1.5.6 2.2-2.4-1.4-2.4 1.4.6-2.2-1.8-1.5 2.4-.2z" />
        <circle cx="330" cy="108" r="1.4" />
        <circle cx="236" cy="58" r="1.3" />
      </g>
      <path d="M132 92c-2 22 4 40 22 46h36c14-8 20-26 16-46-12 8-24 10-38 6-14-4-26-4-36-6z" fill="#2b241c" />
      <path d="M156 108h28l-4 28h-20z" fill="#c9a15a" opacity="0.35" />
      <path d="M124 98c-14 6-22 20-18 36 8 2 16-8 18-18 2-8 4-14 8-18z" fill="#2b241c" />
      <path d="M186 98c14 2 28-8 36-24" fill="none" stroke="#f0c48a" strokeWidth="8" strokeLinecap="round" />
      <path d="M214 78l22-34" stroke="#8d6a32" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M232 40l5 3.2-7.2 1.2z" fill="#f6e7a1" />
      <circle cx="168" cy="78" r="18" fill="#f4cc96" />
      <path
        d="M150 74c2-18 14-28 28-24 6 2 10 8 10 14-6-6-12-4-18-2-8 3-14 6-20 12z"
        fill="#1c140f"
      />
      <path d="M152 70c6-8 16-10 26-6-2 4-8 4-14 6-6 1-10 1-12 0z" fill="#1c140f" />
      <circle cx="161" cy="80" r="5" fill="#fff" stroke="#24180f" strokeWidth="1.3" />
      <circle cx="176" cy="80" r="5" fill="#fff" stroke="#24180f" strokeWidth="1.3" />
      <circle cx="162" cy="80.5" r="1.7" fill="#24180f" />
      <circle cx="177" cy="80.5" r="1.7" fill="#24180f" />
      <path d="M156 76.5h10.5M171 76.5h10.5" stroke="#24180f" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M166.2 76.6h9.2" stroke="#24180f" strokeWidth="1.3" />
      <path d="M163 90c3 2.4 8 2.4 11 0" fill="none" stroke="#b15d3c" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function FeatureArt({ tone }: { tone: "blue" | "red" | "green" }) {
  const fill = tone === "blue" ? "#1c4e86" : tone === "red" ? "#8d2e24" : "#2d6a3a";
  return (
    <svg className="feature-art" viewBox="0 0 72 72" aria-hidden="true">
      <rect width="72" height="72" fill={fill} />
      <rect x="14" y="16" width="44" height="32" rx="3" fill="#f4f1e6" />
      <rect x="20" y="22" width="32" height="16" fill={fill} opacity="0.85" />
      <circle cx="36" cy="56" r="5" fill="#f4f1e6" />
    </svg>
  );
}
