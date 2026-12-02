import { wedding } from '../../content/wedding';
import { useCountdown } from '../../hooks/useCountdown';
import './CountdownBar.css';

function pad(value: number, digits = 2): string {
  return String(value).padStart(digits, '0');
}

export function CountdownBar() {
  const { days, hours, minutes, seconds } = useCountdown(wedding.dateISO);

  const units = [
    { value: String(days), suffix: 'd' },
    { value: pad(hours), suffix: 'h' },
    { value: pad(minutes), suffix: 'm' },
    { value: pad(seconds), suffix: 's' },
  ];

  return (
    <div id="tdf-countdown-bar" className="tdf-bar" aria-label={wedding.countdownLabel}>
      <div className="container tdf-bar__inner">
        <span className="tdf-bar__brand">
          <svg
            className="tdf-bar__wheel"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
            focusable="false"
          >
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="2" fill="currentColor" />
            <path d="M12 3v7M12 14v7M3 12h7M14 12h7M5.6 5.6l5 5M13.4 13.4l5 5M18.4 5.6l-5 5M10.6 13.4l-5 5" />
          </svg>
          <span className="tdf-bar__label">{wedding.countdownLabel}</span>
        </span>

        <div className="tdf-bar__chrono" role="timer" aria-live="off">
          {units.map((unit, index) => (
            <span key={unit.suffix} className="tdf-bar__unit">
              <span className="tdf-bar__digits">{unit.value}</span>
              <span className="tdf-bar__suffix">{unit.suffix}</span>
              {index < units.length - 1 && (
                <span className="tdf-bar__sep" aria-hidden="true">
                  :
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CountdownBar;
