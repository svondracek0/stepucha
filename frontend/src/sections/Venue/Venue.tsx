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
          <div className="venue__body">
            <p className="venue__eyebrow">
              <Icon name="pin" size={18} />
              <span>Místo konání</span>
            </p>
            <h2 id="venue-heading" className="venue__place">
              {venue.name}
            </h2>
            <p className="venue__address">{venue.address}</p>
          </div>

          <a
            id="venue-directions-link"
            className="btn btn--dark venue__directions"
            href={mapDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Otevřít v Google Mapách
          </a>
        </div>
      </div>
    </section>
  );
}

export default Venue;
