import { useEffect, useState } from 'react';
import { smoothScrollTo } from '../utils/smoothScroll.js';
import useScrollReveal from '../hooks/useScrollReveal.js';

const items = [
  { label: 'HOME', target: 'home', matches: ['home'] },
  { label: 'ABOUT', target: 'about', matches: ['about'] },
  { label: 'PROJECT', target: 'project', matches: ['project', 'more-projects'] },
  { label: 'CONTACT', target: 'contact', matches: ['contact'] },
];

export default function Header({ activeSection }) {useScrollReveal();
  
  const [menuOpen, setMenuOpen] = useState(false);
  const isDarkSection = ['home', 'contact'].includes(activeSection);

  useEffect(() => { setMenuOpen(false); }, [activeSection]);
  useEffect(() => {
    function onEscape(event) { if (event.key === 'Escape') setMenuOpen(false); }
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, []);

function navigate(event, target) {
  event.preventDefault();
  setMenuOpen(false);

  smoothScrollTo(target);
}

  return (
    <header className={`site-header ${isDarkSection ? 'site-header--dark' : 'site-header--light'}`}>
      <div className="site-header__inner">
        <a className="site-header__logo" href="#home" onClick={(event) => navigate(event, 'home')}>KIM TAE RI</a>
        <button
          className="site-header__toggle"
          type="button"
          aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
          aria-controls="main-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        ><span/><span/><span/></button>
        <nav id="main-navigation" className={`site-header__nav ${menuOpen ? 'site-header__nav--open' : ''}`} aria-label="주요 메뉴">
          {items.map(({ label, target, matches }) => (
            <a key={target} href={`#${target}`} onClick={(event) => navigate(event, target)} className={matches.includes(activeSection) ? 'is-active' : ''} aria-current={matches.includes(activeSection) ? 'location' : undefined}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
