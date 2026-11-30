import type { FormEvent, ReactNode } from 'react';
import { RetroLink } from './RetroLink';
import { Verdana } from './Verdana';
import { GoArt } from './art/Icons';
import { PanelHeader } from './art/PanelArt';
import { NextCardBanner, VisaStrip } from './art/PromoArt';
import earrings from './images/zshops-earrings.jpg';
import earrings2x from './images/zshops-earrings@2x.jpg';

const SEARCH_SCOPES = [
  'All Products',
  'Books',
  'Popular Music',
  'Classical Music',
  'DVD & Video',
  'Toys & Games',
  'Electronics',
  'Software',
  'Tools & Hardware',
  'Lawn & Patio',
  'Kitchen',
  'Auctions',
  'zShops',
  'sothebys.amazon',
];

/** Store names; a pair is a name the original broke over two lines. */
const STORES: Array<string | [string, string]> = [
  'Books',
  'Music',
  'DVD & Video',
  'Electronics',
  'Software',
  'Toys',
  'Video Games',
  ['Tools &', 'Hardware'],
  'Lawn & Patio',
  'Kitchen',
  'Health & Beauty',
  'Home Living',
  'Auctions',
  ['sothebys.', 'amazon.com'],
  'zShops',
  'Gift Ideas',
  'Free e-Cards',
];

const NBSP = '\u00a0';

function ZShopsBox() {
  return (
    <div className="az-box az-zshops">
      <RetroLink className="az-zshops-thumb">
        <img
          src={earrings}
          srcSet={`${earrings} 1x, ${earrings2x} 2x`}
          alt="zShops"
          width={45}
          height={45}
        />
      </RetroLink>
      Hot in <RetroLink>zShops</RetroLink>:{' '}
      <RetroLink>diamond earrings</RetroLink>,{' '}
      <RetroLink>gift baskets</RetroLink>
    </div>
  );
}

function SearchPanel() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  return (
    <div className="az-panel">
      <PanelHeader kind="search" />
      <form
        className="az-panel-body az-search"
        role="search"
        onSubmit={handleSubmit}
      >
        <select className="az-select" name="index" aria-label="Search in">
          {SEARCH_SCOPES.map((scope) => (
            <option key={scope}>{scope}</option>
          ))}
        </select>
        <input
          className="az-input"
          type="text"
          name="field-keywords"
          aria-label="Keywords"
          autoComplete="off"
        />
        <button className="az-go" type="submit" aria-label="Go">
          <GoArt />
        </button>
      </form>
    </div>
  );
}

function BrowsePanel() {
  return (
    <div className="az-panel">
      <PanelHeader kind="browse" />
      <nav className="az-panel-body" aria-label="Browse">
        <Verdana as="ul" bold className="az-browse">
          {STORES.map((store, i) => {
            const [first, second] = typeof store === 'string' ? [store] : store;
            return (
              <li key={first}>
                <Verdana as="span" size={10} bold className="az-bullet">
                  •{NBSP}
                  {NBSP}
                </Verdana>
                <RetroLink bright={i === 0}>{first}</RetroLink>
                {second ? (
                  <>
                    <br />
                    {NBSP} {NBSP}
                    <RetroLink>{second}</RetroLink>
                  </>
                ) : null}
              </li>
            );
          })}
        </Verdana>
      </nav>
    </div>
  );
}

function NoteBox({ children }: { children: ReactNode }) {
  return <Verdana className="az-box">{children}</Verdana>;
}

/** Narrow left rail: zShops teaser, search, the store list and house notices. */
export function LeftColumn() {
  return (
    <div className="az-left">
      <ZShopsBox />
      <SearchPanel />
      <BrowsePanel />
      <NoteBox>
        <b>Shopping Services</b>
        <br />• Buy or redeem a <RetroLink>gift certificate</RetroLink>.
        <br />• Get <RetroLink>e-mail recommendations</RetroLink> from our
        editors.
        <br />• Apply for the <RetroLink>Amazon.com NextCard Visa</RetroLink>.
      </NoteBox>
      <NoteBox>
        <b>Special Features</b>
        <br />• <RetroLink>Earn Gift Certificates</RetroLink>
        <br />• <RetroLink>Purchase Circles</RetroLink>
        <br />• <RetroLink>Amazon.com Anywhere</RetroLink>
      </NoteBox>
      <NoteBox>
        <b>Associates</b>
        <br />
        Sell books, music, video, and more from your Web site.{' '}
        <RetroLink>Start earning today</RetroLink>!
      </NoteBox>
      <NoteBox>
        A new way to find stuff at Amazon.com?{' '}
        <RetroLink>Take a look</RetroLink>. Tell us what you think.
      </NoteBox>
      <NoteBox>
        <b>More to Explore</b>
        <br />• <RetroLink>Amazon.co.uk</RetroLink>
        <br />• <RetroLink>Amazon.de</RetroLink>
        <br />• <RetroLink>IMDb</RetroLink>
        <br />• <RetroLink>Pets.com</RetroLink>
        <br />• <RetroLink>eZiba.com</RetroLink>
      </NoteBox>
      <div className="az-cards">
        <VisaStrip />
        <RetroLink>
          <NextCardBanner />
        </RetroLink>
      </div>
    </div>
  );
}
