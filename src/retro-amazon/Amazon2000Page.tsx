import { useEffect } from 'react';
import { CenterColumn } from './CenterColumn';
import { LeftColumn } from './LeftColumn';
import { PageFooter } from './PageFooter';
import { RetroLink } from './RetroLink';
import { RightColumn } from './RightColumn';
import { Verdana } from './Verdana';
import { HeaderArt } from './art/HeaderArt';
import { NavArt } from './art/NavArt';
import './amazon2000.css';

const PAGE_TITLE = "Amazon.com--Earth's Biggest Selection";
const HTML_CLASS = 'az-html';

function Masthead() {
  return (
    <header>
      <div className="az-tabs">
        <HeaderArt />
      </div>
      <div className="az-navband">
        <NavArt />
      </div>
      <Verdana className="az-hello">
        <b className="az-orange">Hello.</b> Already a customer?{' '}
        <RetroLink>Sign in</RetroLink> to get recommendations.
      </Verdana>
    </header>
  );
}

/** The Amazon.com home page as it looked in July 2000. */
export function Amazon2000Page() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = PAGE_TITLE;
    document.documentElement.classList.add(HTML_CLASS);
    return () => {
      document.title = previousTitle;
      document.documentElement.classList.remove(HTML_CLASS);
    };
  }, []);

  return (
    <div className="az">
      <div className="az-page">
        <Masthead />
        <div className="az-body">
          <LeftColumn />
          <div className="az-main">
            <RightColumn />
            <CenterColumn />
          </div>
        </div>
        <PageFooter />
      </div>
    </div>
  );
}
