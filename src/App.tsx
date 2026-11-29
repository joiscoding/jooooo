import { useState } from 'react';
import type { FormEvent } from 'react';

export default function App() {
  const [activeDepartment, setActiveDepartment] = useState('Welcome');
  const [query, setQuery] = useState('');
  const [searchMessage, setSearchMessage] = useState('');

  const departments = [
    'Welcome',
    'Books',
    'Music',
    'DVD & Video',
    'Electronics',
    'Software',
    'Toys & Video Games',
    'Health & Beauty',
    'Home Living',
  ];

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearchMessage(
      query.trim()
        ? `Searching all products for “${query.trim()}”`
        : 'Please enter a search term.',
    );
  }

  return (
    <div className="retro-page">
      <header className="masthead">
        <div className="masthead-top">
          <a className="amazon-logo" href="#top" aria-label="Amazon home">
            <span>amazon</span><b>.com</b>
            <i aria-hidden="true" />
          </a>
          <div className="account-tools">
            <span className="cart-icon" aria-hidden="true">🛒</span>
            <a href="#help">HELP</a>
            <button type="button">YOUR ACCOUNT</button>
          </div>
        </div>

        <nav className="department-tabs" aria-label="Departments">
          <div className="tabs-upper" aria-hidden="true">
            {['Auctions', 'Art & Collectibles', 'zShops', 'Kitchen', 'Lawn & Patio', 'Tools & Hardware'].map((tab) => (
              <span key={tab}>{tab}</span>
            ))}
          </div>
          <div className="tabs-lower">
            {departments.map((department) => (
              <button
                className={activeDepartment === department ? 'active' : ''}
                key={department}
                onClick={() => setActiveDepartment(department)}
                type="button"
              >
                {department}
              </button>
            ))}
          </div>
        </nav>

        <nav className="utility-nav" aria-label="Quick links">
          {['How to Order', 'Gift Ideas', 'Top Sellers', 'Friends & Favorites', 'Free E-Cards'].map((item) => (
            <a href={`#${item.toLowerCase().replaceAll(' ', '-')}`} key={item}>{item}</a>
          ))}
        </nav>
        <p className="welcome-strip">
          <strong>Hello.</strong> Already a customer? <a href="#signin">Sign in</a> to get recommendations.
        </p>
      </header>

      <main className="storefront" id="top">
        <aside className="left-rail">
          <div className="zshop-callout">
            <span className="zshop-mark">zS!</span>
            <p><b>Hot in <a href="#zshops">zShops</a>:</b><br /><a href="#earrings">diamond earrings</a>,<br /><a href="#baskets">gift baskets</a></p>
          </div>

          <section className="rail-box search-box">
            <h2>Search</h2>
            <form onSubmit={handleSearch}>
              <label className="sr-only" htmlFor="search-category">Search category</label>
              <select id="search-category" defaultValue="all">
                <option value="all">All Products</option>
                <option value="books">Books</option>
                <option value="music">Music</option>
                <option value="video">DVD & Video</option>
              </select>
              <div className="search-row">
                <label className="sr-only" htmlFor="search-query">Search products</label>
                <input
                  id="search-query"
                  onChange={(event) => setQuery(event.target.value)}
                  value={query}
                />
                <button type="submit">GO</button>
              </div>
              <p aria-live="polite" className="search-message">{searchMessage}</p>
            </form>
          </section>

          <section className="rail-box browse-box">
            <h2>Browse</h2>
            <ul>
              {['Books', 'Music', 'DVD & Video', 'Electronics', 'Software', 'Toys', 'Video Games', 'Tools & Hardware', 'Lawn & Patio', 'Kitchen'].map((item) => (
                <li key={item}><a href={`#browse-${item.toLowerCase().replaceAll(' ', '-')}`}>{item}</a></li>
              ))}
            </ul>
          </section>
        </aside>

        <section className="main-column">
          <p className="auction-line"><a href="#auctions"><b>Auctions:</b> PCs, fine wines, sports gear bargains, handcrafted treasures</a></p>
          <p className="season-line"><span aria-hidden="true">☀️</span> Celebrate sunny days with some great <a href="#summer-reading">summer reading</a>.</p>

          <section className="hero-promo">
            <div className="wizard-burst" aria-label="Experience the magic of Harry Potter">
              <div className="burst-rays" />
              <span className="magic-copy">Experience<br />the Magic<br />of</span>
              <div className="wizard-face" aria-hidden="true">
                <span className="hair">♠</span>
                <span className="glasses">◉‿◉</span>
                <span className="scarf" />
              </div>
              <div className="book-title">Harry Potter</div>
              <span className="wand" aria-hidden="true">✦</span>
            </div>
            <h1>Harry Potter and the Goblet of Fire</h1>
            <p>Order your copy of the <a href="#latest">latest installment</a> in the Harry Potter series now. Catch all the excitement in our <a href="#potter-store">Harry Potter Store</a>.</p>
          </section>

          <section className="content-block">
            <h2>More Ways to Celebrate:</h2>
            <ul>
              <li><a href="#magical-reads">Magical reads for Harry Potter fans</a></li>
              <li><a href="#toys-wizards">Toys for wizards</a></li>
            </ul>
          </section>

          <section className="content-block new-books">
            <h2><a href="#new-books">New Releases in Books</a></h2>
            <h3>From Dawn to Decadence - 500 Years of Western Cultural Life, 1500 to Present</h3>
            <div className="book-summary">
              <div className="book-cover" aria-hidden="true">
                <span>FROM DAWN<br />TO<br />DECADENCE</span>
              </div>
              <p>In the last half-millennium, as the noted cultural critic and historian <a href="#jacques">Jacques Barzun</a> tells it, the West has witnessed an extraordinary parade of ideas and achievements.</p>
            </div>
          </section>
        </section>

        <aside className="right-rail">
          <section className="whats-new">
            <div className="whats-new-title">
              <span aria-hidden="true">📖</span>
              <p>What's new at<br /><b>amazon.com</b></p>
            </div>
            <p className="customer-prompt"><strong>Already a customer?</strong><br /><a href="#signin">Sign in</a> to see what's<br /><b>New for You.</b></p>
            <h2>New Releases</h2>
            <ul className="release-list">
              {[
                ['◉', 'Business & Investing'],
                ['♫', 'Alternative, Indie & Punk'],
                ['▣', 'VHS Action & Adventure'],
                ['♟', 'Action Figures'],
                ['⌂', 'Home Audio'],
              ].map(([icon, item]) => (
                <li key={item}><span>{icon}</span><a href={`#${item.toLowerCase().replaceAll(' ', '-')}`}>{item}</a></li>
              ))}
            </ul>
            <a className="more-link" href="#more-releases">› &nbsp;More New Releases</a>
          </section>

          <section className="movers">
            <h2>Movers &amp; Shakers</h2>
            <ol>
              <li><b>⬆ 582%</b><a href="#safe-young-drivers">Safe Young Drivers<br /><span>by Phil Berardelli</span></a></li>
              <li><b>⬆ 783%</b><a href="#graceland">Graceland<br /><span>~ Paul Simon</span></a></li>
              <li><b>⬆ 1,730%</b><a href="#blade-runner">Blade Runner - The Director's Cut</a></li>
            </ol>
          </section>
        </aside>
      </main>
      <footer>
        <a href="#about">About Amazon.com</a> | <a href="#careers">Careers</a> | <a href="#contact">Contact Us</a>
        <p>© 1996–2000, Amazon.com, Inc. or its affiliates</p>
      </footer>
    </div>
  );
}
