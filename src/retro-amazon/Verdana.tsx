import { Children, cloneElement, isValidElement } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { VERDANA_CHARS, VERDANA_WIDTHS } from './verdanaWidths';

/** Keep in step with --az-sans in amazon2000.css. */
const FAMILY = "Verdana, 'DejaVu Sans', Geneva, sans-serif";
const NBSP = '\u00a0';

type Face = {
  size: 10 | 13 | 16;
  bold: boolean;
  italic: boolean;
};

type VerdanaProps = Partial<Face> & {
  as?: 'div' | 'span' | 'h2' | 'ul';
  className?: string;
  children: ReactNode;
};

type NestedProps = {
  children?: ReactNode;
  style?: CSSProperties;
};

const naturalWidths = new Map<string, number>();
let canvas: CanvasRenderingContext2D | null | undefined;

/** The face as a CSS font shorthand without its family: a width table's key. */
function shorthand({ size, bold, italic }: Face) {
  return `${italic ? 'italic' : 'normal'} ${bold ? 700 : 400} ${size}px`;
}

/** How wide this browser sets `text`, in CSS pixels. */
function naturalWidth(text: string, font: string) {
  if (canvas === undefined) {
    canvas =
      typeof document === 'undefined'
        ? null
        : document.createElement('canvas').getContext('2d');
  }
  if (!canvas) return undefined;

  const key = `${font} ${text}`;
  let width = naturalWidths.get(key);
  if (width === undefined) {
    canvas.font = `${font} ${FAMILY}`;
    width = canvas.measureText(text).width;
    naturalWidths.set(key, width);
  }
  return width;
}

/** How wide Windows set `text`: the sum of its whole-pixel glyph widths. */
function deviceWidth(text: string, widths: readonly number[]) {
  let total = 0;
  for (const char of text) {
    const index = VERDANA_CHARS.indexOf(char === NBSP ? ' ' : char);
    if (index < 0) return undefined;
    total += widths[index];
  }
  return total;
}

/**
 * Extra space after each glyph that brings `text` to its Windows width.
 * Rounded down: layout rounds a run's width up to its grid, so a hair under
 * lands on the whole pixel and a hair over would not.
 */
function tracking(text: string, font: string) {
  const widths = VERDANA_WIDTHS[font];
  if (!widths) return undefined;

  const device = deviceWidth(text, widths);
  const natural = naturalWidth(text, font);
  if (device === undefined || natural === undefined) return undefined;
  return Math.floor(((device - natural) / text.length) * 1000) / 1000;
}

function spaceStyle(face: Face): CSSProperties | undefined {
  const wordSpacing = tracking(' ', shorthand(face));
  return wordSpacing === undefined ? undefined : { wordSpacing };
}

function fitText(text: string, font: string) {
  return text
    .split(/(\s+)/)
    .filter(Boolean)
    .map((token, i) => {
      const letterSpacing = /\S/.test(token) ? tracking(token, font) : 0;
      return letterSpacing ? (
        <span key={i} style={{ letterSpacing }}>
          {token}
        </span>
      ) : (
        token
      );
    });
}

function fit(children: ReactNode, face: Face): ReactNode {
  return Children.map(children, (child) => {
    if (typeof child === 'string' || typeof child === 'number') {
      return fitText(String(child), shorthand(face));
    }
    if (
      !isValidElement<NestedProps>(child) ||
      child.type === Verdana ||
      child.type === Serif ||
      child.props.children == null
    ) {
      return child;
    }
    if (child.type !== 'b') {
      return cloneElement(child, undefined, fit(child.props.children, face));
    }
    const bold = { ...face, bold: true };
    return cloneElement(
      child,
      { style: { ...child.props.style, ...spaceStyle(bold) } },
      fit(child.props.children, bold),
    );
  });
}

/**
 * Verdana as Windows drew it in 2000: every glyph a whole number of pixels
 * wide. Browsers now use the font's fractional design widths, which moves
 * words by up to a few pixels, so each word here is letter-spaced back to the
 * width the font itself records for its size. Mark bold text up with <b>.
 * Text in a face without a width table is left as the browser sets it.
 */
export function Verdana({
  as: Tag = 'div',
  size = 13,
  bold = false,
  italic = false,
  className,
  children,
}: VerdanaProps) {
  const face = { size, bold, italic };
  const classes = [
    'az-sans',
    `az-sans-${size}`,
    bold ? 'az-bold' : null,
    italic ? 'az-italic' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag className={classes} style={spaceStyle(face)}>
      {fit(children, face)}
    </Tag>
  );
}

/** Body serif inside a Verdana block. Its text is left as set. */
export function Serif({ children }: { children: ReactNode }) {
  return <span className="az-serif">{children}</span>;
}
