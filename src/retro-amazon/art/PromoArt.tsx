import { Art, useArtId } from './Art';

export type Store = 'sothebys' | 'electronics' | 'kitchen';

const STORE_HEADS: Record<Store, { width: number; label: string; ink: string }> = {
  sothebys: { width: 170, label: "In Sotheby's", ink: '#8ea7cf' },
  electronics: { width: 98, label: 'In Electronics', ink: '#94add6' },
  kitchen: { width: 95, label: 'In Kitchen', ink: '#8ca5ce' },
};

function StoreName({ store }: { store: Store }) {
  switch (store) {
    case 'sothebys':
      return (
        <>
          <text
            className="az-label"
            x="20.9"
            y="18"
            textLength="64.2"
            lengthAdjust="spacing"
            style={{ fontSize: 15.25, fontWeight: 700 }}
          >
            sothebys
          </text>
          <text
            className="az-label"
            x="85.5"
            y="18"
            textLength="81.42"
            lengthAdjust="spacing"
            style={{ fontSize: 15.25, fontWeight: 500 }}
          >
            .amazon.com
          </text>
        </>
      );
    case 'electronics':
      return (
        <text
          className="az-label"
          x="22.45"
          y="18"
          textLength="72.3"
          lengthAdjust="spacing"
          style={{ fontSize: 15.2, fontWeight: 600 }}
        >
          Electronics
        </text>
      );
    case 'kitchen':
      return (
        <text
          className="az-label"
          x="23.13"
          y="19"
          textLength="67.11"
          lengthAdjust="spacing"
          style={{ fontSize: 20.25, fontWeight: 700 }}
        >
          Kitchen
        </text>
      );
    default: {
      const unhandled: never = store;
      return unhandled;
    }
  }
}

/** "(In) Store" title that sits above each featured item. */
export function StoreHead({ store }: { store: Store }) {
  const { width, label, ink } = STORE_HEADS[store];
  return (
    <Art name={`head-${store}`} width={width} height={23} label={label}>
      <circle cx="9.5" cy="9.5" r="9.15" fill="none" stroke={ink} strokeWidth="0.95" />
      <g fill={ink}>
        <text
          className="az-label"
          x="3.68"
          y="15.5"
          textLength="13.61"
          lengthAdjust="spacing"
          style={{ fontSize: 17.2, fontWeight: 400 }}
        >
          In
        </text>
        <StoreName store={store} />
      </g>
    </Art>
  );
}

type PortholeProps = {
  /** Square product photo; it is cropped to the ring. */
  photo: string;
  /** Alt text. Leave it out when the porthole only repeats a nearby link. */
  label?: string;
  /** Brand name set on a blue band across the bottom. */
  band?: string;
};

/** Product photo framed in a periwinkle ring. */
export function Porthole({ photo, label, band }: PortholeProps) {
  const clip = useArtId('porthole');
  return (
    <Art name="porthole" width={73} height={72} label={label}>
      <defs>
        <clipPath id={clip}>
          <circle cx="34.5" cy="33.5" r="32" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="73" height="72" fill="#ffffff" />
        <image href={photo} x="2.5" y="1.5" width="64" height="64" />
        {band ? (
          <>
            <rect y="44" width="73" height="28" fill="#345bad" />
            <text
              className="az-label"
              x="35.6"
              y="55"
              textAnchor="middle"
              style={{ fontSize: 10.8, fontWeight: 700 }}
              fill="#ffffff"
            >
              {band}
            </text>
          </>
        ) : null}
      </g>
      <circle
        cx="34.5"
        cy="33.5"
        r="32.1"
        fill="none"
        stroke="#8ca5ce"
        strokeWidth="3.4"
      />
    </Art>
  );
}

/** "We welcome Visa" strip with a little card. */
export function VisaStrip() {
  return (
    <Art name="visa" width={102} height={24} label="We welcome Visa">
      <g shapeRendering="crispEdges">
        <rect x="70" y="2" width="30" height="19" fill="#90b3cb" />
        <rect x="70" y="3" width="2" height="17" fill="#467a9f" />
        <rect x="70" y="20" width="29" height="1" fill="#5b8eb4" />
        <rect x="70" y="3" width="28" height="2" fill="#286892" />
        <rect x="72" y="5" width="26" height="2" fill="#05477c" />
        <rect x="98" y="3" width="1" height="4" fill="#05477c" />
        <rect x="72" y="7" width="26" height="1" fill="#4f84aa" />
        <rect x="98" y="7" width="1" height="1" fill="#286892" />
        <rect x="71" y="8" width="1" height="7" fill="#c6d7e4" />
        <rect x="72" y="8" width="26" height="7" fill="#ffffff" />
        <rect x="98" y="8" width="1" height="7" fill="#5b8eb4" />
        <rect x="71" y="15" width="1" height="4" fill="#cebc87" />
        <rect x="72" y="15" width="26" height="1" fill="#ffcd6f" />
        <rect x="98" y="15" width="1" height="1" fill="#467a9f" />
        <rect x="72" y="16" width="26" height="3" fill="#ff9b00" />
        <rect x="98" y="16" width="1" height="3" fill="#9e771b" />
        <rect x="72" y="19" width="27" height="1" fill="#9e771b" />
        <rect x="70" y="19" width="1" height="1" fill="#286892" />
      </g>
      <g fill="#05477c">
        <text
          className="az-arial"
          y="14.5"
          x="74.85 80.7 83 88.1"
          style={{ fontSize: 8.8, fontStyle: 'italic' }}
        >
          VISA
        </text>
        <text
          className="az-label"
          y="14.5"
          x="9.1 18.292 22.68 26.415 34.743 40.116 43.102 47.74 53.476 62.35"
          style={{ fontSize: 11.6, fontWeight: 500 }}
        >
          We welcome
        </text>
      </g>
    </Art>
  );
}

/** Small navy banner for the Amazon.com NextCard Visa. */
export function NextCardBanner() {
  return (
    <Art name="nextcard" width={120} height={24} label="Apply Now!">
      <rect x="1" width="118" height="24" rx="5.5" fill="#000066" />
      <g fill="#ffffff" stroke="#ffffff" strokeWidth="0.2">
        <text
          className="az-verdana"
          transform="translate(0 7) scale(1.01 1)"
          x="17.08 20.29 26.48 30.97 35.46 42.21 51.4 57.46 62.38 68.6 74.54 77.68 83.53 89.25"
          style={{ fontSize: 8.7 }}
        >
          the Amazon.com
        </text>
        <text
          className="az-verdana"
          transform="translate(0 14) scale(1.012 1)"
          x="28.8 34.73 39.57 44.45 47.28 53.3 58.18 61.31 65.23 69.15 74.73 77.23 81.8"
          style={{ fontSize: 7.3 }}
        >
          NextCard Visa
        </text>
      </g>
      <g fill="#ffffff">
        <rect x="1" y="11" width="26" height="1" />
        <rect x="90" y="12" width="29" height="1" />
      </g>
      <text
        className="az-verdana"
        transform="translate(0 22) scale(1.576 1)"
        x="10.82 17.65 23.49 29.51 32.6 36.79 40.97 48.24 53.99 62.25"
        style={{ fontSize: 8.6 }}
        fill="#ffcc00"
        stroke="#ffcc00"
        strokeWidth="0.4"
      >
        Apply Now!
      </text>
    </Art>
  );
}

type BookCoverProps = {
  src: string;
  srcSet: string;
  label?: string;
};

/** Book jacket with a red "50% off" burst over its lower left corner. */
export function BookCover({ src, srcSet, label }: BookCoverProps) {
  const fill = useArtId('burst');
  return (
    <span
      className="az-art"
      data-art="cover"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{ width: 71, height: 97 }}
    >
      <img
        className="az-cover-photo"
        src={src}
        srcSet={srcSet}
        alt=""
        width={63}
        height={90}
      />
      <svg
        viewBox="0 0 71 97"
        width={71}
        height={97}
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <radialGradient
            id={fill}
            gradientUnits="userSpaceOnUse"
            cx="8.2"
            cy="71.25"
            r="30.55"
          >
            <stop offset="0" stopColor="#ff474a" />
            <stop offset="0.45" stopColor="#fa181a" />
            <stop offset="0.61" stopColor="#e00805" />
            <stop offset="1" stopColor="#bf0000" />
          </radialGradient>
        </defs>
        <circle cx="14.5" cy="82.5" r="14.5" fill={`url(#${fill})`} />
        <g fill="#ffe6c6">
          <text
            className="az-label"
            transform="translate(0 82) skewX(-6.1)"
            x="2.9 9.85 15.8"
            style={{ fontSize: 12.65, fontWeight: 700 }}
          >
            50%
          </text>
          <text
            className="az-label"
            transform="translate(0 92) skewX(-11.5)"
            x="5.95 12.75 17.1"
            style={{ fontSize: 11.35, fontWeight: 600 }}
          >
            off
          </text>
        </g>
      </svg>
    </span>
  );
}
