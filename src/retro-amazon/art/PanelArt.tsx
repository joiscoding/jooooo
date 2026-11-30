import { Art, useArtId } from './Art';

const TEAL = '#006699';
const PERIWINKLE = '#8ca6ce';
const PANEL = '#e7ebf7';

const PANEL_HEADERS: Record<
  'search' | 'browse',
  { text: string; x: number; length: number; label: string }
> = {
  search: { text: 'SEARCH', x: 9.2, length: 52, label: 'Search Amazon.com' },
  browse: { text: 'BROWSE', x: 9.35, length: 54.5, label: 'Browse Amazon.com' },
};

/** Teal cap with rounded shoulders that sits on the Search and Browse boxes. */
export function PanelHeader({ kind }: { kind: 'search' | 'browse' }) {
  const { text, x, length, label } = PANEL_HEADERS[kind];
  return (
    <Art name={`panel-${kind}`} width={171} height={19} label={label}>
      <path d="M0 19V6A6 6 0 0 1 6 0H165A6 6 0 0 1 171 6V19Z" fill={TEAL} />
      <text
        className="az-verdana"
        x={x}
        y="15"
        textLength={length}
        lengthAdjust="spacing"
        style={{ fontSize: 10.5 }}
        fill="#ffffff"
      >
        {text}
      </text>
    </Art>
  );
}

export type SectionName = 'new-releases' | 'movers-and-shakers' | 'your-account';

/** Title and the x position of each of its characters, kerned by hand to sit like the old bitmap lettering. */
const SECTION_BARS: Record<SectionName, { text: string; x: string }> = {
  'new-releases': {
    text: 'New Releases',
    x: '75.011 84.327 92.191 96.941 107.024 116.327 124.293 128.327 136.525 143.188 150.327 157.188',
  },
  'movers-and-shakers': {
    text: 'Movers & Shakers',
    x: '53.056 63.966 71.678 79.327 86.371 90.188 95.688 102.164 107.414 115.018 124.05 132.525 139.108 146.327 153.371 157.188',
  },
  'your-account': {
    text: 'Your Account',
    x: '79.52 87.966 96.082 104.121 109.121 112.75 122.197 129.197 135.966 144.082 152.056 160.048',
  },
};

const NOTCH_STEPS = [0, 1, 2, 3, 4, 5, 6];

/** Heading strip inside the "What's new" box, with a small notch under the title. */
export function SectionBar({ section }: { section: SectionName }) {
  const { text, x } = SECTION_BARS[section];
  const fade = useArtId('bar-fade');
  return (
    <Art name={`bar-${section}`} width={172} height={25} label={text}>
      <defs>
        <linearGradient
          id={fade}
          gradientUnits="userSpaceOnUse"
          x1="15.5"
          y1="1.5"
          x2="28.3"
          y2="11.75"
        >
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor={PANEL} />
        </linearGradient>
      </defs>
      <rect y="1" width="172" height="16" fill={`url(#${fade})`} />
      <path d="M148 17H161V18L154.5 24.5 148 18Z" fill={PANEL} />
      <g fill={PERIWINKLE} shapeRendering="crispEdges">
        <rect width="172" height="1" />
        <rect y="17" width="148" height="1" />
        <rect x="161" y="17" width="11" height="1" />
        {NOTCH_STEPS.map((i) => (
          <rect key={`l${i}`} x={148 + i} y={18 + i} width="1" height="1" />
        ))}
        {NOTCH_STEPS.slice(0, 6).map((i) => (
          <rect key={`r${i}`} x={160 - i} y={18 + i} width="1" height="1" />
        ))}
      </g>
      <text
        className="az-arial"
        transform="translate(0 14) scale(1 1.03)"
        x={x}
        style={{ fontSize: 13.33 }}
        fill="#000000"
      >
        {text}
      </text>
    </Art>
  );
}

const NOTEBOOK_PAGE = 'M7.4 25.8L21.2 14.5L36.1 18.4L21.8 31.2Z';
const NOTEBOOK_RINGS = [
  [8.6, 22.6],
  [11.8, 20.1],
  [15, 17.6],
  [18.2, 15.1],
  [21.4, 12.6],
];

/** Round badge with a ring-bound notebook, on the left of the "What's new" header. */
function NotebookBadge() {
  const disc = useArtId('badge-disc');
  const rim = useArtId('badge-rim');
  return (
    <g>
      <defs>
        <radialGradient id={disc} gradientUnits="userSpaceOnUse" cx="25.5" cy="9.9" r="39.2">
          <stop offset="0.32" stopColor="#fefdfd" />
          <stop offset="0.42" stopColor="#f7f3e7" />
          <stop offset="0.52" stopColor="#f7e3bd" />
          <stop offset="0.72" stopColor="#e7d3a5" />
          <stop offset="1" stopColor="#d6c38c" />
        </radialGradient>
        <linearGradient id={rim} x1="0.15" y1="0.15" x2="0.85" y2="0.85">
          <stop offset="0" stopColor="#a2a8b4" />
          <stop offset="1" stopColor="#65718a" />
        </linearGradient>
      </defs>
      <circle cx="24.5" cy="24.5" r="20" fill={`url(#${disc})`} stroke={`url(#${rim})`} />
      <path d={NOTEBOOK_PAGE} fill="#f1f2f4" />
      <path
        d="M10.19 24.2L22.06 28.43M12.81 22.04L24.76 26.04M15.44 19.88L27.47 23.65M18.06 17.72L30.17 21.25"
        fill="none"
        stroke="#8c94a6"
        strokeWidth="0.9"
        strokeDasharray="4 1 2.5 1 5 1.2"
      />
      <g fill="#fefdfd" stroke="#c4ae76" strokeWidth="1.1">
        {NOTEBOOK_RINGS.map(([cx, cy]) => (
          <circle key={cx} cx={cx} cy={cy} r="2.4" />
        ))}
      </g>
      <path d="M7.4 25.8L21.8 31.2L21.6 38L5.3 28.6Z" fill="#b5aa8c" />
      <path d="M21.8 31.2L36.1 18.4L40.4 20.7L21.6 38Z" fill="#686426" />
      <path d="M21.8 31.2L36.1 18.4" fill="none" stroke="#9f9860" opacity="0.47" />
      <path
        d="M5.3 28.6L21.6 38L40.4 20.7"
        fill="none"
        stroke="#000000"
        strokeWidth="1.9"
        strokeLinejoin="miter"
      />
    </g>
  );
}

/** Top of the right-hand box: "What's new at amazon.com". */
export function WhatsNewHeader() {
  return (
    <Art name="whats-new" width={174} height={50} label="New at Amazon.com">
      <path d="M0 50V11A11 11 0 0 1 11 0H163A11 11 0 0 1 174 11V50Z" fill={PERIWINKLE} />
      <g fill="none">
        <path d="M0.5 49V11A10.5 10.5 0 0 1 11 0.5H163A10.5 10.5 0 0 1 172.2 6" stroke="#d1d8ec" />
        <path d="M1.5 49V11A9.5 9.5 0 0 1 11 1.5H163A9.5 9.5 0 0 1 171.4 6.6" stroke="#b0bdd6" />
        <path d="M173.5 7.5V50" stroke="#585e63" />
        <path d="M172.5 7V50" stroke="#7589a9" />
        <path d="M2 48.5H173" stroke="#6d788d" />
        <path d="M0 49.5H174" stroke="#22282e" />
      </g>
      <path d="M5 45V11A6 6 0 0 1 11 5H163A7 7 0 0 1 170 12V45Z" fill={PANEL} />
      <NotebookBadge />
      <text
        className="az-arial"
        x="49.1"
        y="20"
        textLength="79.9"
        lengthAdjust="spacing"
        style={{ fontSize: 12.35, fontWeight: 400, fontStyle: 'italic' }}
        fill="#222222"
      >
        What&rsquo;s new at
      </text>
      <rect x="133" y="16" width="32" height="1" fill="#000000" />
      <g fill="#000000">
        <text
          className="az-label"
          y="38"
          x="49.6 61.25 79.95 92.3 101.95 114"
          style={{ fontSize: 23.4, fontWeight: 700 }}
        >
          amazon
        </text>
        <text
          className="az-label"
          transform="translate(0 38) scale(1.06 1)"
          x="117.736 120.236 129.67 139.858"
          style={{ fontSize: 23.4, fontWeight: 400 }}
        >
          .com
        </text>
      </g>
    </Art>
  );
}

/** Bottom of the right-hand box: the "New for You Home Page" button. */
export function NewForYouFooter() {
  return (
    <Art name="new-for-you" width={174} height={40} label="New For You">
      <path d="M0 0H174V29A11 11 0 0 1 163 40H11A11 11 0 0 1 0 29Z" fill={PERIWINKLE} />
      <g fill="none">
        <path d="M1 0V29A10 10 0 0 0 4.4 36.6" stroke="#abbbdc" strokeWidth="2" />
        <path d="M0 0.5H173" stroke="#cfd7ef" />
        <path d="M0 1.5H172" stroke="#abbbdc" />
        <path d="M172.5 2V29A9.5 9.5 0 0 1 163 38.5H9" stroke="#627492" />
        <path d="M172.5 2V24" stroke="#748ec3" />
        <path d="M173.5 1V29A10.5 10.5 0 0 1 163 39.5H10" stroke="#293039" />
      </g>
      <path d="M4 4H155V36H11A7 7 0 0 1 4 29Z" fill={PANEL} />
      <circle cx="154.8" cy="19.75" r="15.5" fill={PANEL} stroke="#627492" />
      <path d="M161 5.27A15.75 15.75 0 0 1 160.19 34.55A15.44 15.44 0 0 0 161 5.27Z" fill="#627492" />
      <path d="M168.87 13.25A15.5 15.5 0 0 1 141.54 27.78A15.74 15.74 0 0 0 168.87 13.25Z" fill="#293039" />
      <path d="M148.3 10.05L165.75 19.5L148.3 28.45Z" fill="#627492" />
      <text
        className="az-label"
        y="23.5"
        x="5.95 14.2 20.903 29.934 34.044 37.966 45.044 48.856 52.466 58.45 65.528 71.95 75.559 83.591 90.169 100.591 106.794 110.403 116.419 123.137 129.903"
        style={{ fontSize: 13.3, fontWeight: 600 }}
        fill="#01299d"
      >
        New for You Home Page
      </text>
      <rect x="6" y="25" width="130.7" height="1" fill="#3857b3" />
    </Art>
  );
}
