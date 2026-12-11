import botanicalCream from '../../assets/botanical-cream.webp';
import botanicalCrimson from '../../assets/botanical-crimson.webp';
import botanicalLeaf from '../../assets/botanical-leaf.webp';
import mainPhoto from '../../assets/main.jpeg';
import { wedding } from '../../content/wedding';
import './Hero.css';

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="container hero__outer">
        <div className="hero__poster print-frame">
          {/* Left column: tilted Polaroid/Instax collage with pressed botanicals & tape */}
          <div className="hero__collage">
            <img
              src={botanicalLeaf}
              alt=""
              aria-hidden="true"
              className="hero__botanical hero__botanical--leaf"
            />
            <img
              src={botanicalCream}
              alt=""
              aria-hidden="true"
              className="hero__botanical hero__botanical--cream"
            />
            <span className="hero__note-scrap" aria-hidden="true" />

            <figure className="hero__photo-frame">
              <span className="hero__tape" aria-hidden="true" />
              <span className="hero__photo-window">
                <img
                  src={mainPhoto}
                  alt={`${wedding.couple.first} a ${wedding.couple.second}`}
                  className="hero__photo"
                  width={1024}
                  height={768}
                  fetchPriority="high"
                />
              </span>
            </figure>

            <img
              src={botanicalCrimson}
              alt=""
              aria-hidden="true"
              className="hero__botanical hero__botanical--crimson"
            />
          </div>

          {/* Right column: airy monoline script names, hand-drawn arrow & kraft date strips */}
          <div className="hero__editorial">
            <h1 id="hero-heading" className="hero__title">
              <span>{wedding.couple.first}</span>
              <span className="hero__amp">a</span>
              <span>{wedding.couple.second}</span>
            </h1>

            <p className="hero__kicker">se berou!</p>

            <svg
              className="hero__squiggle"
              viewBox="0 0 36 74"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M19 3 C14 14, 10 24, 15 34 C19 42, 26 42, 24 35 C22 29, 14 34, 16 46 C17 55, 22 61, 21 69"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M16 63 L21 70 L26 63"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="hero__details">
              <p className="hero__invite-line">Oslavte s námi začátek nové kapitoly</p>
              <p className="hero__date tape-tag">{wedding.dateLabel}</p>
              <p className="hero__venue tape-tag">{wedding.venue.name}</p>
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
      </div>
    </section>
  );
}

export default Hero;
