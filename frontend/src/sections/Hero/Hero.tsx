import blueDatelLogo from '../../assets/blue-datel.webp';
import { wedding } from '../../content/wedding';
import './Hero.css';

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="container hero__outer">
        <div className="hero__poster print-frame">
          {wedding.subtitle && <p className="hero__subtitle">{wedding.subtitle}</p>}

          <h1 id="hero-heading" className="hero__crest">
            <img
              src={blueDatelLogo}
              alt={`${wedding.couple.first} a ${wedding.couple.second}`}
              className="hero__crest-img"
            />
          </h1>

          <span className="print-rule hero__rule" aria-hidden="true" />

          <div className="hero__details">
            <p className="hero__date">{wedding.dateLabel}</p>
            <p className="hero__venue">{wedding.venue.name}</p>
          </div>

          <div className="hero__actions">
            <a id="hero-cta-rsvp" className="btn btn--primary" href="#rsvp">
              Potvrdit účast
            </a>
            <a id="hero-cta-venue" className="btn btn--ghost" href="#venue">
              Místo konání
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
