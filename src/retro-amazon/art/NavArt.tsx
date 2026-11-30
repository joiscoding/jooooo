import { RetroLink } from '../RetroLink';

const WIDTH = 590;
const HEIGHT = 28;

type NavItem = {
  label: string;
  /** Hit area, as left edge and width. */
  left: number;
  width: number;
  /** Two lines of lettering, each placed on the original's pixel columns. */
  lines: [
    { text: string; x: number; length: number },
    { text: string; x: number; length: number },
  ];
};

const ITEMS: NavItem[] = [
  {
    label: 'How to Order',
    left: 0,
    width: 118,
    lines: [
      { text: 'HOW TO', x: 39.2, length: 39.24 },
      { text: 'ORDER', x: 42.55, length: 33.52 },
    ],
  },
  {
    label: 'Gift Ideas',
    left: 119,
    width: 117,
    lines: [
      { text: 'GIFT', x: 165.55, length: 21.49 },
      { text: 'IDEAS', x: 162.2, length: 30.11 },
    ],
  },
  {
    label: 'Top Sellers',
    left: 237,
    width: 117,
    lines: [
      { text: 'TOP', x: 285.9, length: 19.34 },
      { text: 'SELLERS', x: 275.87, length: 40.44 },
    ],
  },
  {
    label: 'Friends & Favorites',
    left: 355,
    width: 116,
    lines: [
      { text: 'FRIENDS &', x: 386.2, length: 53.07 },
      { text: 'FAVORITES', x: 386.2, length: 53.11 },
    ],
  },
  {
    label: 'Free E-Cards',
    left: 472,
    width: 118,
    lines: [
      { text: 'FREE', x: 518.2, length: 24.22 },
      { text: 'E-CARDS', x: 509.2, length: 43.11 },
    ],
  },
];

const SEPARATORS = [0, 118, 236, 354, 471, 589];
const BASELINES = [12, 23];

/** The teal strip under the tabs: five two-line links between fading rules. */
export function NavArt() {
  return (
    <div
      className="az-art az-art-center"
      data-art="nav"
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
            id="az-nav-rule"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="10.5"
            x2="0"
            y2="24.5"
          >
            <stop offset="0" stopColor="#006699" />
            <stop offset="0.107" stopColor="#1473a1" />
            <stop offset="0.214" stopColor="#277da9" />
            <stop offset="0.357" stopColor="#3a8ab2" />
            <stop offset="0.536" stopColor="#5298bb" />
            <stop offset="0.714" stopColor="#6ca8c7" />
            <stop offset="0.857" stopColor="#87b7d1" />
            <stop offset="1" stopColor="#99ccff" />
          </linearGradient>
        </defs>
        <rect width={WIDTH} height={HEIGHT} fill="#006699" />
        {SEPARATORS.map((x) => (
          <rect
            key={x}
            x={x}
            y="10"
            width="1"
            height="18"
            fill="url(#az-nav-rule)"
          />
        ))}
        <rect y="27" width={WIDTH} height="1" fill="#99ccff" />
        {ITEMS.map((item) =>
          item.lines.map((line, i) => (
            <text
              key={line.text}
              className="az-label az-label-nav"
              x={line.x}
              y={BASELINES[i]}
              textLength={line.length}
              lengthAdjust="spacing"
              fill="#ffffff"
            >
              {line.text}
            </text>
          )),
        )}
      </svg>
      <nav aria-label="Services">
        {ITEMS.map((item) => (
          <RetroLink
            key={item.label}
            className="az-hit"
            aria-label={item.label}
            style={{ left: item.left, top: 0, width: item.width, height: 27 }}
          />
        ))}
      </nav>
    </div>
  );
}
