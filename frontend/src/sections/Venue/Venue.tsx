import { Icon } from '../../components/Icon/Icon';
import { wedding } from '../../content/wedding';
import './Venue.css';

export function Venue() {
  const { venue } = wedding;
  const query = encodeURIComponent(venue.mapQuery);
  const mapDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;

  return (
    <section id="venue" className="section venue" aria-labelledby="venue-heading">
      <div className="container venue__container">
        <div className="venue__card print-frame" data-reveal>
          <div className="venue__intro">
            <p className="venue__eyebrow tape-tag">
              <Icon name="pin" size={14} />
              <span>Kde se potkáme</span>
            </p>
            <h2 id="venue-heading" className="venue__place">
              {venue.name}
            </h2>
          </div>

          <div className="venue__details">
            <dl className="venue__list">
              <div className="venue__row">
                <dt className="venue__term">Termín</dt>
                <dd className="venue__val">{wedding.dateLabel}</dd>
              </div>
              <div className="venue__row">
                <dt className="venue__term">Adresa</dt>
                <dd className="venue__val">{venue.address}</dd>
              </div>
            </dl>

            <a
              id="venue-directions-link"
              className="btn btn--primary venue__directions"
              href={mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Otevřít v Google Mapách
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Venue;
