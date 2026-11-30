import type { CSSProperties } from 'react';
import blueDatelLogo from '../../assets/blue-datel.webp';
import { Icon } from '../../components/Icon/Icon';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { wedding } from '../../content/wedding';
import './Venue.css';

export function Venue() {
  const { venue } = wedding;
  const query = encodeURIComponent(venue.mapQuery);
  const mapEmbedUrl = `https://www.google.com/maps?q=${query}&output=embed`;
  const mapDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;

  return (
    <section id="venue" className="section topo venue" aria-labelledby="venue-heading">
      <div className="container">
        <SectionHeading
          id="venue-heading"
          eyebrow="Po modré turistické značce · Místo konání"
          title={venue.name}
          lead={venue.description}
        />

        <div className="venue__showcase print-frame" data-reveal>
          <div className="venue__address-card">
            <div className="venue__brand-row">
              <img
                src={blueDatelLogo}
                alt="Modrá turistická značka Bára a Štěpán se symbolem datla"
                className="venue__datel-logo"
                loading="lazy"
              />
              <div className="venue__pin">
                <Icon name="pin" size={20} />
                <span>Modrá turistická značka · Cíl etapy</span>
              </div>
            </div>
            <h3 className="venue__place">{venue.name}</h3>
            <p className="venue__address">{venue.address}</p>
            <a
              id="venue-directions-link"
              className="btn btn--dark venue__directions"
              href={mapDirectionsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Otevřít v Google Mapách
            </a>
          </div>

          <div className="venue__map-wrap">
            <iframe
              title={`Mapa – ${venue.name}`}
              src={mapEmbedUrl}
              className="venue__map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="venue__info-grid">
          {venue.info.map((card, index) => (
            <article
              key={card.title}
              className="venue__info-card"
              data-reveal
              style={{ '--reveal-delay': `${index * 90}ms` } as CSSProperties}
            >
              <span className="venue__info-icon">
                <Icon name={card.icon} size={24} />
              </span>
              <h3 className="venue__info-title">{card.title}</h3>
              <p className="venue__info-text">{card.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Venue;
