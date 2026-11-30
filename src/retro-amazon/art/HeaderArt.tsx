import { RetroLink } from '../RetroLink';

const WIDTH = 590;
const HEIGHT = 71;

const TAB_FILL = '#eeeecc';
const TAB_LINE = '#333333';
const SELECTED_FILL = '#006699';
const SELECTED_LINE = '#2a4549';
const SELECTED_TEXT = '#ffcc66';
const INK = '#171717';
const PILL_LINE = '#393931';

/**
 * `x` and `length` put the ink of each label on the pixel columns it occupies
 * in the July 2000 header, so the lettering keeps the original's uneven,
 * hand-tracked spacing.
 */
type LabelLine = { text: string; x: number; length: number };

type Tab = {
  name: string;
  /** Pixel columns of the 1px dividers on either side of the tab. */
  x0: number;
  x1: number;
  lines: LabelLine[];
  selected?: boolean;
};

const TOP_ROW: Tab[] = [
  {
    name: 'Auctions',
    x0: 153,
    x1: 205,
    lines: [{ text: 'AUCTIONS', x: 158.03, length: 43.24 }],
  },
  {
    name: 'Art & Collectibles',
    x0: 205,
    x1: 277,
    lines: [
      { text: 'ART &', x: 228.03, length: 27.2 },
      { text: 'COLLECTIBLES', x: 209.6, length: 63.67 },
    ],
  },
  {
    name: 'zShops',
    x0: 277,
    x1: 319,
    lines: [{ text: 'zSHOPS', x: 281.85, length: 33.43 }],
  },
  {
    name: 'Kitchen',
    x0: 319,
    x1: 366,
    lines: [{ text: 'KITCHEN', x: 324.3, length: 37.4 }],
  },
  {
    name: 'Lawn & Patio',
    x0: 366,
    x1: 413,
    lines: [
      { text: 'LAWN &', x: 372.3, length: 35.93 },
      { text: 'PATIO', x: 377.3, length: 26.08 },
    ],
  },
  {
    name: 'Tools & Hardware',
    x0: 413,
    x1: 472,
    lines: [
      { text: 'TOOLS &', x: 424.91, length: 37.32 },
      { text: 'HARDWARE', x: 417.3, length: 52.06 },
    ],
  },
];

const BOTTOM_ROW: Tab[] = [
  {
    name: 'Welcome',
    x0: 41,
    x1: 95,
    lines: [{ text: 'WELCOME', x: 45.85, length: 44.52 }],
    selected: true,
  },
  {
    name: 'Books',
    x0: 95,
    x1: 134,
    lines: [{ text: 'BOOKS', x: 101.3, length: 28.97 }],
  },
  {
    name: 'Music',
    x0: 134,
    x1: 173,
    lines: [{ text: 'MUSIC', x: 140.56, length: 28.54 }],
  },
  {
    name: 'DVD & Video',
    x0: 173,
    x1: 215,
    lines: [
      { text: 'DVD &', x: 180.3, length: 27.93 },
      { text: 'VIDEO', x: 181.03, length: 27.35 },
    ],
  },
  {
    name: 'Electronics',
    x0: 215,
    x1: 282,
    lines: [{ text: 'ELECTRONICS', x: 220.3, length: 57.97 }],
  },
  {
    name: 'Software',
    x0: 282,
    x1: 338,
    lines: [{ text: 'SOFTWARE', x: 286.89, length: 47.48 }],
  },
  {
    name: 'Toys & Video Games',
    x0: 338,
    x1: 412,
    lines: [
      { text: 'TOYS &', x: 361.91, length: 29.32 },
      { text: 'VIDEO GAMES', x: 344.03, length: 63.24 },
    ],
  },
  {
    name: 'Health & Beauty',
    x0: 412,
    x1: 466,
    lines: [
      { text: 'HEALTH', x: 422.3, length: 33.4 },
      { text: '& BEAUTY', x: 416.37, length: 44.6 },
    ],
  },
  {
    name: 'Home Living',
    x0: 466,
    x1: 513,
    lines: [
      { text: 'HOME', x: 476.3, length: 28.06 },
      { text: 'LIVING', x: 474.3, length: 31.18 },
    ],
  },
];

const TOP_ROW_Y = 19;
const BOTTOM_ROW_Y = 45;
/** The back row runs on behind the front row so it shows through the notches. */
const TOP_ROW_END = 58;
const BOTTOM_ROW_END = HEIGHT + 1;

/**
 * Folder-tab outline: a slanted side that eases into a tight shoulder. The
 * curves are fitted to the original artwork, whose right shoulder is a little
 * tighter than its left one.
 */
function tabPath(tab: Tab, top: number, bottom: number): string {
  const left = tab.x0 + 0.5;
  const right = tab.x1 + 0.5;
  const edge = top + 0.5;
  return [
    `M${left} ${bottom}`,
    `V${top + 9.53}`,
    `C${left} ${top + 7.1} ${tab.x0 + 3.41} ${edge} ${tab.x0 + 10.66} ${edge}`,
    `H${tab.x1 - 9.41}`,
    `C${tab.x1 - 3.52} ${edge} ${right} ${top + 5.22} ${right} ${top + 10.23}`,
    `V${bottom}`,
  ].join('');
}

function labelBaselines(top: number, lineCount: number): number[] {
  return lineCount === 1 ? [top + 18] : [top + 12, top + 22];
}

function TabShape({
  tab,
  top,
  bottom,
}: {
  tab: Tab;
  top: number;
  bottom: number;
}) {
  const baselines = labelBaselines(top, tab.lines.length);
  return (
    <g>
      <path
        d={tabPath(tab, top, bottom)}
        fill={tab.selected ? SELECTED_FILL : TAB_FILL}
        stroke={tab.selected ? SELECTED_LINE : TAB_LINE}
      />
      {tab.lines.map((line, i) => (
        <text
          key={line.text}
          className="az-label"
          x={line.x}
          y={baselines[i]}
          textLength={line.length}
          lengthAdjust="spacing"
          fill={tab.selected ? SELECTED_TEXT : TAB_LINE}
        >
          {line.text}
        </text>
      ))}
    </g>
  );
}

function Logo() {
  return (
    <g>
      <text
        className="az-logo-bold"
        transform="translate(0.1 21.25) scale(0.964 1)"
        letterSpacing="0.26"
        fill="#040404"
      >
        amazon
      </text>
      <text
        className="az-logo-light"
        x="87.2"
        y="21.25"
        letterSpacing="-2"
        fill="#040404"
      >
        .com
      </text>
      <g fill="none" stroke="#575750" strokeWidth="0.7">
        <circle cx="135.9" cy="19.3" r="1.75" />
        <path d="M135.3 20.3v-2h.7a.55.55 0 0 1 0 1.1h-.7m.7 0 .6.9" strokeWidth="0.5" />
      </g>
      <path
        fill="#ff9900"
        d="M11.6 22.2C17 25.5 26 28.7 35 28.7 41 28.7 47.5 27.2 53.6 25.1L54 26.4C48.5 29.8 42 32 35 32 27 32 17 28.6 11.6 22.2ZM50.6 22H58.1C58.1 24.9 57.4 27.6 55.6 30.5L54.5 29.8C55.3 27.8 55.6 25.8 55.5 23.7L51 23.6C50.4 23.9 49.8 23.9 49.5 23.6Z"
      />
    </g>
  );
}

function Cart() {
  return (
    <g fill="none" stroke={INK}>
      <path
        d="M520.8 4.2 523.2 10.7H531.7L535.4 2.4 535.6 1.7H539"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M523 4.5H534M523 6.5H532M523 8.5H530" strokeDasharray="1 1" />
      <g fill={INK} stroke="none">
        <circle cx="524.5" cy="14.5" r="1.5" />
        <circle cx="531.5" cy="14.5" r="1.5" />
      </g>
    </g>
  );
}

function AccountButton() {
  return (
    <g>
      <rect
        x="507.5"
        y="21.5"
        width="82"
        height="15"
        rx="5.5"
        fill="url(#az-pill-fill)"
        stroke={PILL_LINE}
      />
      <path d="M509 26v7" stroke="#ffffff" strokeWidth="2" />
      <path d="M587.5 26v7" stroke="#dedebd" />
      <path d="M588.5 26v7" stroke="#bdbdad" />
      <text
        className="az-label"
        x="513.03"
        y="33"
        textLength="71"
        lengthAdjust="spacing"
        fill={PILL_LINE}
      >
        YOUR ACCOUNT
      </text>
    </g>
  );
}

type HitArea = { label: string; rect: [number, number, number, number] };

const STORE_AREAS: HitArea[] = [
  { label: 'Welcome', rect: [40, 45, 95, 71] },
  { label: 'Books', rect: [96, 45, 134, 71] },
  { label: 'Music', rect: [135, 45, 173, 71] },
  { label: 'DVD & Video', rect: [174, 45, 215, 71] },
  { label: 'Electronics', rect: [216, 45, 282, 71] },
  { label: 'Software', rect: [283, 45, 338, 71] },
  { label: 'Toys & Video Games', rect: [339, 45, 412, 71] },
  { label: 'Health & Beauty', rect: [413, 45, 466, 71] },
  { label: 'Home Living', rect: [467, 45, 513, 71] },
  { label: 'Auctions', rect: [154, 19, 205, 45] },
  { label: 'Art & Collectibles', rect: [206, 19, 277, 45] },
  { label: 'zShops', rect: [278, 19, 319, 45] },
  { label: 'Kitchen', rect: [320, 19, 366, 45] },
  { label: 'Lawn & Patio', rect: [367, 19, 413, 45] },
  { label: 'Tools & Hardware', rect: [414, 19, 472, 45] },
];

const UTILITY_AREAS: HitArea[] = [
  { label: 'View Cart', rect: [520, 0, 538, 15] },
  { label: 'Help', rect: [556, 6, 581, 12] },
  { label: 'Your Account', rect: [507, 22, 588, 39] },
];

function HitLink({ area, current }: { area: HitArea; current?: boolean }) {
  const [x0, y0, x1, y1] = area.rect;
  return (
    <RetroLink
      className="az-hit"
      aria-label={area.label}
      aria-current={current ? 'page' : undefined}
      style={{ left: x0, top: y0, width: x1 - x0, height: y1 - y0 }}
    />
  );
}

/** The two-row "tab insanity" masthead, redrawn as vector art. */
export function HeaderArt() {
  return (
    <div
      className="az-art az-art-center"
      data-art="header"
      style={{ width: WIDTH, height: HEIGHT }}
    >
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        width={WIDTH}
        height={HEIGHT}
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient
            id="az-pill-fill"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="22.5"
            x2="0"
            y2="35.5"
          >
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.077" stopColor="#ffffef" />
            <stop offset="0.154" stopColor="#f7f6d7" />
            <stop offset="0.231" stopColor="#efefce" />
            <stop offset="0.769" stopColor="#efefce" />
            <stop offset="0.846" stopColor="#dedebd" />
            <stop offset="0.923" stopColor="#bdbdad" />
            <stop offset="1" stopColor="#94948c" />
          </linearGradient>
        </defs>
        <Logo />
        {TOP_ROW.map((tab) => (
          <TabShape
            key={tab.name}
            tab={tab}
            top={TOP_ROW_Y}
            bottom={TOP_ROW_END}
          />
        ))}
        {BOTTOM_ROW.map((tab) => (
          <TabShape
            key={tab.name}
            tab={tab}
            top={BOTTOM_ROW_Y}
            bottom={BOTTOM_ROW_END}
          />
        ))}
        <Cart />
        <path d="M547.5 2v15" stroke="#222222" />
        <text
          className="az-label az-label-wide"
          transform="translate(556.11 13) scale(1.1 1)"
          x="0 7.27 12.91 18.18"
          fill={INK}
        >
          HELP
        </text>
        <AccountButton />
      </svg>
      <RetroLink
        className="az-hit"
        aria-label="Amazon.com"
        style={{ left: 0, top: 5, width: 139, height: 28 }}
      />
      <nav aria-label="Stores">
        {STORE_AREAS.map((area) => (
          <HitLink
            key={area.label}
            area={area}
            current={area.label === 'Welcome'}
          />
        ))}
      </nav>
      {UTILITY_AREAS.map((area) => (
        <HitLink key={area.label} area={area} />
      ))}
    </div>
  );
}
