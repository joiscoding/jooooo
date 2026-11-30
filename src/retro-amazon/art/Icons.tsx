import { Art, useArtId } from './Art';

const DISC = '#90a5c9';
const FORMAT_DISC = '#8ca5cc';

export type Category =
  | 'books'
  | 'music'
  | 'video'
  | 'toys'
  | 'electronics'
  | 'vhs'
  | 'dvd';

type FormatMarkProps = {
  text: string;
  x: number;
  skew: number;
  length: number;
  size: number;
};

/** Lowercase italic lettering for the two format badges. */
function FormatMark({ text, x, skew, length, size }: FormatMarkProps) {
  return (
    <text
      className="az-label"
      transform={`translate(${x} 12) skewX(${skew})`}
      textLength={length}
      lengthAdjust="spacing"
      style={{ fontSize: size, fontWeight: 500 }}
      fill="#ffffff"
    >
      {text}
    </text>
  );
}

const SPROCKET_HOLES = (
  <>
    <rect x="4.95" y="4" width="1.55" height="1.8" />
    <rect x="8.15" y="4" width="1.65" height="1.8" />
    <rect x="11.4" y="4" width="1.6" height="1.8" />
  </>
);

function Pictogram({ category }: { category: Category }) {
  switch (category) {
    case 'books':
      return (
        <g fill="none" stroke="#ffffff">
          <path d="M5 4.25H12.5V12.4H10" strokeWidth="1.25" />
          <path d="M4.7 4.2V13" strokeWidth="1.25" />
          <path d="M5.45 5.65H8L10.05 6.5" />
          <path d="M10 6V15.4" strokeWidth="1.3" />
          <path d="M4.3 12.3L9.4 14.4" strokeWidth="1.4" />
        </g>
      );
    case 'music':
      return (
        <>
          <g fill="none" stroke="#ffffff">
            <path d="M6.2 3.7V11.6" strokeWidth="1.25" />
            <path d="M13.3 6.7V13.3" strokeWidth="1.2" />
            <path d="M6.1 4.3L13.3 6.9" strokeWidth="1.2" />
            <path d="M6.45 7.2L13.4 10.1" strokeWidth="1.1" />
          </g>
          <g fill="#ffffff">
            <ellipse cx="4.95" cy="11.2" rx="1.6" ry="1.4" />
            <ellipse cx="11.95" cy="13.6" rx="1.6" ry="1.4" />
          </g>
        </>
      );
    case 'video':
      return (
        <>
          <rect x="4.1" y="3.25" width="9.2" height="11.5" fill="#ffffff" />
          <g fill={DISC}>
            <rect x="5.7" y="6.65" width="5.65" height="4.75" />
            <rect x="12.2" y="6.65" width="3" height="4.75" />
            {SPROCKET_HOLES}
            <g transform="matrix(1 0 0 -1 0 18)">{SPROCKET_HOLES}</g>
          </g>
        </>
      );
    case 'toys':
      return (
        <>
          <g fill="#ffffff">
            <rect x="2.8" y="3.9" width="3.6" height="3.3" rx="0.55" />
            <rect x="11.15" y="3.9" width="4.2" height="3.3" rx="0.55" />
            <path d="M2.65 5.1H14.9V10.4C14.9 14.7 11.5 15.8 9.45 15.8C6.1 15.8 2.65 14.7 2.65 10.4Z" />
          </g>
          <g fill={DISC}>
            <ellipse cx="6.05" cy="7.7" rx="0.9" ry="0.75" />
            <ellipse cx="11.9" cy="7.7" rx="0.9" ry="0.75" />
            <ellipse cx="9.05" cy="10.3" rx="1.7" ry="1.4" />
          </g>
          <g fill="none" stroke={DISC} strokeWidth="1.2">
            <path d="M5.7 12.5L8.15 13.5H10.1L12.3 12.5" />
            <path d="M9.05 11.4V13.2" />
          </g>
        </>
      );
    case 'electronics':
      return (
        <>
          <path
            fill="#ffffff"
            d="M8.85 4.3L11.35 4.1L11.75 10L12.7 10L12.75 12.8L5.05 12.3L2.9 11.1L7.2 6.4L7.7 5.6Z"
          />
          <g fill="none" stroke="#ffffff">
            <path d="M5.6 2.4L8 5" strokeWidth="1.1" />
            <path d="M2.65 6L5.3 8.55" strokeWidth="1.05" />
            <path d="M9.1 12.45Q12.9 13.15 14.3 14.8" strokeWidth="1.8" />
          </g>
        </>
      );
    case 'vhs':
      return <FormatMark text="vhs" x={1.8} skew={-11.9} length={13.2} size={8.7} />;
    case 'dvd':
      return <FormatMark text="dvd" x={1.4} skew={-12.6} length={14} size={8.85} />;
    default: {
      const unhandled: never = category;
      return unhandled;
    }
  }
}

function Disc({ category }: { category: Category }) {
  switch (category) {
    case 'vhs':
    case 'dvd':
      return <circle cx="9.2" cy="9.05" r="8.55" fill={FORMAT_DISC} />;
    case 'toys':
      return <circle cx="8.8" cy="9" r="8.95" fill={DISC} />;
    case 'books':
    case 'music':
    case 'video':
    case 'electronics':
      return <circle cx="9" cy="9" r="9.05" fill={DISC} />;
    default: {
      const unhandled: never = category;
      return unhandled;
    }
  }
}

/** The 18px periwinkle roundel that marks a store or format. */
export function CategoryIcon({ category }: { category: Category }) {
  return (
    <Art name={`icon-${category}`} width={18} height={18}>
      <Disc category={category} />
      <Pictogram category={category} />
    </Art>
  );
}

/** Green "moving up" arrow beside each Movers & Shakers percentage. */
export function UpArrow() {
  return (
    <Art name="arrow-up" width={13} height={11} label="Up">
      <path
        d="M6.1 0H6.9L12.9 6V7H10V11H3V7H0.1V6Z"
        fill="#329a02"
        shapeRendering="crispEdges"
      />
    </Art>
  );
}

/** Small orange pointer in front of a "see more" link. */
export function OrangeArrow() {
  return (
    <Art name="arrow-orange" width={10} height={9}>
      <path
        d="M0 0H0.9L4.9 4V5L0.9 9H0Z"
        fill="#cc6600"
        shapeRendering="crispEdges"
      />
    </Art>
  );
}

const GO_LETTERS = [
  'M9.07 8.44Q9.07 7.1 7.73 7.1H5.92Q4.1 7.1 4.1 8.92V12.18Q4.1 14 5.92 14H7.25Q9.07 14 9.07 12.18V10H7V11H7.45V12.22Q7.45 12.96 6.71 12.96H6.46Q5.72 12.96 5.72 12.22V8.88Q5.72 8.14 6.46 8.14H7.15Q7.45 8.14 7.45 8.44Z',
  'M11.82 7.1H13.16Q14.98 7.1 14.98 8.92V12.18Q14.98 14 13.16 14H11.82Q10 14 10 12.18V8.92Q10 7.1 11.82 7.1Z',
  'M12.36 8.14H12.62Q13.36 8.14 13.36 8.88V12.22Q13.36 12.96 12.62 12.96H12.36Q11.62 12.96 11.62 12.22V8.88Q11.62 8.14 12.36 8.14Z',
  'M17 7.1H18V12H17Z',
  'M17 13H18V14H17Z',
].join('');

/** Round "GO!" button of the search box. */
export function GoArt() {
  const rim = useArtId('go-rim');
  return (
    <Art name="go" width={21} height={21}>
      <defs>
        <linearGradient
          id={rim}
          gradientUnits="userSpaceOnUse"
          x1="2.3"
          y1="2.3"
          x2="18.7"
          y2="18.7"
        >
          <stop offset="0" stopColor="#f3d2bf" />
          <stop offset="0.45" stopColor="#cc6633" />
          <stop offset="0.57" stopColor="#cc6633" />
          <stop offset="1" stopColor="#a44f25" />
        </linearGradient>
      </defs>
      <circle cx="10.5" cy="10.5" r="10.5" fill="#cc6633" />
      <circle cx="10.5" cy="10.5" r="9.69" fill="none" stroke={`url(#${rim})`} strokeWidth="1.62" />
      <path d={GO_LETTERS} fill="#ffffff" fillRule="evenodd" />
    </Art>
  );
}

/** Wire shopping cart beside "View your Shopping Cart". */
export function CartIcon() {
  const mesh = useArtId('cart-mesh');
  const ink = '#1a1a00';
  return (
    <Art name="cart" width={25} height={25} label="Shopping Cart">
      <defs>
        <pattern
          id={mesh}
          patternUnits="userSpaceOnUse"
          x="-0.1"
          y="6.5"
          width="3"
          height="5.6"
        >
          <g fill={ink}>
            <rect width="1.55" height="1.75" rx="0.05" />
            <rect x="1.5" y="2.9" width="1.55" height="1.75" rx="0.05" />
          </g>
        </pattern>
      </defs>
      <path d="M0.35 7.1H18.45L15.75 14.1H4.4Z" fill={`url(#${mesh})`} />
      <g fill="none" stroke={ink}>
        <path d="M0.35 6.75L4.4 15.25" strokeWidth="1.4" />
        <path d="M20.15 3.75L15.05 15.25" strokeWidth="1.7" />
        <path d="M25 3.5H20.7" strokeWidth="1.25" opacity="0.95" />
        <path d="M25 4.4H20" stroke="#58582c" opacity="0.9" />
        <path d="M3.95 15.5H15.5" strokeWidth="1.15" />
        <path d="M3.95 16.5H15.8" stroke="#6f6f4b" />
        <path d="M0.35 7H18.45" strokeWidth="1.75" strokeDasharray="1 2" />
      </g>
      <g fill={ink} stroke="#58582c" strokeWidth="1.2">
        <circle cx="5.1" cy="19.85" r="1.55" />
        <circle cx="14.35" cy="19.85" r="1.55" />
      </g>
    </Art>
  );
}

/** Genie's lamp that links to Wish Lists. */
export function WishListIcon() {
  return (
    <Art name="wishlist" width={30} height={30} label="Wish Lists">
      <g stroke="#6f501b" strokeLinejoin="round">
        <path d="M8.9 24.6L9.5 27.2H15.6L15.9 24.8Z" fill="#d57a2e" />
        <path
          d="M0.8 16.6C1 20 3.2 22.8 6.2 24.1L8.9 24.7H15.9C18.6 23.8 21.6 22 24.1 20C26.1 18.3 28 15.2 28.7 12.2C26.4 15.2 23.6 17.6 20.8 18.4C16 20.6 6 20.8 0.8 16.6Z"
          fill="#ff923f"
        />
        <path
          d="M0 15.3L3 15V12.9H7.4C7.6 11.4 9.4 10.6 11.8 10.6C14.2 10.6 17 11.6 18 13.8L17.8 14.5C19.8 14 22.6 12.6 25 10.7L28.8 9.8L29.5 12.2C28.4 15 25.8 18.6 23.4 20.6L21.8 21.3C20.6 20.9 19.6 20.7 18.4 20.6H6C4 20.2 1.6 17.6 0 15.3Z"
          fill="#ffae3f"
        />
        <path
          d="M8 15C10 15.7 15 15.8 18.1 13.3M20.4 15.5L20.6 19C23.6 17.6 26.4 14.9 28.6 12.1"
          fill="none"
        />
      </g>
      <ellipse cx="12" cy="10.1" rx="2" ry="2" fill="#5f6f5f" />
      <g fill="none" stroke="#8b6da4" strokeWidth="1.2" strokeLinecap="round">
        <path d="M15.4 7.8C13.2 6.8 12.2 4.2 13.4 2.2C14.5 0.4 17.4 -0.2 19.3 1C21.1 2.2 21 5 19.4 6.2C18 7.2 16.2 6.5 16 5C15.9 3.9 16.8 3.3 17.6 3.7" />
        <path d="M15.4 7.8C17.4 9.6 19.8 8.8 21.8 7.4C24.2 5.7 27.4 5.3 29 7.4C29.6 8.2 29.2 9.1 28.4 9.3" />
      </g>
      <g fill="#653d86">
        <path d="M4.2 4.35L4.98 6.43L7.2 6.53L5.46 7.91L6.05 10.05L4.2 8.82L2.35 10.05L2.94 7.91L1.2 6.53L3.42 6.43Z" />
        <path d="M8.03 1.93L8.27 3.25L9.58 3.54L8.4 4.17L8.53 5.51L7.56 4.59L6.33 5.12L6.91 3.91L6.02 2.91L7.35 3.08Z" />
        <path d="M23.8 21.6L24.64 23.84L27.03 23.95L25.16 25.44L25.8 27.75L23.8 26.43L21.8 27.75L22.44 25.44L20.57 23.95L22.96 23.84Z" />
      </g>
    </Art>
  );
}

/** Sun, parasol and a cold drink: the summer reading promo. */
export function SummerIcon() {
  return (
    <Art name="summer" width={30} height={30}>
      <g fill="#ffa200">
        <circle cx="15.35" cy="15.15" r="8.3" />
        <path d="M18.9 -0.35L15.4 5.1L19.3 5.4Z" />
        <path d="M25.7 3.5L20.2 6.3L23.25 9.3Z" />
        <path d="M29.4 9.8L23.55 9.8L25.15 13.7Z" />
        <path d="M31.1 17.6L25.25 14.8L24.75 18.6Z" />
        <path d="M24.15 18.9L22.35 22.9L27.9 23.5Z" />
        <path d="M21.7 23.6L17.75 25.6L22.5 28.9Z" />
        <path d="M7.15 20.5L3.3 25.8L7.75 25.1Z" />
        <path d="M4.75 16.5L0.4 19.9L6.15 20.35Z" />
        <path d="M-1 13.5L4.85 11.8L6.8 16.25Z" />
      </g>
      <rect
        x="8.35"
        y="10.85"
        width="7.15"
        height="18.55"
        fill="#ffffff"
        stroke="#d3e8fa"
        strokeWidth="0.8"
      />
      <path d="M15.5 10.85V23.2" fill="none" stroke="#d3d2bf" />
      <rect x="8.95" y="15.4" width="5.75" height="12.8" fill="#f077e1" />
      <rect x="14.1" y="15.4" width="0.6" height="12.8" fill="#ffffff" />
      <path
        d="M1 12.2L1.8 6.4L3.2 3.9L5.45 2.4L9.2 2.5L14.7 4.8L11.6 6.6L7.45 8.8L4.3 10.4Z"
        fill="#cf3032"
      />
      <g fill="none" stroke="#b8455a">
        <path d="M7.8 8.65L10.8 15.6" strokeWidth="1.1" opacity="0.8" />
        <path d="M4.25 0.6L4.65 2.8" />
      </g>
    </Art>
  );
}
