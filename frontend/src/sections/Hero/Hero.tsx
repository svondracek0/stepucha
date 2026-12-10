import mainPhoto from '../../assets/main.jpeg';
import { wedding } from '../../content/wedding';
import './Hero.css';

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="container hero__outer">
        <div className="hero__poster print-frame">
          <h1 id="hero-heading" className="hero__title">
            {wedding.couple.first} &amp; {wedding.couple.second}
          </h1>

          <figure className="hero__photo-frame">
            <img
              src={mainPhoto}
              alt={`${wedding.couple.first} a ${wedding.couple.second}`}
              className="hero__photo"
              width={1024}
              height={768}
              fetchPriority="high"
            />
          </figure>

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
