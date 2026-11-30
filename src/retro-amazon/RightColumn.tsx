import { Fragment } from 'react';
import { IconLink } from './IconLink';
import { RetroLink } from './RetroLink';
import { Serif, Verdana } from './Verdana';
import { CartIcon, OrangeArrow, UpArrow, WishListIcon } from './art/Icons';
import type { Category } from './art/Icons';
import { NewForYouFooter, SectionBar, WhatsNewHeader } from './art/PanelArt';

const NBSP = '\u00a0';

const NEW_RELEASES: Array<{ category: Category; title: string }> = [
  { category: 'books', title: 'Business & Investing' },
  { category: 'music', title: 'Alternative, Indie & Punk' },
  { category: 'video', title: 'VHS Action & Adventure' },
  { category: 'toys', title: 'Action Figures' },
  { category: 'electronics', title: 'Home Audio' },
];

type Mover = {
  gain: string;
  category: Category;
  title: string;
  format?: string;
  byline: string;
};

const MOVERS: Mover[] = [
  {
    gain: '582%',
    category: 'books',
    title: 'Safe Young Drivers',
    byline: 'by Phil Berardelli',
  },
  {
    gain: '783%',
    category: 'music',
    title: 'Graceland',
    byline: '~ Paul Simon',
  },
  {
    gain: '1,730%',
    category: 'vhs',
    title: "Blade Runner - The Director's Cut",
    format: 'VHS',
    byline: '~ Harrison Ford',
  },
  {
    gain: '771%',
    category: 'dvd',
    title: 'Anatomy of a Murder',
    format: 'DVD',
    byline: '~ James Stewart',
  },
];

function NewReleases() {
  return (
    <>
      <RetroLink className="az-artlink">
        <SectionBar section="new-releases" />
      </RetroLink>
      {NEW_RELEASES.map(({ category, title }) => (
        <div className="az-new-row" key={title}>
          <div className="az-new-icon">
            <IconLink category={category} />
          </div>
          <Verdana className="az-new-text">
            <RetroLink>{title}</RetroLink>
          </Verdana>
        </div>
      ))}
      <div className="az-new-more">
        <OrangeArrow />
        <Verdana as="span" bold>
          <RetroLink>More New Releases</RetroLink>
        </Verdana>
      </div>
    </>
  );
}

function MoversAndShakers() {
  return (
    <>
      <RetroLink className="az-artlink">
        <SectionBar section="movers-and-shakers" />
      </RetroLink>
      {MOVERS.map(({ gain, category, title, format, byline }) => (
        <Fragment key={title}>
          <div className="az-movers-row">
            <div className="az-movers-mark">
              <UpArrow />
            </div>
            <Verdana className="az-movers-text">
              <b className="az-green">{gain}</b>
            </Verdana>
          </div>
          <div className="az-movers-row">
            <div className="az-movers-mark az-movers-icon">
              <IconLink category={category} />
            </div>
            <Verdana className="az-movers-text">
              <RetroLink>{title}</RetroLink>
              {format ? (
                <>
                  {' '}
                  <b>{format}</b>
                </>
              ) : null}
              <br />
              {byline}
            </Verdana>
          </div>
        </Fragment>
      ))}
      <Verdana className="az-movers-all">
        <Serif>{NBSP}</Serif>
        <OrangeArrow />
        <b>
          See all the{' '}
          <RetroLink>
            Movers
            <br />
            {NBSP} &amp; Shakers
          </RetroLink>
        </b>
      </Verdana>
    </>
  );
}

function YourAccount() {
  return (
    <>
      <RetroLink className="az-artlink">
        <SectionBar section="your-account" />
      </RetroLink>
      <div className="az-account-row">
        <div className="az-account-icon">
          <RetroLink>
            <WishListIcon />
          </RetroLink>
        </div>
      </div>
      <div className="az-account-row">
        <div className="az-account-icon">
          <RetroLink tabIndex={-1} aria-hidden="true">
            <CartIcon />
          </RetroLink>
        </div>
        <Verdana className="az-account-text">
          View <RetroLink>your Shopping Cart</RetroLink>.
        </Verdana>
      </div>
    </>
  );
}

/** Right-hand box: what's new, what's selling, and the visitor's account. */
export function RightColumn() {
  return (
    <aside className="az-new" aria-label="New at Amazon.com">
      <RetroLink className="az-artlink">
        <WhatsNewHeader />
      </RetroLink>
      <div className="az-new-box">
        <Verdana className="az-new-hello">
          <b className="az-orange">Already a customer?</b>
          <br />
          <RetroLink className="az-odd-line">Sign in</RetroLink> to see
          what&apos;s{' '}
          <RetroLink>
            <b>New for You</b>
          </RetroLink>
          .
        </Verdana>
        <NewReleases />
        <MoversAndShakers />
        <YourAccount />
      </div>
      <RetroLink className="az-artlink">
        <NewForYouFooter />
      </RetroLink>
    </aside>
  );
}
