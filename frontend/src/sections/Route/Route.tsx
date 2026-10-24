import type { CSSProperties } from 'react';
import { Icon } from '../../components/Icon/Icon';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { wedding } from '../../content/wedding';
import './Route.css';

const CHART_W = 900;
const CHART_H = 190;
const PAD_X = 56;
const TOP_Y = 34;
const BASE_Y = 152;

export function Route() {
  const { checkpoints } = wedding.route;
  const count = checkpoints.length;

  const points = checkpoints.map((cp, index) => {
    const ratio = count > 1 ? index / (count - 1) : 0.5;
    const x = PAD_X + ratio * (CHART_W - PAD_X * 2);
    const y = BASE_Y - cp.elevation * (BASE_Y - TOP_Y);
    return { x, y, cp };
  });

  const linePath = points
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${BASE_Y} L ${points[0].x.toFixed(1)} ${BASE_Y} Z`;

  return (
    <section id="route" className="section section--tinted route" aria-labelledby="route-heading">
      <span className="stripes route__stripes" aria-hidden="true" />

      <div className="container">
        <SectionHeading
          id="route-heading"
          eyebrow="Profil etapy · Harmonogram"
          title={wedding.route.title}
          lead={wedding.route.lead}
        />

        <div className="route__profile print-frame" data-reveal>
          <div className="route__profile-header">
            <span>Výškový profil · {wedding.dateLabel}</span>
            <span>{checkpoints.length} zastávek</span>
          </div>
          <svg
            className="route__svg"
            viewBox={`0 0 ${CHART_W} ${CHART_H}`}
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <linearGradient id="route-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9a9b56" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#9a9b56" stopOpacity="0.06" />
              </linearGradient>
            </defs>

            <line
              x1={PAD_X}
              y1={BASE_Y}
              x2={CHART_W - PAD_X}
              y2={BASE_Y}
              className="route__baseline"
            />

            <path d={areaPath} fill="url(#route-fill)" />
            <path d={linePath} className="route__line" />

            {points.map(({ x, y, cp }) => (
              <g key={cp.time} className="route__marker">
                <line x1={x} y1={y} x2={x} y2={BASE_Y} className="route__guide" />
                <circle cx={x} cy={y} r="6.5" className="route__dot" />
                <text x={x} y={y - 12} textAnchor="middle" className="route__svg-stage">
                  {cp.stage}
                </text>
                <text x={x} y={BASE_Y + 22} textAnchor="middle" className="route__svg-time">
                  {cp.time}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <ol className="route__list">
          {checkpoints.map((cp, index) => (
            <li
              key={cp.time}
              className={`route__card${cp.elevation === 1 ? ' route__card--summit' : ''}`}
              data-reveal
              style={{ '--reveal-delay': `${index * 80}ms` } as CSSProperties}
            >
              <div className="route__card-top">
                <span className="route__time">{cp.time}</span>
                <span className="route__stage">{cp.stage}</span>
              </div>

              <div className="route__card-body">
                <span className="route__icon">
                  <Icon name={cp.icon} size={22} />
                </span>
                <div>
                  <h3 className="route__title">{cp.title}</h3>
                  <p className="route__desc">{cp.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Route;
