export type TabRow = 'upper' | 'lower';

export interface Store {
  id: string;
  name: string;
  /** Tab caption, one entry per line. Casing is literal ("zSHOPS"). */
  tabLines: string[];
  row: TabRow;
  /** The original tabs were fixed-size GIFs, so each tab keeps a fixed pixel width. */
  tabWidth: number;
}

export const WELCOME_STORE: Store = {
  id: 'welcome',
  name: 'Welcome',
  tabLines: ['WELCOME'],
  row: 'lower',
  tabWidth: 61,
};

export const STORES: Store[] = [
  { id: 'auctions', name: 'Auctions', tabLines: ['AUCTIONS'], row: 'upper', tabWidth: 59 },
  { id: 'art-collectibles', name: 'Art & Collectibles', tabLines: ['ART &', 'COLLECTIBLES'], row: 'upper', tabWidth: 81 },
  { id: 'zshops', name: 'zShops', tabLines: ['zSHOPS'], row: 'upper', tabWidth: 48 },
  { id: 'kitchen', name: 'Kitchen', tabLines: ['KITCHEN'], row: 'upper', tabWidth: 52 },
  { id: 'lawn-patio', name: 'Lawn & Patio', tabLines: ['LAWN &', 'PATIO'], row: 'upper', tabWidth: 54 },
  { id: 'tools-hardware', name: 'Tools & Hardware', tabLines: ['TOOLS &', 'HARDWARE'], row: 'upper', tabWidth: 67 },
  WELCOME_STORE,
  { id: 'books', name: 'Books', tabLines: ['BOOKS'], row: 'lower', tabWidth: 44 },
  { id: 'music', name: 'Music', tabLines: ['MUSIC'], row: 'lower', tabWidth: 44 },
  { id: 'dvd-video', name: 'DVD & Video', tabLines: ['DVD &', 'VIDEO'], row: 'lower', tabWidth: 47 },
  { id: 'electronics', name: 'Electronics', tabLines: ['ELECTRONICS'], row: 'lower', tabWidth: 76 },
  { id: 'software', name: 'Software', tabLines: ['SOFTWARE'], row: 'lower', tabWidth: 63 },
  { id: 'toys-video-games', name: 'Toys & Video Games', tabLines: ['TOYS &', 'VIDEO GAMES'], row: 'lower', tabWidth: 84 },
  { id: 'health-beauty', name: 'Health & Beauty', tabLines: ['HEALTH', '& BEAUTY'], row: 'lower', tabWidth: 60 },
  { id: 'home-living', name: 'Home Living', tabLines: ['HOME', 'LIVING'], row: 'lower', tabWidth: 53 },
];

export const SUBNAV_ITEMS: string[][] = [
  ['How to', 'Order'],
  ['Gift', 'Ideas'],
  ['Top', 'Sellers'],
  ['Friends &', 'Favorites'],
  ['Free', 'E-Cards'],
];

export const SEARCH_CATEGORIES = [
  'All Products',
  'Books',
  'Popular Music',
  'Classical Music',
  'DVD',
  'VHS',
  'Electronics',
  'Software',
  'Toys',
  'Video Games',
  'Tools & Hardware',
  'Lawn & Patio',
  'Kitchen',
  'Auctions',
  'zShops',
];

export interface BrowseLink {
  label: string;
  storeId: string;
}

export const BROWSE_LINKS: BrowseLink[] = [
  { label: 'Books', storeId: 'books' },
  { label: 'Music', storeId: 'music' },
  { label: 'DVD & Video', storeId: 'dvd-video' },
  { label: 'Electronics', storeId: 'electronics' },
  { label: 'Software', storeId: 'software' },
  { label: 'Toys', storeId: 'toys-video-games' },
  { label: 'Video Games', storeId: 'toys-video-games' },
  { label: 'Tools & Hardware', storeId: 'tools-hardware' },
  { label: 'Lawn & Patio', storeId: 'lawn-patio' },
  { label: 'Kitchen', storeId: 'kitchen' },
];

export type CategoryIconKind = 'book' | 'music' | 'video' | 'toy' | 'audio';

export interface NewRelease {
  label: string;
  icon: CategoryIconKind;
}

export const NEW_RELEASES: NewRelease[] = [
  { label: 'Business & Investing', icon: 'book' },
  { label: 'Alternative, Indie & Punk', icon: 'music' },
  { label: 'VHS Action & Adventure', icon: 'video' },
  { label: 'Action Figures', icon: 'toy' },
  { label: 'Home Audio', icon: 'audio' },
];

export interface Mover {
  gain: string;
  title: string;
  credit: string;
  icon: CategoryIconKind;
}

export const MOVERS: Mover[] = [
  { gain: '582%', title: 'Safe Young Drivers', credit: 'by Phil Berardelli', icon: 'book' },
  { gain: '783%', title: 'Graceland', credit: '~ Paul Simon', icon: 'music' },
  { gain: '1,730%', title: "Blade Runner - The Director's Cut", credit: '~ Harrison Ford', icon: 'video' },
];

export function storePath(storeId: string): string {
  return storeId === WELCOME_STORE.id ? '/retro' : `/retro/${storeId}`;
}
