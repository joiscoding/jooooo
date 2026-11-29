import { useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  BROWSE_LINKS,
  BOTTOM_TABS,
  DEPARTMENTS,
  MOVERS,
  NEW_RELEASES,
  PAGES,
  PRODUCT_BY_ID,
  PRODUCTS,
  SEARCH_OPTIONS,
  TAB_IDS,
  TOP_TABS,
  displayNameFromEmail,
  formatPrice,
  productsForDepartment,
  searchProducts,
} from "./data";
import type { BrowseLink, DepartmentId, PageId, Product, ProductKind, TabDef } from "./data";
import {
  AmazonLogo,
  BookCover,
  CartGlyph,
  FeatureArt,
  NotepadMark,
  ReleaseIcon,
  SunGlyph,
  WizardHero,
  ZShopsMark,
} from "./icons";

type View =
  | { kind: "home" }
  | { kind: "department"; id: DepartmentId }
  | { kind: "search"; query: string; category: string }
  | { kind: "product"; id: string }
  | { kind: "cart" }
  | { kind: "account" }
  | { kind: "page"; id: PageId };

type CartLine = { id: string; qty: number };

function iconKind(kind: ProductKind): "book" | "music" | "video" | "toy" | "audio" {
  switch (kind) {
    case "book":
    case "music":
    case "video":
    case "toy":
    case "audio":
      return kind;
    case "other":
      return "book";
    default: {
      const neverKind: never = kind;
      return neverKind;
    }
  }
}

function LinkButton({
  children,
  onClick,
  className,
}: {
  children: ReactNode;
  onClick: () => void;
  className?: string;
}) {
  const classes = className ? `linkish ${className}` : "linkish";
  return (
    <button type="button" className={classes} onClick={onClick}>
      {children}
    </button>
  );
}

function TabButton({
  tab,
  active,
  onSelect,
}: {
  tab: TabDef;
  active: boolean;
  onSelect: (id: DepartmentId) => void;
}) {
  return (
    <button
      type="button"
      id={`tab-${tab.id}`}
      className={active ? "tab active" : "tab"}
      style={{ width: tab.width }}
      aria-current={active ? "page" : undefined}
      onClick={() => onSelect(tab.id)}
    >
      {tab.lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </button>
  );
}

export function AmazonHome() {
  const [view, setView] = useState<View>({ kind: "home" });
  const [activeTab, setActiveTab] = useState("welcome");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [customer, setCustomer] = useState<string | null>(null);
  const [signInOpen, setSignInOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signInError, setSignInError] = useState("");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [addedId, setAddedId] = useState<string | null>(null);

  const cartCount = cart.reduce((sum, line) => sum + line.qty, 0);

  function show(next: View) {
    setView(next);
    window.scrollTo(0, 0);
  }

  function openDepartment(id: DepartmentId) {
    setActiveTab(TAB_IDS.has(id) ? id : "");
    if (id === "welcome") {
      show({ kind: "home" });
      return;
    }
    show({ kind: "department", id });
  }

  function openPage(id: PageId) {
    show({ kind: "page", id });
  }

  function openProduct(id: string) {
    show({ kind: "product", id });
  }

  function goHome() {
    setActiveTab("welcome");
    show({ kind: "home" });
  }

  function openBrowse(link: BrowseLink) {
    switch (link.kind) {
      case "department":
        openDepartment(link.id);
        return;
      case "page":
        openPage(link.id);
        return;
      default: {
        const neverLink: never = link;
        return neverLink;
      }
    }
  }

  function onSearch(event: FormEvent) {
    event.preventDefault();
    show({ kind: "search", query: query.trim(), category });
  }

  function addToCart(id: string) {
    setCart((current) => {
      const existing = current.find((line) => line.id === id);
      if (!existing) return [...current, { id, qty: 1 }];
      return current.map((line) => (line.id === id ? { ...line, qty: line.qty + 1 } : line));
    });
    setAddedId(id);
  }

  function changeQty(id: string, qty: number) {
    setCart((current) => {
      if (qty <= 0) return current.filter((line) => line.id !== id);
      return current.map((line) => (line.id === id ? { ...line, qty } : line));
    });
  }

  function submitSignIn(event: FormEvent) {
    event.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setSignInError("Enter the e-mail address on your account.");
      return;
    }
    if (!password.trim()) {
      setSignInError("Enter your password.");
      return;
    }
    setCustomer(displayNameFromEmail(email.trim()));
    setSignInError("");
    setPassword("");
    setSignInOpen(false);
  }

  const hello = customer ? (
    <>
      <b>Hello, {customer}.</b> We have <LinkButton onClick={() => openDepartment("books")}>recommendations</LinkButton> for you.{" "}
      <LinkButton
        onClick={() => {
          setCustomer(null);
          setEmail("");
        }}
      >
        Sign out
      </LinkButton>
      .
    </>
  ) : (
    <>
      <b>Hello.</b> Already a customer?{" "}
      <LinkButton onClick={() => setSignInOpen(true)}>Sign in</LinkButton> to get recommendations.
    </>
  );

  return (
    <div className="page">
      <header className="mast">
        <div className="band-inner mast-row">
          <button type="button" className="logo-btn" onClick={goHome}>
            <AmazonLogo />
          </button>
          <div className="tab-stack">
            <div className="tab-row top">
              {TOP_TABS.map((tab) => (
                <TabButton key={tab.id} tab={tab} active={activeTab === tab.id} onSelect={openDepartment} />
              ))}
            </div>
            <div className="tab-row bottom">
              {BOTTOM_TABS.map((tab) => (
                <TabButton key={tab.id} tab={tab} active={activeTab === tab.id} onSelect={openDepartment} />
              ))}
            </div>
          </div>
          <div className="utility">
            <div className="util-links">
              <button type="button" className="icon-btn" id="cart-button" onClick={() => show({ kind: "cart" })}>
                <CartGlyph />
                {cartCount > 0 ? <span>{cartCount}</span> : null}
              </button>
              <span aria-hidden="true">|</span>
              <button type="button" className="icon-btn" onClick={() => openPage("desk")}>
                HELP
              </button>
            </div>
            <button
              type="button"
              className="account-btn"
              id="account-button"
              onClick={() => {
                if (!customer) setSignInOpen(true);
                show({ kind: "account" });
              }}
            >
              YOUR ACCOUNT
            </button>
          </div>
        </div>
      </header>
      <nav className="subnav" aria-label="Store services">
        <div className="subnav-inner">
          <button type="button" onClick={() => openPage("how-to")}>
            HOW TO
            <br />
            ORDER
          </button>
          <button type="button" onClick={() => openDepartment("gifts")}>
            GIFT
            <br />
            IDEAS
          </button>
          <button type="button" onClick={() => openPage("top-sellers")}>
            TOP
            <br />
            SELLERS
          </button>
          <button type="button" onClick={() => openPage("friends")}>
            FRIENDS &
            <br />
            FAVORITES
          </button>
          <button type="button" onClick={() => openPage("ecards")}>
            FREE
            <br />
            E-CARDS
          </button>
        </div>
      </nav>
      <div className="hello">
        <div className="band-inner">{hello}</div>
      </div>
      <div className="shell stage">
        <aside className="side">
          <div className="zbox">
            <ZShopsMark />
            <p>
              <b>Hot in zShops:</b>
              <br />
              <LinkButton onClick={() => openProduct("earrings")}>diamond earrings</LinkButton>,
              <br />
              <LinkButton onClick={() => openProduct("baskets")}>gift baskets</LinkButton>
            </p>
          </div>
          <form className="box" id="search-form" onSubmit={onSearch}>
            <div className="box-h">SEARCH</div>
            <div className="search-body">
              <select
                aria-label="Search in"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                {SEARCH_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <div className="search-line">
                <input
                  id="search-input"
                  aria-label="Search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
                <button type="submit" className="go" id="search-go">
                  GO!
                </button>
              </div>
            </div>
          </form>
          <div className="box">
            <div className="box-h">BROWSE</div>
            <ul className="browse-list">
              {BROWSE_LINKS.map((link) => (
                <li key={link.label}>
                  <LinkButton onClick={() => openBrowse(link)}>{link.label}</LinkButton>
                </li>
              ))}
            </ul>
          </div>
          <section className="side-block">
            <h2>Shopping Services</h2>
            <ul>
              <li>
                Buy or redeem a <LinkButton onClick={() => openPage("certificates")}>gift certificate</LinkButton>.
              </li>
              <li>
                Get e-mail recommendations from our editors.{" "}
                <LinkButton onClick={() => openPage("alerts")}>Amazon.com Alerts</LinkButton>.
              </li>
              <li>
                Apply for the <LinkButton onClick={() => openPage("visa")}>Amazon.com NextCard Visa</LinkButton>.
              </li>
            </ul>
          </section>
          <section className="side-block">
            <h2>Special Features</h2>
            <ul>
              <li>
                <LinkButton onClick={() => openPage("certificates")}>Earn Gift Certificates</LinkButton>
              </li>
              <li>
                <LinkButton onClick={() => openPage("circles")}>Purchase Circles</LinkButton>
              </li>
              <li>
                <LinkButton onClick={() => openPage("anywhere")}>Amazon.com Anywhere</LinkButton>
              </li>
            </ul>
          </section>
          <section className="side-block">
            <h2>Associates</h2>
            <p>
              Sell books, music, video, and more from your Web site.{" "}
              <LinkButton onClick={() => openPage("associates")}>Start earning today</LinkButton>!
            </p>
          </section>
          <section className="side-block">
            <h2>More to Explore</h2>
            <ul>
              <li>
                <LinkButton onClick={() => openPage("about")}>About this recreation</LinkButton>
              </li>
              <li>
                <LinkButton onClick={() => openDepartment("books")}>Books</LinkButton>
              </li>
              <li>
                <LinkButton onClick={() => openDepartment("music")}>Music</LinkButton>
              </li>
            </ul>
          </section>
        </aside>
        <main className="main-col">
          <MainColumn
            view={view}
            customer={customer}
            cart={cart}
            addedId={addedId}
            onDepartment={openDepartment}
            onProduct={openProduct}
            onPage={openPage}
            onAdd={addToCart}
            onQty={changeQty}
            onSignIn={() => setSignInOpen(true)}
            onSignOut={() => {
              setCustomer(null);
              setEmail("");
            }}
          />
        </main>
        <aside className="rail" aria-label="What's new">
          <div className="rail-head">
            <NotepadMark />
            <p>
              What's new at
              <br />
              amazon.com
            </p>
          </div>
          <p className="rail-sign">
            {customer ? (
              <>
                <span className="prompt">Hello, {customer}.</span>
                <br />
                See what's <b>New for You.</b>
              </>
            ) : (
              <>
                <span className="prompt">Already a customer?</span>
                <br />
                <LinkButton onClick={() => setSignInOpen(true)}>Sign in</LinkButton> to see what's
                <br />
                <b>New for You.</b>
              </>
            )}
          </p>
          <h2>New Releases</h2>
          {NEW_RELEASES.map((item) => (
            <div className="release" key={item.label}>
              <ReleaseIcon kind={iconKind(item.kind === "all" ? "other" : item.kind)} />
              <LinkButton onClick={() => openDepartment(item.department)}>{item.label}</LinkButton>
            </div>
          ))}
          <p className="more-rel">
            <span className="tri" aria-hidden="true" />
            <LinkButton className="strong" onClick={() => openDepartment("books")}>
              More New Releases
            </LinkButton>
          </p>
          <h2>Movers & Shakers</h2>
          {MOVERS.map((mover) => {
            const product = PRODUCT_BY_ID[mover.productId];
            if (!product) return null;
            return (
              <div className="mover" key={mover.productId}>
                <span className="arrow-up" aria-hidden="true" />
                <p>
                  <span className="pct">{mover.percent}</span>
                  <br />
                  <LinkButton onClick={() => openProduct(product.id)}>{product.title}</LinkButton>
                  <br />
                  <span className="byline">
                    {product.kind === "music" || product.kind === "video" ? "~ " : "by "}
                    {product.by}
                  </span>
                </p>
              </div>
            );
          })}
          <p className="see-all">
            See all the <LinkButton onClick={() => openPage("top-sellers")}>Movers & Shakers</LinkButton>
          </p>
          <p className="see-all">
            <LinkButton onClick={() => show({ kind: "cart" })}>
              View your Shopping Cart{cartCount > 0 ? ` (${cartCount})` : ""}.
            </LinkButton>
          </p>
        </aside>
      </div>
      <footer className="footer">
        <div className="shell">
          <p>
            Check out our new navigation and{" "}
            <LinkButton onClick={() => openPage("feedback")}>tell us what you think</LinkButton>.
          </p>
          <p>
            <LinkButton onClick={() => openPage("how-to")}>1-Click Settings</LinkButton>
            {" | "}
            <LinkButton onClick={() => show({ kind: "cart" })}>Shopping Cart</LinkButton>
            {" | "}
            <LinkButton onClick={() => show({ kind: "account" })}>Your Account</LinkButton>
            {" | "}
            <LinkButton onClick={() => openPage("desk")}>Help</LinkButton>
            {" | "}
            <LinkButton onClick={() => openPage("guide")}>Site Guide</LinkButton>
            {" | "}
            <LinkButton onClick={() => openPage("privacy")}>Our Privacy Policy</LinkButton>
          </p>
          <p>
            <LinkButton onClick={() => openPage("associates")}>Join Associates</LinkButton>
            {" | "}
            <LinkButton onClick={() => openPage("about")}>About Amazon.com</LinkButton>
            {" | "}
            <LinkButton onClick={() => openPage("jobs")}>Join Our Staff</LinkButton>
            {" | "}
            <LinkButton onClick={() => openPage("sell")}>Sell Items</LinkButton>
          </p>
          <p className="legal">
            <LinkButton onClick={() => openPage("legal")}>Legal Notices</LinkButton>
            <br />© 1996-2000, Amazon.com, Inc.
          </p>
          <p className="recreation">
            Visual recreation of the July 2000 homepage for interface study. Not the real Amazon store.
          </p>
        </div>
      </footer>
      {signInOpen ? (
        <div className="modal-back" role="presentation" onClick={() => setSignInOpen(false)}>
          <form
            className="modal"
            role="dialog"
            aria-labelledby="sign-in-title"
            onClick={(event) => event.stopPropagation()}
            onSubmit={submitSignIn}
          >
            <h2 id="sign-in-title">Sign in</h2>
            <p>Already a customer? Sign in to get recommendations. This recreation keeps the name in the page only.</p>
            {signInError ? <p className="form-error">{signInError}</p> : null}
            <label className="field">
              <span>E-mail address</span>
              <input
                id="sign-in-email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
            <label className="field">
              <span>Password</span>
              <input
                id="sign-in-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>
            <div className="modal-actions">
              <button type="submit" className="primary">
                Sign in
              </button>
              <button type="button" className="text-btn" onClick={() => setSignInOpen(false)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
}

function MainColumn({
  view,
  customer,
  cart,
  addedId,
  onDepartment,
  onProduct,
  onPage,
  onAdd,
  onQty,
  onSignIn,
  onSignOut,
}: {
  view: View;
  customer: string | null;
  cart: CartLine[];
  addedId: string | null;
  onDepartment: (id: DepartmentId) => void;
  onProduct: (id: string) => void;
  onPage: (id: PageId) => void;
  onAdd: (id: string) => void;
  onQty: (id: string, qty: number) => void;
  onSignIn: () => void;
  onSignOut: () => void;
}) {
  switch (view.kind) {
    case "home":
      return <HomeMain onDepartment={onDepartment} onProduct={onProduct} />;
    case "department":
      return (
        <DepartmentMain
          id={view.id}
          addedId={addedId}
          onProduct={onProduct}
          onAdd={onAdd}
        />
      );
    case "search":
      return (
        <SearchMain
          query={view.query}
          category={view.category}
          addedId={addedId}
          onProduct={onProduct}
          onAdd={onAdd}
        />
      );
    case "product":
      return <ProductMain id={view.id} addedId={addedId} onDepartment={onDepartment} onAdd={onAdd} />;
    case "cart":
      return <CartMain cart={cart} onProduct={onProduct} onQty={onQty} onPage={onPage} />;
    case "account":
      return (
        <AccountMain
          customer={customer}
          onSignIn={onSignIn}
          onSignOut={onSignOut}
          onProduct={onProduct}
          onPage={onPage}
        />
      );
    case "page":
      return <InfoPage id={view.id} onProduct={onProduct} onDepartment={onDepartment} />;
    default: {
      const neverView: never = view;
      return neverView;
    }
  }
}

function HomeMain({
  onDepartment,
  onProduct,
}: {
  onDepartment: (id: DepartmentId) => void;
  onProduct: (id: string) => void;
}) {
  return (
    <>
      <p className="auctions-line">
        <LinkButton onClick={() => onDepartment("auctions")}>Auctions</LinkButton>
        {": "}
        <LinkButton onClick={() => onProduct("pc")}>PCs</LinkButton>
        {", "}
        <LinkButton onClick={() => onProduct("wine")}>fine wines</LinkButton>
        {", "}
        <LinkButton onClick={() => onProduct("gear")}>sports gear bargains</LinkButton>
        {", "}
        <LinkButton onClick={() => onProduct("craft")}>handcrafted treasures</LinkButton>
      </p>
      <p className="summer">
        <SunGlyph />
        <span>
          Celebrate sunny days with some great{" "}
          <LinkButton onClick={() => onDepartment("summer")}>summer reading</LinkButton>.
        </span>
      </p>
      <div className="hero">
        <WizardHero />
        <div className="hero-kicker">
          Experience
          <br />
          the Magic
          <br />
          of
        </div>
        <button type="button" className="hero-word" onClick={() => onDepartment("potter")}>
          Harry Potter
        </button>
      </div>
      <h1 className="headline">
        <LinkButton onClick={() => onProduct("goblet")}>Harry Potter and the Goblet of Fire</LinkButton>
      </h1>
      <p>
        Order your copy of the <LinkButton onClick={() => onProduct("goblet")}>latest installment</LinkButton> in the
        Harry Potter series now. Catch all the excitement in our{" "}
        <LinkButton onClick={() => onDepartment("potter")}>Harry Potter Store</LinkButton>.
      </p>
      <h2 className="subhead">More Ways to Celebrate:</h2>
      <ul className="celebrate">
        <li>
          <LinkButton onClick={() => onDepartment("potter")}>Magical reads for Harry Potter fans</LinkButton>
        </li>
        <li>
          <LinkButton onClick={() => onDepartment("toys")}>Toys for wizards</LinkButton>
        </li>
      </ul>
      <h2 className="section-link">
        <LinkButton className="strong" onClick={() => onDepartment("books")}>
          New Releases in Books
        </LinkButton>
      </h2>
      <h2 className="book-title">
        <LinkButton onClick={() => onProduct("dawn")}>
          From Dawn to Decadence - 500 Years of Western Cultural Life, 1500 to Present
        </LinkButton>
      </h2>
      <div className="blurb">
        <BookCover />
        <p>
          In the last half-millennium, as the noted cultural critic and historian Jacques Barzun follows the West from
          its exuberant dawn toward a more complicated present. Revolutions remade commerce, faith, and the arts, and
          left a culture still arguing with itself. <LinkButton onClick={() => onProduct("dawn")}>Read more</LinkButton>
        </p>
      </div>
      <article className="feature">
        <FeatureArt tone="blue" />
        <div>
          <h3>Handsprings Eternal</h3>
          <p>
            Get organized with the cool new <LinkButton onClick={() => onProduct("visor")}>Handspring Visor</LinkButton>{" "}
            — in blue, green, orange, ice, or graphite. It runs the Palm OS and syncs with a Mac or PC. More gadgets in{" "}
            <LinkButton onClick={() => onDepartment("electronics")}>Electronics</LinkButton>.
          </p>
        </div>
      </article>
      <article className="feature">
        <FeatureArt tone="red" />
        <div>
          <h3>A knockout on the counter</h3>
          <p>
            The <LinkButton onClick={() => onProduct("foreman")}>George Foreman grill</LinkButton> has the sloped
            nonstick surface weeknights keep asking for. Drop by{" "}
            <LinkButton onClick={() => onDepartment("kitchen")}>Kitchen</LinkButton>.
          </p>
        </div>
      </article>
      <article className="feature">
        <FeatureArt tone="green" />
        <div>
          <h3>Back into the dark</h3>
          <p>
            <LinkButton onClick={() => onProduct("deuce")}>Diablo II</LinkButton> and{" "}
            <LinkButton onClick={() => onProduct("deus")}>Deus Ex</LinkButton> are waiting in{" "}
            <LinkButton onClick={() => onDepartment("software")}>Software</LinkButton>.
          </p>
        </div>
      </article>
    </>
  );
}

function ProductRows({
  products,
  addedId,
  onProduct,
  onAdd,
}: {
  products: readonly Product[];
  addedId: string | null;
  onProduct: (id: string) => void;
  onAdd: (id: string) => void;
}) {
  if (products.length === 0) {
    return <p>Nothing in this aisle yet. Try another store from the tabs.</p>;
  }
  return (
    <ul className="product-list">
      {products.map((product) => (
        <li className="product-row" key={product.id}>
          <div>
            <h3>
              <LinkButton onClick={() => onProduct(product.id)}>{product.title}</LinkButton>
            </h3>
            <div className="byline">
              {product.kind === "music" || product.kind === "video" ? "~ " : "by "}
              {product.by}
            </div>
          </div>
          <div>
            <div className="price">{formatPrice(product.price)}</div>
            <button
              type="button"
              className={addedId === product.id ? "cart-btn added" : "cart-btn"}
              onClick={() => onAdd(product.id)}
            >
              {addedId === product.id ? "Added" : "Add to cart"}
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

function DepartmentMain({
  id,
  addedId,
  onProduct,
  onAdd,
}: {
  id: DepartmentId;
  addedId: string | null;
  onProduct: (id: string) => void;
  onAdd: (id: string) => void;
}) {
  const department = DEPARTMENTS[id];
  const products = productsForDepartment(id);
  return (
    <>
      <h1 className="page-title">{department.title}</h1>
      <p>{department.lede}</p>
      <ProductRows products={products} addedId={addedId} onProduct={onProduct} onAdd={onAdd} />
    </>
  );
}

function SearchMain({
  query,
  category,
  addedId,
  onProduct,
  onAdd,
}: {
  query: string;
  category: string;
  addedId: string | null;
  onProduct: (id: string) => void;
  onAdd: (id: string) => void;
}) {
  const results = useMemo(() => searchProducts(query, category), [query, category]);
  const label = SEARCH_OPTIONS.find((option) => option.value === category)?.label ?? "All Products";
  return (
    <>
      <h1 className="page-title">Search results</h1>
      <p>
        {results.length} match{results.length === 1 ? "" : "es"} in {label}
        {query ? (
          <>
            {" "}
            for <b>{query}</b>
          </>
        ) : null}
        .
      </p>
      <ProductRows products={results} addedId={addedId} onProduct={onProduct} onAdd={onAdd} />
    </>
  );
}

function ProductMain({
  id,
  addedId,
  onDepartment,
  onAdd,
}: {
  id: string;
  addedId: string | null;
  onDepartment: (id: DepartmentId) => void;
  onAdd: (id: string) => void;
}) {
  const product = PRODUCT_BY_ID[id];
  if (!product) {
    return <p>That item is no longer listed.</p>;
  }
  const department = DEPARTMENTS[product.department];
  return (
    <>
      <p>
        <LinkButton onClick={() => onDepartment(product.department)}>{department.title}</LinkButton>
      </p>
      <h1 className="headline">{product.title}</h1>
      <p className="byline">
        {product.kind === "music" || product.kind === "video" ? "~ " : "by "}
        {product.by}
      </p>
      <p className="price">{formatPrice(product.price)}</p>
      <p>{product.blurb}</p>
      <button
        type="button"
        className={addedId === product.id ? "primary added" : "primary"}
        id="add-to-cart"
        onClick={() => onAdd(product.id)}
      >
        {addedId === product.id ? "Added to cart" : "Add to Shopping Cart"}
      </button>
    </>
  );
}

function CartMain({
  cart,
  onProduct,
  onQty,
  onPage,
}: {
  cart: CartLine[];
  onProduct: (id: string) => void;
  onQty: (id: string, qty: number) => void;
  onPage: (id: PageId) => void;
}) {
  const lines = cart.flatMap((line) => {
    const product = PRODUCT_BY_ID[line.id];
    return product ? [{ line, product }] : [];
  });
  const total = lines.reduce((sum, item) => sum + item.product.price * item.line.qty, 0);
  return (
    <>
      <h1 className="page-title">Shopping Cart</h1>
      {lines.length === 0 ? (
        <p>Your shopping cart is empty. The stores are the tabs across the top.</p>
      ) : (
        <table className="cart-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {lines.map(({ line, product }) => (
              <tr key={line.id}>
                <td>
                  <LinkButton onClick={() => onProduct(product.id)}>{product.title}</LinkButton>
                </td>
                <td>
                  <button type="button" className="text-btn" onClick={() => onQty(line.id, line.qty - 1)} aria-label={`Remove one ${product.title}`}>
                    −
                  </button>{" "}
                  {line.qty}{" "}
                  <button type="button" className="text-btn" onClick={() => onQty(line.id, line.qty + 1)} aria-label={`Add one ${product.title}`}>
                    +
                  </button>
                </td>
                <td className="num">{formatPrice(product.price * line.qty)}</td>
              </tr>
            ))}
            <tr className="total-row">
              <td colSpan={2}>Subtotal</td>
              <td className="num">{formatPrice(total)}</td>
            </tr>
          </tbody>
        </table>
      )}
      <p>
        Ready to check out? <LinkButton onClick={() => onPage("how-to")}>How to order</LinkButton>. This recreation does
        not take payment.
      </p>
    </>
  );
}

function AccountMain({
  customer,
  onSignIn,
  onSignOut,
  onProduct,
  onPage,
}: {
  customer: string | null;
  onSignIn: () => void;
  onSignOut: () => void;
  onProduct: (id: string) => void;
  onPage: (id: PageId) => void;
}) {
  const picks = PRODUCTS.filter((product) => product.tags.includes("summer")).slice(0, 3);
  return (
    <>
      <h1 className="page-title">Your Account</h1>
      {customer ? (
        <>
          <p>
            Hello, {customer}. Recommendations are based on the summer shelf, since that is what the homepage is
            shouting about.
          </p>
          <ul className="celebrate">
            {picks.map((product) => (
              <li key={product.id}>
                <LinkButton onClick={() => onProduct(product.id)}>{product.title}</LinkButton>
              </li>
            ))}
          </ul>
          <p>
            <LinkButton onClick={() => onPage("orders")}>Where's my stuff?</LinkButton>
            {" · "}
            <LinkButton onClick={onSignOut}>Sign out</LinkButton>
          </p>
        </>
      ) : (
        <>
          <p>Sign in to see recommendations and the orders this page is only pretending to track.</p>
          <button type="button" className="primary" onClick={onSignIn}>
            Sign in
          </button>
        </>
      )}
    </>
  );
}

function InfoPage({
  id,
  onProduct,
  onDepartment,
}: {
  id: PageId;
  onProduct: (id: string) => void;
  onDepartment: (id: DepartmentId) => void;
}) {
  const page = PAGES[id];
  return (
    <>
      <h1 className="page-title">{page.title}</h1>
      {page.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {id === "top-sellers" ? (
        <ul className="celebrate">
          {MOVERS.map((mover) => {
            const product = PRODUCT_BY_ID[mover.productId];
            if (!product) return null;
            return (
              <li key={mover.productId}>
                <span className="pct">{mover.percent}</span>{" "}
                <LinkButton onClick={() => onProduct(product.id)}>{product.title}</LinkButton>
              </li>
            );
          })}
        </ul>
      ) : null}
      {id === "ecards" ? (
        <p>
          Or skip the card and open <LinkButton onClick={() => onDepartment("gifts")}>Gift Ideas</LinkButton>.
        </p>
      ) : null}
    </>
  );
}
