import type { AnchorHTMLAttributes, MouseEvent } from 'react';

type RetroLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  /** A few links in the reference capture render pure blue instead of #003399. */
  bright?: boolean;
};

/** A link that looks and focuses like the real thing but goes nowhere. */
export function RetroLink({
  bright = false,
  className,
  onClick,
  ...rest
}: RetroLinkProps) {
  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    onClick?.(e);
  }

  const classes = [className, bright ? 'az-link-bright' : null]
    .filter(Boolean)
    .join(' ');

  return (
    <a
      href="#"
      className={classes || undefined}
      onClick={handleClick}
      {...rest}
    />
  );
}
