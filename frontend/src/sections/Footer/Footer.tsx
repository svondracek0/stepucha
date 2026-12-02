import { wedding } from '../../content/wedding';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <span className="stripes stripes--thin" aria-hidden="true" />

      <div className="container footer__inner">
        <p className="footer__meta">
          {wedding.dateLabel} · {wedding.venue.name}
        </p>

        <a id="footer-back-to-top" className="footer__top-link" href="#top">
          Zpět nahoru ↑
        </a>
      </div>
    </footer>
  );
}

export default Footer;
