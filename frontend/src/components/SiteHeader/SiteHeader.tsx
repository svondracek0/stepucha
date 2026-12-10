import { useEffect, useState } from 'react';
import signLogo from '../../assets/sign-logo.webp';
import { wedding } from '../../content/wedding';
import { CountdownBar } from '../CountdownBar/CountdownBar';
import './SiteHeader.css';

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`site-header${scrolled || open ? ' site-header--solid' : ''}`}>
      <CountdownBar />
      <div className="site-header__inner container">
        <a id="nav-logo" className="site-header__logo" href="#top" onClick={close} aria-label="Zpět nahoru">
          <img
            src={signLogo}
            alt=""
            className="site-header__logo-img"
            width={26}
            height={26}
          />
        </a>

        {wedding.subtitle && <p className="site-header__subtitle">{wedding.subtitle}</p>}

        <button
          id="nav-menu-toggle"
          className={`site-header__toggle${open ? ' is-open' : ''}`}
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="visually-hidden">{open ? 'Zavřít menu' : 'Otevřít menu'}</span>
          <span className="site-header__toggle-bar" aria-hidden="true" />
          <span className="site-header__toggle-bar" aria-hidden="true" />
          <span className="site-header__toggle-bar" aria-hidden="true" />
        </button>

        <nav id="site-nav" className={`site-header__nav${open ? ' is-open' : ''}`} aria-label="Hlavní navigace">
          <ul className="site-header__list">
            {wedding.nav.map((item) => (
              <li key={item.id}>
                <a
                  id={`nav-link-${item.id}`}
                  className={`site-header__link${item.id === 'rsvp' ? ' site-header__link--cta' : ''}`}
                  href={`#${item.id}`}
                  onClick={close}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <span className="site-header__stripes" aria-hidden="true" />
    </header>
  );
}

export default SiteHeader;
