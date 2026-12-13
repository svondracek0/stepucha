import { Icon } from '../../components/Icon/Icon';
import { wedding } from '../../content/wedding';
import './Venue.css';

const CZECHIA_OUTLINE =
  'M 302.6 252.2 L 275.7 235.1 L 248.2 239.8 L 202.9 212.2 L 182.3 219.0 L 149.4 256.0 L 106.0 226.9 L 73.0 187.9 L 43.2 166.2 L 37.0 128.0 L 26.7 101.1 L 69.2 81.3 L 90.9 58.8 L 132.9 41.2 L 147.5 24.0 L 163.0 34.4 L 189.0 25.0 L 216.7 54.1 L 260.4 62.0 L 256.8 86.9 L 288.6 105.6 L 297.3 82.3 L 337.4 92.4 L 342.9 120.7 L 386.4 126.2 L 413.3 170.8 L 395.8 170.9 L 386.8 187.2 L 373.4 191.1 L 369.5 211.7 L 358.3 216.0 L 356.8 224.5 L 336.8 233.8 L 310.9 232.3 L 302.6 252.2 Z';

const REFERENCE_CITIES = [
  { name: 'Brno', x: 282.0, y: 198.1, dx: 10, dy: 4 },
  { name: 'Olomouc', x: 319.6, y: 162.0, dx: 0, dy: -9 },
] as const;

const VENUE_PIN = { x: 232.0, y: 190.8 } as const;
const CEREMONY_PIN = { x: 239.5, y: 189.3 } as const;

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
              Místo konání
            </h2>
          </div>

          <div className="venue__details">
            <dl className="venue__list">
              <div className="venue__row">
                <dt className="venue__term">Termín</dt>
                <dd className="venue__val">{wedding.dateLabel}</dd>
              </div>
              <div className="venue__row">
                <dt className="venue__term">Obřad</dt>
                <dd className="venue__val">{venue.ceremony.name}</dd>
              </div>
              <div className="venue__row">
                <dt className="venue__term">Hostina</dt>
                <dd className="venue__val">
                  {venue.name}
                  <span className="venue__subval">{venue.address}</span>
                </dd>
              </div>
            </dl>
          </div>

          <a
            id="venue-directions-link"
            className="venue__map-frame"
            href={mapDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Otevřít mapu místa konání ${venue.name} v Google Mapách`}
          >
            <svg
              className="venue__map"
              viewBox="0 0 440 280"
              role="img"
              aria-label={`Jednoduchá mapa České republiky s vyznačeným místem konání: ${venue.name}`}
            >
              <path className="venue__map-country" d={CZECHIA_OUTLINE} />

              {REFERENCE_CITIES.map((city) => (
                <g key={city.name} className="venue__map-city">
                  <circle cx={city.x} cy={city.y} r="3" />
                  <text
                    x={city.x + city.dx}
                    y={city.y + city.dy}
                    textAnchor={city.dx > 0 ? 'start' : 'middle'}
                  >
                    {city.name}
                  </text>
                </g>
              ))}

              <g className="venue__map-pin" transform={`translate(${VENUE_PIN.x}, ${VENUE_PIN.y})`}>
                <circle className="venue__map-pulse" cx="0" cy="0" r="14" />
                <circle className="venue__map-dot" cx="0" cy="0" r="5.5" />
                <text className="venue__map-label" x="0" y="-13" textAnchor="middle">
                  Jalovec
                </text>
              </g>

              <g className="venue__map-pin venue__map-pin--ceremony" transform={`translate(${CEREMONY_PIN.x}, ${CEREMONY_PIN.y})`}>
                <circle className="venue__map-dot venue__map-dot--ceremony" cx="0" cy="0" r="4.5" />
                <text className="venue__map-label" x="-6" y="16" textAnchor="end">
                  Horní Vilémovice
                </text>
              </g>
            </svg>
            <span className="btn btn--primary venue__map-cta">Otevřít v Google Mapách</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Venue;
