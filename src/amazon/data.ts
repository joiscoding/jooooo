export type DepartmentId =
  | "welcome"
  | "books"
  | "music"
  | "dvd"
  | "electronics"
  | "software"
  | "toys"
  | "health"
  | "home"
  | "auctions"
  | "art"
  | "zshops"
  | "kitchen"
  | "lawn"
  | "tools"
  | "summer"
  | "potter"
  | "gifts"
  | "games";

export type TabDef = {
  id: DepartmentId;
  lines: readonly string[];
  width: number;
};

export const TOP_TABS: readonly TabDef[] = [
  { id: "auctions", lines: ["AUCTIONS"], width: 78 },
  { id: "art", lines: ["ART &", "COLLECTIBLES"], width: 96 },
  { id: "zshops", lines: ["zSHOPS"], width: 70 },
  { id: "kitchen", lines: ["KITCHEN"], width: 72 },
  { id: "lawn", lines: ["LAWN &", "PATIO"], width: 70 },
  { id: "tools", lines: ["TOOLS &", "HARDWARE"], width: 84 },
];

export const BOTTOM_TABS: readonly TabDef[] = [
  { id: "welcome", lines: ["WELCOME"], width: 78 },
  { id: "books", lines: ["BOOKS"], width: 62 },
  { id: "music", lines: ["MUSIC"], width: 62 },
  { id: "dvd", lines: ["DVD &", "VIDEO"], width: 68 },
  { id: "electronics", lines: ["ELECTRONICS"], width: 102 },
  { id: "software", lines: ["SOFTWARE"], width: 84 },
  { id: "toys", lines: ["TOYS &", "VIDEO GAMES"], width: 108 },
  { id: "health", lines: ["HEALTH &", "BEAUTY"], width: 80 },
  { id: "home", lines: ["HOME", "LIVING"], width: 70 },
];

export const TAB_IDS = new Set<DepartmentId>([
  ...TOP_TABS.map((tab) => tab.id),
  ...BOTTOM_TABS.map((tab) => tab.id),
]);

export type ProductKind = "book" | "music" | "video" | "toy" | "audio" | "other";

export type Product = {
  id: string;
  title: string;
  by: string;
  department: DepartmentId;
  price: number;
  blurb: string;
  tags: readonly string[];
  kind: ProductKind;
};

export const PRODUCTS: readonly Product[] = [
  {
    id: "goblet",
    title: "Harry Potter and the Goblet of Fire",
    by: "J.K. Rowling",
    department: "books",
    price: 25.95,
    blurb:
      "The fourth year at school brings a tournament, a dragon, and a mystery that reaches well past the grounds. Order the latest installment and catch the rest of the excitement in the Harry Potter Store.",
    tags: ["potter", "summer", "books"],
    kind: "book",
  },
  {
    id: "sorcerer",
    title: "Harry Potter and the Sorcerer's Stone",
    by: "J.K. Rowling",
    department: "books",
    price: 12.97,
    blurb:
      "The story that started the rush: an ordinary cupboard, an extraordinary letter, and a school that still feels like the best address in fiction.",
    tags: ["potter", "summer", "books"],
    kind: "book",
  },
  {
    id: "chamber",
    title: "Harry Potter and the Chamber of Secrets",
    by: "J.K. Rowling",
    department: "books",
    price: 12.97,
    blurb:
      "A whisper in the walls, a diary that writes back, and a second year that refuses to stay quiet.",
    tags: ["potter", "books"],
    kind: "book",
  },
  {
    id: "azkaban",
    title: "Harry Potter and the Prisoner of Azkaban",
    by: "J.K. Rowling",
    department: "books",
    price: 13.5,
    blurb:
      "A prisoner is loose, a new teacher knows too much, and the third book is the one fans press into other people's hands.",
    tags: ["potter", "summer", "books"],
    kind: "book",
  },
  {
    id: "dawn",
    title: "From Dawn to Decadence - 500 Years of Western Cultural Life, 1500 to Present",
    by: "Jacques Barzun",
    department: "books",
    price: 22.4,
    blurb:
      "In the last half-millennium, as the noted cultural critic and historian Jacques Barzun follows the West from its exuberant dawn toward a more complicated present. Revolutions remade commerce, faith, and the arts, and left a culture still arguing with itself.",
    tags: ["summer", "books", "new"],
    kind: "book",
  },
  {
    id: "drivers",
    title: "Safe Young Drivers",
    by: "Phil Berardelli",
    department: "books",
    price: 14.95,
    blurb:
      "A plain-spoken handbook for the household that just handed over the car keys. Climbed fast on the Movers & Shakers list.",
    tags: ["books", "mover"],
    kind: "book",
  },
  {
    id: "bike",
    title: "It's Not About the Bike",
    by: "Lance Armstrong",
    department: "books",
    price: 16.8,
    blurb:
      "A champion's account of illness, recovery, and the long race back. One of the new releases readers are passing around this summer.",
    tags: ["summer", "books", "new"],
    kind: "book",
  },
  {
    id: "graceland",
    title: "Graceland",
    by: "Paul Simon",
    department: "music",
    price: 13.99,
    blurb:
      "Rhythms gathered far from home, and songs that still turn up on every shared stereo. A sharp climber on this week's list.",
    tags: ["music", "mover"],
    kind: "music",
  },
  {
    id: "riding",
    title: "Riding with the King",
    by: "Eric Clapton & B.B. King",
    department: "music",
    price: 17.99,
    blurb:
      "Two guitar voices, one record, and a run of blues that belongs on a summer porch.",
    tags: ["music", "new"],
    kind: "music",
  },
  {
    id: "jaws",
    title: "Jaws - Original Soundtrack",
    by: "John Williams",
    department: "music",
    price: 12.99,
    blurb: "Two notes and the beach is never the same. The score, back where people can find it.",
    tags: ["music"],
    kind: "music",
  },
  {
    id: "blade",
    title: "Blade Runner - The Director's Cut",
    by: "Ridley Scott",
    department: "dvd",
    price: 19.99,
    blurb:
      "Rain, neon, and a question the theatrical cut tried to settle. The director's cut is the one climbing the chart.",
    tags: ["dvd", "mover"],
    kind: "video",
  },
  {
    id: "lucas",
    title: "George Lucas in Love",
    by: "Joe Nussbaum",
    department: "dvd",
    price: 14.95,
    blurb: "A short, affectionate spoof of how a campus romance might have invented a galaxy.",
    tags: ["dvd", "new"],
    kind: "video",
  },
  {
    id: "beauty",
    title: "American Beauty",
    by: "Sam Mendes",
    department: "dvd",
    price: 19.96,
    blurb: "The suburban story everyone argued about last awards season, now on DVD.",
    tags: ["dvd"],
    kind: "video",
  },
  {
    id: "iron",
    title: "The Iron Giant",
    by: "Brad Bird",
    department: "dvd",
    price: 18.5,
    blurb: "A boy, a robot, and a small town. On VHS and heading for more living rooms.",
    tags: ["dvd"],
    kind: "video",
  },
  {
    id: "owl",
    title: "Snowy Owl Plush",
    by: "Harry Potter Store",
    department: "toys",
    price: 18.0,
    blurb: "A soft owl for the reader who wants a familiar on the bookshelf. Part of the wizard toy shelf.",
    tags: ["toys", "wizard", "potter"],
    kind: "toy",
  },
  {
    id: "figures",
    title: "Wizard Action Figures",
    by: "Harry Potter Store",
    department: "toys",
    price: 12.5,
    blurb: "A small set of robed figures for the desk, the windowsill, or a very serious game of quidditch.",
    tags: ["toys", "wizard", "potter"],
    kind: "toy",
  },
  {
    id: "goggles",
    title: "Night Vision Goggles",
    by: "Wild Planet",
    department: "toys",
    price: 24.95,
    blurb: "Spy-kit goggles for backyard missions. A steady seller in toys and video games.",
    tags: ["toys", "games"],
    kind: "toy",
  },
  {
    id: "visor",
    title: "Handspring Visor",
    by: "Handspring",
    department: "electronics",
    price: 149.0,
    blurb:
      "A Palm OS handheld in blue, green, orange, ice, or graphite. It syncs with a Mac or PC and takes a Springboard module when you want a modem, more memory, or a game.",
    tags: ["electronics", "new"],
    kind: "other",
  },
  {
    id: "speakers",
    title: "Bookshelf Speakers",
    by: "Home Audio",
    department: "electronics",
    price: 79.0,
    blurb: "A compact pair for the desk or the bedroom shelf. The home-audio new release of the week.",
    tags: ["electronics", "audio", "new"],
    kind: "audio",
  },
  {
    id: "deuce",
    title: "Diablo II",
    by: "Blizzard Entertainment",
    department: "software",
    price: 39.99,
    blurb:
      "The sequel dungeon crawler. Face the dark again, this time across a much larger wilderness, in the software store.",
    tags: ["software", "games"],
    kind: "other",
  },
  {
    id: "deus",
    title: "Deus Ex",
    by: "Ion Storm",
    department: "software",
    price: 34.99,
    blurb: "A conspiracy thriller you can talk, sneak, or shoot your way through. New in PC games.",
    tags: ["software", "games"],
    kind: "other",
  },
  {
    id: "foreman",
    title: "George Foreman Grill",
    by: "Salton",
    department: "kitchen",
    price: 49.99,
    blurb: "The countertop grill with the sloped, nonstick surface. A knockout for weeknight dinners.",
    tags: ["kitchen"],
    kind: "other",
  },
  {
    id: "weber",
    title: "Weber Performer Grill",
    by: "Weber",
    department: "lawn",
    price: 299.0,
    blurb: "Gas ignition, a work table, and enough grate for the invitations you already sent.",
    tags: ["lawn"],
    kind: "other",
  },
  {
    id: "drill",
    title: "Cordless Drill Kit",
    by: "Tools & Hardware",
    department: "tools",
    price: 59.0,
    blurb: "A weekend drill with two batteries and a case. The practical half of the hardware aisle.",
    tags: ["tools"],
    kind: "other",
  },
  {
    id: "kit",
    title: "Travel First-Aid Kit",
    by: "Health & Beauty",
    department: "health",
    price: 16.5,
    blurb: "Bandages, wipes, and the small things that make a trip less dramatic.",
    tags: ["health"],
    kind: "other",
  },
  {
    id: "oven",
    title: "Countertop Oven",
    by: "Home Living",
    department: "home",
    price: 89.0,
    blurb: "A toaster-oven big enough for a real dinner, for the kitchen that is out of wall space.",
    tags: ["home"],
    kind: "other",
  },
  {
    id: "pc",
    title: "Refurbished PC",
    by: "Amazon Auctions",
    department: "auctions",
    price: 399.0,
    blurb: "A bidding-board desktop for someone who wants a computer without paying this month's new-model price.",
    tags: ["auctions"],
    kind: "other",
  },
  {
    id: "wine",
    title: "Fine Wine Lot",
    by: "Amazon Auctions",
    department: "auctions",
    price: 48.0,
    blurb: "A small lot of bottles from the auctions board. Bid before the sunny weekend claims them.",
    tags: ["auctions"],
    kind: "other",
  },
  {
    id: "gear",
    title: "Sports Gear Bargain Lot",
    by: "Amazon Auctions",
    department: "auctions",
    price: 36.0,
    blurb: "Balls, gloves, and a bag that has already seen one season. A bargain lot on the auctions board.",
    tags: ["auctions"],
    kind: "other",
  },
  {
    id: "craft",
    title: "Handcrafted Wood Box",
    by: "Amazon Auctions",
    department: "auctions",
    price: 42.0,
    blurb: "A one-of-a-kind box from an independent maker. The handcrafted side of the auctions page.",
    tags: ["auctions"],
    kind: "other",
  },
  {
    id: "editions",
    title: "Modern First Editions",
    by: "sothebys.amazon.com",
    department: "art",
    price: 120.0,
    blurb: "Recent first editions for the shelf that is trying to become a collection.",
    tags: ["art"],
    kind: "book",
  },
  {
    id: "silver",
    title: "Silver and Ceramics",
    by: "sothebys.amazon.com",
    department: "art",
    price: 85.0,
    blurb: "Table pieces with a little age on them. Dress the table without leaving the art and collectibles store.",
    tags: ["art"],
    kind: "other",
  },
  {
    id: "earrings",
    title: "Diamond Earrings",
    by: "zShops seller",
    department: "zshops",
    price: 149.0,
    blurb: "A small pair, listed by an independent zShops seller. One of the hot finds on the side of the homepage.",
    tags: ["zshops", "gifts"],
    kind: "other",
  },
  {
    id: "baskets",
    title: "Gift Baskets",
    by: "zShops seller",
    department: "zshops",
    price: 32.0,
    blurb: "A ready-to-send basket. The other hot zShops listing on today's homepage.",
    tags: ["zshops", "gifts"],
    kind: "other",
  },
  {
    id: "watches",
    title: "Skagen Watches",
    by: "zShops seller",
    department: "zshops",
    price: 75.0,
    blurb: "Slim watches from a zShops watch seller, starting around seventy-five dollars.",
    tags: ["zshops", "gifts"],
    kind: "other",
  },
  {
    id: "certificate",
    title: "Amazon.com Gift Certificate",
    by: "Amazon.com",
    department: "gifts",
    price: 25.0,
    blurb: "The present for the person who already owns a bookshelf. Redeemable across the stores.",
    tags: ["gifts"],
    kind: "other",
  },
];

export const PRODUCT_BY_ID: Record<string, Product> = Object.fromEntries(
  PRODUCTS.map((product) => [product.id, product]),
);

export type Department = {
  id: DepartmentId;
  title: string;
  lede: string;
};

export const DEPARTMENTS: Record<DepartmentId, Department> = {
  welcome: {
    id: "welcome",
    title: "Welcome",
    lede: "Earth's biggest selection, with a tab for every store we could fit on the page.",
  },
  books: {
    id: "books",
    title: "Books",
    lede: "New releases, summer reading, and the titles climbing the list this week.",
  },
  music: {
    id: "music",
    title: "Music",
    lede: "Popular and classical, plus the records Movers & Shakers cannot leave alone.",
  },
  dvd: {
    id: "dvd",
    title: "DVD & Video",
    lede: "VHS still matters, and DVD is where the new releases are landing.",
  },
  electronics: {
    id: "electronics",
    title: "Electronics",
    lede: "Handhelds, home audio, and the other gadgets that sync with a Mac or a PC.",
  },
  software: {
    id: "software",
    title: "Software",
    lede: "Games and programs for the PC on the desk.",
  },
  toys: {
    id: "toys",
    title: "Toys & Video Games",
    lede: "Action figures, backyard gear, and toys for wizards.",
  },
  health: {
    id: "health",
    title: "Health & Beauty",
    lede: "The practical kit, and a few things that make a trip easier.",
  },
  home: {
    id: "home",
    title: "Home Living",
    lede: "Appliances and the other pieces that make a room work.",
  },
  auctions: {
    id: "auctions",
    title: "Auctions",
    lede: "PCs, fine wines, sports gear bargains, and handcrafted treasures.",
  },
  art: {
    id: "art",
    title: "Art & Collectibles",
    lede: "sothebys.amazon.com: modern first editions, silver, and ceramics.",
  },
  zshops: {
    id: "zshops",
    title: "zShops",
    lede: "Independent sellers. Hot right now: diamond earrings and gift baskets.",
  },
  kitchen: {
    id: "kitchen",
    title: "Kitchen",
    lede: "Countertop grills and the tools that earn a permanent spot by the stove.",
  },
  lawn: {
    id: "lawn",
    title: "Lawn & Patio",
    lede: "Send the invitations. The grill is the rest of the plan.",
  },
  tools: {
    id: "tools",
    title: "Tools & Hardware",
    lede: "Drills, bits, and the hardware for the project that started as a weekend.",
  },
  summer: {
    id: "summer",
    title: "Summer Reading",
    lede: "Celebrate sunny days with a stack that can survive the porch, the park, and the airplane.",
  },
  potter: {
    id: "potter",
    title: "Harry Potter Store",
    lede: "The latest installment, the books that came before it, and a few wizard toys.",
  },
  gifts: {
    id: "gifts",
    title: "Gift Ideas",
    lede: "Certificates, baskets, and a few things that are easy to send.",
  },
  games: {
    id: "games",
    title: "Video Games",
    lede: "Action-adventure for the PC, shelved here with the toys and software stores.",
  },
};

export const SEARCH_OPTIONS: readonly { value: string; label: string }[] = [
  { value: "all", label: "All Products" },
  { value: "books", label: "Books" },
  { value: "music", label: "Popular Music" },
  { value: "dvd", label: "DVD & Video" },
  { value: "toys", label: "Toys & Games" },
  { value: "electronics", label: "Electronics" },
  { value: "software", label: "Software" },
  { value: "tools", label: "Tools & Hardware" },
  { value: "lawn", label: "Lawn & Patio" },
  { value: "kitchen", label: "Kitchen" },
  { value: "auctions", label: "Auctions" },
  { value: "zshops", label: "zShops" },
];

export type BrowseLink =
  | { label: string; kind: "department"; id: DepartmentId }
  | { label: string; kind: "page"; id: "ecards" };

export const BROWSE_LINKS: readonly BrowseLink[] = [
  { label: "Books", kind: "department", id: "books" },
  { label: "Music", kind: "department", id: "music" },
  { label: "DVD & Video", kind: "department", id: "dvd" },
  { label: "Electronics", kind: "department", id: "electronics" },
  { label: "Software", kind: "department", id: "software" },
  { label: "Toys", kind: "department", id: "toys" },
  { label: "Video Games", kind: "department", id: "games" },
  { label: "Tools & Hardware", kind: "department", id: "tools" },
  { label: "Lawn & Patio", kind: "department", id: "lawn" },
  { label: "Kitchen", kind: "department", id: "kitchen" },
  { label: "Health & Beauty", kind: "department", id: "health" },
  { label: "Home Living", kind: "department", id: "home" },
  { label: "Auctions", kind: "department", id: "auctions" },
  { label: "sothebys.amazon.com", kind: "department", id: "art" },
  { label: "zShops", kind: "department", id: "zshops" },
  { label: "Gift Ideas", kind: "department", id: "gifts" },
  { label: "Free e-Cards", kind: "page", id: "ecards" },
];

export type PageId =
  | "how-to"
  | "top-sellers"
  | "friends"
  | "ecards"
  | "orders"
  | "password"
  | "desk"
  | "privacy"
  | "guide"
  | "certificates"
  | "associates"
  | "about"
  | "jobs"
  | "sell"
  | "feedback"
  | "alerts"
  | "circles"
  | "anywhere"
  | "visa"
  | "legal";

export const PAGES: Record<PageId, { title: string; paragraphs: readonly string[] }> = {
  "how-to": {
    title: "How to Order",
    paragraphs: [
      "Find a product, add it to your shopping cart, and check out with 1-Click or the standard cart.",
      "A gift certificate works at the payment step. Your Account keeps the order where you can see it.",
    ],
  },
  "top-sellers": {
    title: "Top Sellers",
    paragraphs: [
      "The books, discs, and toys the most people are buying right now.",
      "Harry Potter and the Goblet of Fire is the book of the hour. Graceland and the Blade Runner director's cut are moving just as fast in music and video.",
    ],
  },
  friends: {
    title: "Friends & Favorites",
    paragraphs: [
      "Tell us who you read with. Purchase Circles and shared favorites are how a neighborhood shows up on the store.",
      "Sign in and the recommendation strip starts paying attention.",
    ],
  },
  ecards: {
    title: "Free e-Cards",
    paragraphs: [
      "Send a card without leaving the desk. Pick a picture, write a note, and it goes out by e-mail.",
      "Free e-cards sit in their own tab on purpose. The rest of the store was already full.",
    ],
  },
  orders: {
    title: "Where's My Stuff?",
    paragraphs: [
      "Track a recent order from Your Account. If you checked out as a guest, the e-mail receipt has the same link.",
      "Gift certificates have their own redemption page if the order was the certificate itself.",
    ],
  },
  password: {
    title: "Forgot your password?",
    paragraphs: [
      "Enter the e-mail address on the account and we send a reset. In this recreation, any password you type at sign-in is accepted.",
    ],
  },
  desk: {
    title: "Help Desk",
    paragraphs: [
      "Orders, passwords, gift certificates, and the new navigation all land here.",
      "The tabs across the top are the store directory. Welcome brings you back to the homepage.",
    ],
  },
  privacy: {
    title: "Our Privacy Policy",
    paragraphs: [
      "This recreation stores your name and cart in the page only. Nothing is sent to a server.",
      "The 2000 store's real policy lived on its own page and covered recommendations, cookies, and purchase history.",
    ],
  },
  guide: {
    title: "Site Guide",
    paragraphs: [
      "Search the yellow box, or use Browse. The two rows of tabs are every major store.",
      "What's New and Movers & Shakers live in the right-hand column.",
    ],
  },
  certificates: {
    title: "Gift Certificates",
    paragraphs: [
      "Order a certificate in Gift Ideas, or redeem one when you check out.",
      "Need help redeeming? Start at Your Account and the Help Desk.",
    ],
  },
  associates: {
    title: "Join Associates",
    paragraphs: [
      "Sell books, music, video, and more from your own web site. Associates was the program that paid a fee when a visitor bought.",
      "Start earning today was the line on the homepage. This recreation stops at the explanation.",
    ],
  },
  about: {
    title: "About Amazon.com",
    paragraphs: [
      "Earth's Biggest Selection. In the summer of 2000 the homepage carried a tab for every store that would fit, and then a second row for the rest.",
      "This page is a visual recreation of that homepage for interface study. It is not Amazon, and it does not sell anything.",
    ],
  },
  jobs: {
    title: "Join Our Staff",
    paragraphs: [
      "The 2000 footer linked to open jobs in Seattle and beyond. This recreation does not take applications.",
    ],
  },
  sell: {
    title: "Sell Items",
    paragraphs: [
      "Auctions and zShops were how everyone else sold on Amazon.com. List a PC, a basket, or a pair of earrings.",
      "Open those stores from the top row of tabs.",
    ],
  },
  feedback: {
    title: "Tell us what you think",
    paragraphs: [
      "The homepage asked customers to check out the new navigation and say what they thought.",
      "The two-row tab bar was the experiment. A month later the store started taking tabs away.",
    ],
  },
  alerts: {
    title: "Amazon.com Alerts",
    paragraphs: [
      "E-mail when a new release lands in a category you follow. Editors also sent recommendations to customers who asked.",
    ],
  },
  circles: {
    title: "Purchase Circles",
    paragraphs: [
      "See what people in a city, a company, or a school were buying. Circles were the social chart of the store.",
    ],
  },
  anywhere: {
    title: "Amazon.com Anywhere",
    paragraphs: [
      "The store on a phone or a handheld, which in 2000 meant a very small screen and the same catalog.",
    ],
  },
  visa: {
    title: "Amazon.com NextCard Visa",
    paragraphs: [
      "A co-branded card lived in the left column for years. Applying happened on the card company's site, not here.",
    ],
  },
  legal: {
    title: "Legal Notices",
    paragraphs: [
      "The original footer read © 1996-2000, Amazon.com, Inc.",
      "This is an independent recreation of the public homepage layout. Product names appear so the page matches the store it depicts. Nothing here is for sale.",
    ],
  },
};

export function isPageId(id: string): id is PageId {
  return Object.prototype.hasOwnProperty.call(PAGES, id);
}

export function isDepartmentId(id: string): id is DepartmentId {
  return Object.prototype.hasOwnProperty.call(DEPARTMENTS, id);
}

export type ReleaseLink = {
  label: string;
  kind: ProductKind | "all";
  department: DepartmentId;
};

export const NEW_RELEASES: readonly ReleaseLink[] = [
  { label: "Business & Investing", kind: "book", department: "books" },
  { label: "Alternative, Indie & Punk", kind: "music", department: "music" },
  { label: "VHS Action & Adventure", kind: "video", department: "dvd" },
  { label: "Action Figures", kind: "toy", department: "toys" },
  { label: "Home Audio", kind: "audio", department: "electronics" },
];

export type Mover = {
  productId: string;
  percent: string;
};

export const MOVERS: readonly Mover[] = [
  { productId: "drivers", percent: "582%" },
  { productId: "graceland", percent: "783%" },
  { productId: "blade", percent: "1,730%" },
  { productId: "beauty", percent: "945%" },
];

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function productsForDepartment(id: DepartmentId): Product[] {
  if (id === "welcome") return [];
  if (id === "summer") return PRODUCTS.filter((product) => product.tags.includes("summer"));
  if (id === "potter") return PRODUCTS.filter((product) => product.tags.includes("potter"));
  if (id === "gifts") return PRODUCTS.filter((product) => product.tags.includes("gifts") || product.department === "gifts");
  if (id === "games") return PRODUCTS.filter((product) => product.tags.includes("games"));
  return PRODUCTS.filter((product) => product.department === id);
}

export function searchProducts(query: string, category: string): Product[] {
  const needle = query.trim().toLowerCase();
  return PRODUCTS.filter((product) => {
    const inCategory =
      category === "all" ||
      product.department === category ||
      product.tags.includes(category);
    if (!inCategory) return false;
    if (!needle) return true;
    const haystack = `${product.title} ${product.by} ${product.blurb}`.toLowerCase();
    return haystack.includes(needle);
  });
}

export function displayNameFromEmail(email: string): string {
  const local = email.split("@")[0] ?? email;
  const cleaned = local.replace(/[._+-]+/g, " ").trim();
  if (!cleaned) return "friend";
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}
