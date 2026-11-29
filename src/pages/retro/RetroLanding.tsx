import { Fragment, useEffect, useState } from 'react';
import type { FormEvent, MouseEvent, ReactNode } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  BookCover,
  CartIcon,
  CategoryIcon,
  HarryPotterPromo,
  NotebookIcon,
  SunIcon,
  TriangleIcon,
  UpArrowIcon,
  Wordmark,
} from './RetroArt';
import {
  BROWSE_LINKS,
  MOVERS,
  NEW_RELEASES,
  SEARCH_CATEGORIES,
  STORES,
  SUBNAV_ITEMS,
  WELCOME_STORE,
  storePath,
} from './stores';
import type { Store, TabRow } from './stores';
import './retro.css';

const PAGE_TITLE = "Amazon.com—Earth's Biggest Selection";

function preventNavigation(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
}

/** A link whose destination is not part of the recreation. */
function InertLink({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <a href="#" className={className} onClick={preventNavigation}>
      {children}
    </a>
  );
}

function Lines({ lines }: { lines: string[] }) {
  return (
    <span>
      {lines.map((line, i) => (
        <Fragment key={line}>
          {i > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </span>
  );
}

function TabRowList({ row, activeId }: { row: TabRow; activeId: string }) {
  return (
    <ul className={`retro-tab-row retro-tab-row--${row}`}>
      {STORES.filter((store) => store.row === row).map((store) => {
        const isActive = store.id === activeId;
        return (
          <li key={store.id} style={{ width: store.tabWidth }}>
            <Link
              to={storePath(store.id)}
              className={isActive ? 'retro-tab retro-tab--active' : 'retro-tab'}
              aria-current={isActive ? 'page' : undefined}
            >
              <Lines lines={store.tabLines} />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function Masthead({ activeId }: { activeId: string }) {
  return (
    <header className="retro-header">
      <div className="retro-masthead">
        <Link to={storePath(WELCOME_STORE.id)} className="retro-logo" aria-label="amazon.com home">
          <Wordmark />
        </Link>
        <nav className="retro-tabs" aria-label="Stores">
          <TabRowList row="upper" activeId={activeId} />
          <TabRowList row="lower" activeId={activeId} />
        </nav>
        <div className="retro-account">
          <div className="retro-account-top">
            <InertLink className="retro-cart">
              <CartIcon />
              <span className="retro-visually-hidden">Shopping cart</span>
            </InertLink>
            <span className="retro-account-rule" aria-hidden="true" />
            <InertLink className="retro-help">HELP</InertLink>
          </div>
          <InertLink className="retro-your-account">YOUR ACCOUNT</InertLink>
        </div>
      </div>
      <nav className="retro-subnav" aria-label="Store sections">
        <ul>
          {SUBNAV_ITEMS.map((lines) => (
            <li key={lines.join(' ')}>
              <InertLink>
                <Lines lines={lines} />
              </InertLink>
            </li>
          ))}
        </ul>
      </nav>
      <p className="retro-hello">
        <b>Hello.</b> Already a customer? <InertLink>Sign in</InertLink> to get recommendations.
      </p>
    </header>
  );
}

interface SearchProps {
  query: string | null;
  category: string | null;
  onSearch: (term: string, category: string) => void;
}

function SearchBox({ query, category: initialCategory, onSearch }: SearchProps) {
  const [term, setTerm] = useState(query ?? '');
  const [category, setCategory] = useState(initialCategory ?? SEARCH_CATEGORIES[0]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = term.trim();
    if (trimmed) onSearch(trimmed, category);
  }

  return (
    <section className="retro-box retro-search">
      <h2 className="retro-box-title">Search</h2>
      <form onSubmit={handleSubmit} role="search">
        <select
          aria-label="Search category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {SEARCH_CATEGORIES.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <div className="retro-search-row">
          <input
            type="text"
            aria-label="Search terms"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
          />
          <button type="submit" className="retro-go">
            GO!
          </button>
        </div>
      </form>
    </section>
  );
}

function LeftColumn(props: SearchProps) {
  return (
    <aside className="retro-left">
      <div className="retro-zshops">
        <span className="retro-zshops-badge" aria-hidden="true">
          <i>z</i>Shops
        </span>
        <p>
          Hot in <Link to={storePath('zshops')}>zShops</Link>: <InertLink>diamond earrings</InertLink>,{' '}
          <InertLink>gift baskets</InertLink>
        </p>
      </div>
      {/* Keyed on the URL query so back/forward and tab clicks reset the form like a page load would. */}
      <SearchBox key={`${props.query}|${props.category}`} {...props} />
      <section className="retro-box retro-browse">
        <h2 className="retro-box-title">Browse</h2>
        <ul>
          {BROWSE_LINKS.map((link) => (
            <li key={link.label}>
              <Link to={storePath(link.storeId)}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}

function RightColumn() {
  return (
    <aside className="retro-right">
      <div className="retro-whatsnew-head">
        <NotebookIcon />
        <div>
          <span className="retro-whatsnew-kicker">What&rsquo;s new at</span>
          <Wordmark className="retro-wordmark--small" />
        </div>
      </div>
      <p className="retro-whatsnew-signin">
        <b>Already a customer?</b>
        <br />
        <InertLink>Sign in</InertLink> to see what&rsquo;s
        <br />
        <InertLink className="retro-strong-link">New for You</InertLink>.
      </p>
      <h2 className="retro-panel-title">New Releases</h2>
      <ul className="retro-icon-list">
        {NEW_RELEASES.map((item) => (
          <li key={item.label}>
            <CategoryIcon kind={item.icon} />
            <InertLink>{item.label}</InertLink>
          </li>
        ))}
      </ul>
      <p className="retro-more">
        <TriangleIcon />
        <InertLink className="retro-strong-link">More New Releases</InertLink>
      </p>
      <h2 className="retro-panel-title">Movers &amp; Shakers</h2>
      <ul className="retro-movers">
        {MOVERS.map((mover) => (
          <li key={mover.title}>
            <span className="retro-gain">
              <UpArrowIcon />
              {mover.gain}
            </span>
            <span className="retro-mover-title">
              <CategoryIcon kind={mover.icon} />
              <InertLink>{mover.title}</InertLink>
            </span>
            <span className="retro-mover-credit">{mover.credit}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function WelcomeContent() {
  return (
    <>
      <p className="retro-crumbs">
        <Link to={storePath('auctions')}>Auctions</Link>: <InertLink>PCs</InertLink>,{' '}
        <InertLink>fine wines</InertLink>, <InertLink>sports gear bargains</InertLink>,{' '}
        <InertLink>handcrafted treasures</InertLink>
      </p>
      <p className="retro-seasonal">
        <SunIcon />
        <span>
          Celebrate sunny days with some great <InertLink>summer reading</InertLink>.
        </span>
      </p>
      <div className="retro-promo">
        <HarryPotterPromo />
      </div>
      <h1 className="retro-headline">Harry Potter and the Goblet of Fire</h1>
      <p className="retro-copy">
        Order your copy of the <InertLink>latest installment</InertLink> in the Harry Potter series now. Catch
        all the excitement in our <InertLink>Harry Potter Store</InertLink>.
      </p>
      <h2 className="retro-subhead">More Ways to Celebrate:</h2>
      <ul className="retro-bullets">
        <li>
          <InertLink>Magical reads for Harry Potter fans</InertLink>
        </li>
        <li>
          <InertLink>Toys for wizards</InertLink>
        </li>
      </ul>
      <p className="retro-kicker">
        <Link to={storePath('books')}>New Releases in Books</Link>
      </p>
      <h2 className="retro-headline">
        From Dawn to Decadence - 500 Years of Western Cultural Life, 1500 to Present
      </h2>
      <div className="retro-feature">
        <BookCover />
        <p className="retro-copy">
          In the last half-millennium, as the noted cultural critic and historian{' '}
          <InertLink>Jacques Barzun</InertLink> observes, great revolutions have swept the Western world.{' '}
          <InertLink>Read more</InertLink>
        </p>
      </div>
    </>
  );
}

function Notice({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <>
      <h1 className="retro-headline">{heading}</h1>
      <p className="retro-copy">{children}</p>
      <p className="retro-copy retro-notice-back">
        <Link to={storePath(WELCOME_STORE.id)}>Return to the Welcome page</Link>
      </p>
    </>
  );
}

function CenterColumn({ store, query, category }: { store: Store; query: string | null; category: string | null }) {
  if (query && category) {
    return (
      <Notice heading={`Search results for “${query}”`}>
        Searching {category} is not part of this recreation, so there is no catalog to search.
      </Notice>
    );
  }
  if (store.id !== WELCOME_STORE.id) {
    return (
      <Notice heading={store.name}>
        The {store.name} store is not part of this recreation. Only the Welcome page is built.
      </Notice>
    );
  }
  return <WelcomeContent />;
}

export function RetroLanding() {
  const { storeId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const store = STORES.find((candidate) => candidate.id === storeId) ?? WELCOME_STORE;
  const query = searchParams.get('q')?.trim() || null;
  const requestedCategory = searchParams.get('in');
  const category = query
    ? (SEARCH_CATEGORIES.find((option) => option === requestedCategory) ?? SEARCH_CATEGORIES[0])
    : null;

  useEffect(() => {
    const previousTitle = document.title;
    document.title = PAGE_TITLE;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  function handleSearch(term: string, category: string) {
    setSearchParams({ q: term, in: category });
  }

  return (
    <div className="retro">
      <Masthead activeId={store.id} />
      <div className="retro-body">
        <LeftColumn query={query} category={category} onSearch={handleSearch} />
        <main className="retro-center">
          <CenterColumn store={store} query={query} category={category} />
        </main>
        <RightColumn />
      </div>
    </div>
  );
}
