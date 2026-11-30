import blueDatelLogo from '../../assets/blue-datel.webp';
import { Bicycle } from '../../components/Bicycle/Bicycle';
import { wedding } from '../../content/wedding';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <span className="stripes stripes--thin" aria-hidden="true" />

      <div className="container footer__inner">
        <div className="footer__motifs" aria-hidden="true">
          <img
            src={blueDatelLogo}
            alt=""
            className="footer__datel"
            loading="lazy"
          />
          <div className="footer__bike-wrap">
            <Bicycle className="footer__bike" />
          </div>
        </div>

        <p className="footer__meta">
          {wedding.dateLabel} · {wedding.venue.name}
        </p>

        <a id="footer-back-to-top" className="footer__top-link" href="#top">
          Zpět na start ↑
        </a>
      </div>
    </footer>
  );
}

export default Footer;
