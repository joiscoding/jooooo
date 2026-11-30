import { Fragment } from 'react';
import { RetroLink } from './RetroLink';
import { Verdana } from './Verdana';

const NBSP = '\u00a0';

const ACCOUNT_LINKS = [
  '1-Click Settings',
  'Shopping Cart',
  'Your Account',
  'Help',
  'Site Guide',
  'Our Privacy Policy',
];

const COMPANY_LINKS = [
  'Join Associates',
  'About Amazon.com',
  'Join Our Staff',
  'Sell Items',
];

type LinkRowProps = {
  names: string[];
  /** The row centres with an odd pixel left over. See .az-odd-line. */
  odd?: boolean;
};

function LinkRow({ names, odd = false }: LinkRowProps) {
  return (
    <p className="az-footer-links">
      {names.map((name, i) => (
        <Fragment key={name}>
          {i > 0 ? ` ${NBSP}|${NBSP} ` : null}
          <RetroLink className={odd && i === 0 ? 'az-odd-line' : undefined}>
            {name}
          </RetroLink>
        </Fragment>
      ))}
    </p>
  );
}

function HelpBox() {
  return (
    <Verdana className="az-help">
      <div className="az-help-columns">
        <div>
          <b>Where&apos;s My Stuff?</b>
          <br />- Track your <RetroLink>recent orders</RetroLink>
          <br />- Use <RetroLink>Your Account</RetroLink> to view or change your
          orders
        </div>
        <div>
          <b>Gift Certificates</b>
          <br />- <RetroLink>Get help redeeming a gift certificate</RetroLink>
          <br />- <RetroLink>Order a gift certificate</RetroLink>
        </div>
        <div>
          <b>Need Help?</b>
          <br />- Forgot your password? <RetroLink>Click here</RetroLink>.
          <br />- Visit the <RetroLink>Help Desk</RetroLink>.
        </div>
      </div>
      <div className="az-help-note">
        <RetroLink className="az-odd-line">Check out</RetroLink> our new
        navigation and tell us what you think.
      </div>
    </Verdana>
  );
}

/** Everything under the rule: help box, site links and the copyright line. */
export function PageFooter() {
  return (
    <footer className="az-footer">
      <hr className="az-rule" />
      <Verdana size={10} className="az-textonly">
        <RetroLink>Text Only</RetroLink>
      </Verdana>
      <HelpBox />
      <LinkRow names={ACCOUNT_LINKS} />
      <LinkRow names={COMPANY_LINKS} odd />
      <p className="az-footer-links">
        <RetroLink className="az-odd-line">Legal Notices</RetroLink> &copy;
        1996-2000, Amazon.com, Inc.
      </p>
    </footer>
  );
}
