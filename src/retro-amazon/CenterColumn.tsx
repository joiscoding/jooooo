import { IconLink } from './IconLink';
import { RetroLink } from './RetroLink';
import { Verdana } from './Verdana';
import { SummerIcon } from './art/Icons';
import type { Category } from './art/Icons';
import { BookCover, Porthole, StoreHead } from './art/PromoArt';
import cover from './images/book-cover.jpg';
import cover2x from './images/book-cover@2x.jpg';
import hero from './images/hero-wizard.jpg';
import hero2x from './images/hero-wizard@2x.jpg';
import grill from './images/porthole-grill@2x.jpg';
import router from './images/porthole-router@2x.jpg';
import sothebysArt from './images/sothebys-art.jpg';
import sothebysArt2x from './images/sothebys-art@2x.jpg';

const MORE_NEW_RELEASES: Array<{ category: Category; title: string }> = [
  { category: 'music', title: 'In Music' },
  { category: 'video', title: 'In Video' },
  { category: 'toys', title: 'In Toys & Video Games' },
  { category: 'electronics', title: 'In Electronics' },
];

function Auctions() {
  return (
    <Verdana bold>
      <RetroLink bright>Auctions</RetroLink>: <RetroLink>PCs</RetroLink>,{' '}
      <RetroLink>fine wines</RetroLink>,{' '}
      <RetroLink>sports gear bargains</RetroLink>,{' '}
      <RetroLink>handcrafted treasures</RetroLink>
    </Verdana>
  );
}

function SummerReading() {
  return (
    <div className="az-p az-sun">
      <RetroLink className="az-float-left" tabIndex={-1} aria-hidden="true">
        <SummerIcon />
      </RetroLink>
      <Verdana as="span">
        Celebrate sunny days with some great{' '}
        <RetroLink>summer reading</RetroLink>.
      </Verdana>
      <div className="az-clear-left" />
    </div>
  );
}

function HarryPotter() {
  return (
    <>
      <div className="az-hero">
        <RetroLink>
          <img
            src={hero}
            srcSet={`${hero} 1x, ${hero2x} 2x`}
            alt="Experience the Magic of Harry Potter"
            width={200}
            height={125}
          />
        </RetroLink>
      </div>
      <Verdana as="h2" size={16} bold italic className="az-title">
        Harry Potter and the Goblet of Fire
      </Verdana>
      <p>
        Order your copy of the <RetroLink>latest installment</RetroLink> in the
        Harry Potter series now. Catch all the excitement in our{' '}
        <RetroLink>Harry Potter Store</RetroLink>.
      </p>
      <p className="az-skip-line">
        <b>More Ways to Celebrate:</b>
        <br />• <RetroLink>Magical reads for Harry Potter fans</RetroLink>
        <br />• <RetroLink>Toys for wizards</RetroLink>
      </p>
    </>
  );
}

function NewInBooks() {
  return (
    <div className="az-p">
      <Verdana bold>
        <RetroLink bright>New Releases in Books</RetroLink>
      </Verdana>
      <Verdana as="h2" size={16} bold italic className="az-title">
        From Dawn to Decadence - 500 Years of Western Cultural Life, 1500 to
        Present
      </Verdana>
      <RetroLink className="az-cover" tabIndex={-1} aria-hidden="true">
        <BookCover src={cover} srcSet={`${cover} 1x, ${cover2x} 2x`} />
      </RetroLink>
      <p>
        In the last half-millennium, as the noted cultural critic and historian{' '}
        <RetroLink>Jacques Barzun</RetroLink> observes, great revolutions have
        swept the Western world. Each has brought profound change--for instance,
        the remaking of the commercial and social worlds wrought by the rise of
        Protestantism and by the decline of hereditary monarchies. And each,
        Barzun hints, is... <RetroLink className="az-small">Read more</RetroLink>
      </p>
      <div className="az-clear-left" />
    </div>
  );
}

function MoreNewReleases() {
  return (
    <div className="az-p">
      <Verdana bold>More New Releases:</Verdana>
      {MORE_NEW_RELEASES.map(({ category, title }) => (
        <div key={title}>
          <IconLink category={category} /> <RetroLink>{title}</RetroLink>
        </div>
      ))}
    </div>
  );
}

function Sothebys() {
  return (
    <div className="az-p">
      <div className="az-head">
        <RetroLink>
          <StoreHead store="sothebys" />
        </RetroLink>
      </div>
      <RetroLink className="az-sothebys-art" tabIndex={-1} aria-hidden="true">
        <img
          src={sothebysArt}
          srcSet={`${sothebysArt} 1x, ${sothebysArt2x} 2x`}
          alt=""
          width={100}
          height={95}
        />
      </RetroLink>
      <Verdana as="h2" size={16} bold className="az-title">
        Very Contemporary
      </Verdana>
      <p>
        Sothebys.amazon.com is pleased to announce a{' '}
        <RetroLink>Special Sale</RetroLink> of exciting and controversial
        contemporary art: paintings, drawings, and prints from private and
        corporate collections as well as those purchased from some of the most
        famous New York galleries. The sale includes works by Salle, Warhol,
        Christo, Stella, Haring, Ruscha, and many more. Bid in{' '}
        <RetroLink>sothebys.amazon.com</RetroLink>.
      </p>
      <p className="az-skip-line">
        <b>More to Explore:</b>
        <br />• <RetroLink>More paintings, drawings, and sculpture</RetroLink>
        <br />• <RetroLink>A sale of rare first-edition books</RetroLink>
      </p>
    </div>
  );
}

function StorePicks() {
  return (
    <div className="az-duo">
      <div>
        <div className="az-head">
          <RetroLink>
            <StoreHead store="electronics" />
          </RetroLink>
        </div>
        <RetroLink className="az-float-left" tabIndex={-1} aria-hidden="true">
          <Porthole photo={router} band="Linksys" />
        </RetroLink>
        Hook up a houseful of PCs to a single cable or DSL Internet connection
        with a Linksys router in <RetroLink>Electronics</RetroLink>.
      </div>
      <div>
        <div className="az-head">
          <RetroLink>
            <StoreHead store="kitchen" />
          </RetroLink>
        </div>
        <RetroLink className="az-float-left" tabIndex={-1} aria-hidden="true">
          <Porthole photo={grill} />
        </RetroLink>
        With its nonstick, fat-reducing surface, the George Foreman grill is a
        knockout. Drop by <RetroLink>Kitchen</RetroLink>.
      </div>
    </div>
  );
}

/** Middle of the page: the day's features, top to bottom. */
export function CenterColumn() {
  return (
    <main className="az-center">
      <Auctions />
      <SummerReading />
      <HarryPotter />
      <NewInBooks />
      <MoreNewReleases />
      <Sothebys />
      <StorePicks />
    </main>
  );
}
