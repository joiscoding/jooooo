import { useId } from 'react';
import type { ReactNode } from 'react';

type ArtProps = {
  /** Names the piece for tooling, as data-art. */
  name: string;
  width: number;
  height: number;
  /** Alt text. Leave it out when the piece is decoration. */
  label?: string;
  className?: string;
  children: ReactNode;
};

/** One fixed-size piece of redrawn artwork, standing in for one of the page's GIFs. */
export function Art({
  name,
  width,
  height,
  label,
  className,
  children,
}: ArtProps) {
  return (
    <span
      className={className ? `az-art ${className}` : 'az-art'}
      data-art={name}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{ width, height }}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        aria-hidden="true"
        focusable="false"
      >
        {children}
      </svg>
    </span>
  );
}

/** A document-unique id for gradients and clip paths, safe to use in url(#…). */
export function useArtId(prefix: string): string {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return `az-${prefix}-${id}`;
}
