import { wedding } from '../../content/wedding';
import { useCountdown } from '../../hooks/useCountdown';
import './Countdown.css';

function pad(n: number, digits = 2): string {
  return String(n).padStart(digits, '0');
}

export function Countdown() {
  const { days, hours, minutes, seconds, isPast } = useCountdown(wedding.dateISO);

  const units = [
    { label: 'Dní', value: pad(days, 3) },
    { label: 'Hodin', value: pad(hours) },
    { label: 'Minut', value: pad(minutes) },
    { label: 'Sekund', value: pad(seconds) },
  ];

  return (
    <section className="countdown" aria-label="Odpočet do svatby">
      <div className="container countdown__inner" data-reveal>
        <div className="countdown__meta">
          <span className="countdown__badge">Prolog 4. 6. · Grand Départ 5. 6.</span>
          <p className="countdown__title">
            {isPast ? 'Peloton už je na trase!' : 'Do Grand Départ zbývá'}
          </p>
          <p className="countdown__sub">
            {wedding.dateLabel} · {wedding.venue.name}
          </p>
        </div>

        <div className="countdown__computer" role="timer" aria-live="off">
          <div className="countdown__computer-top">
            <span className="countdown__brand">ELEKTROČAS · TESLA KC-87</span>
            <span className="countdown__mode">ČSN · CHRONO</span>
          </div>
          <div className="countdown__lcd">
            {units.map((u, idx) => (
              <div key={u.label} className="countdown__cell">
                <span className="countdown__digits">{u.value}</span>
                <span className="countdown__unit">{u.label}</span>
                {idx < units.length - 1 && (
                  <span className="countdown__sep" aria-hidden="true">
                    :
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Countdown;
