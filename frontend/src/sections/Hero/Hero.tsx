import { HeroLandscape } from '../../components/HeroLandscape/HeroLandscape';
import { wedding } from '../../content/wedding';
import './Hero.css';

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="container hero__outer">
        <div className="hero__poster print-frame">
          <div className="hero__header">
            <p className="hero__kicker">
              <span className="hero__kct" aria-hidden="true" />
              <span>Svatební oznámení · {wedding.location.region}</span>
            </p>

            <h1 id="hero-heading" className="hero__title">
              <span className="hero__name">{wedding.couple.first}</span>
              <span className="hero__amp" aria-hidden="true">
                &amp;
              </span>
              <span className="visually-hidden"> a </span>
              <span className="hero__name">{wedding.couple.second}</span>
            </h1>

            <p className="hero__tagline">{wedding.tagline}</p>
          </div>

          <div className="hero__illustration" aria-hidden="true">
            <HeroLandscape className="hero__landscape" />
          </div>

          <div className="hero__footer">
            <p className="hero__date">
              <span>{wedding.dateLabel}</span>
              <span className="hero__dot" aria-hidden="true">
                ·
              </span>
              <span>{wedding.venue.name}</span>
            </p>

            <div className="hero__actions">
              <a id="hero-cta-rsvp" className="btn btn--primary" href="#rsvp">
                Potvrdit účast
              </a>
              <a id="hero-cta-route" className="btn btn--ghost" href="#route">
                Harmonogram dne
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
