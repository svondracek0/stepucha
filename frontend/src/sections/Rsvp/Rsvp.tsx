import { useState, type FormEvent } from 'react';
import { Icon } from '../../components/Icon/Icon';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { wedding } from '../../content/wedding';
import './Rsvp.css';

type Attendance = 'yes' | 'no';

function formatRiders(n: number): string {
  if (n === 1) return '1 jezdec';
  if (n >= 2 && n <= 4) return `${n} jezdci`;
  return `${n} jezdců`;
}

export function Rsvp() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [attending, setAttending] = useState<Attendance>('yes');
  const [guests, setGuests] = useState(1);
  const [dietary, setDietary] = useState('');
  const [song, setSong] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const guestOptions = Array.from({ length: wedding.rsvp.maxGuests }, (_, i) => i + 1);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO(backend): POST RSVP payload to the backend API once available.
    setSubmitted(true);
  };

  return (
    <section id="rsvp" className="section rsvp" aria-labelledby="rsvp-heading">
      <span className="stripes rsvp__stripes" aria-hidden="true" />

      <div className="container rsvp__container">
        <SectionHeading
          id="rsvp-heading"
          eyebrow={`Startovní lístek · Do ${wedding.rsvp.deadlineLabel}`}
          title="Potvrzení účasti"
          lead={wedding.rsvp.lead}
        />

        {submitted ? (
          <div className="rsvp__card print-frame rsvp__confirmation" role="status" aria-live="polite">
            <span className="rsvp__confirmation-icon">
              <Icon name="flag" size={26} />
            </span>
            <h3 className="rsvp__confirmation-title">
              {attending === 'yes' ? 'Startovní číslo přiděleno!' : 'Budeme na vás myslet v pelotonu!'}
            </h3>
            <p className="rsvp__confirmation-text">
              Děkujeme, <strong>{name}</strong>. Váš startovní lístek byl potvrzen
              {attending === 'yes' ? ` (${formatRiders(guests)})` : ''}.
            </p>
            <button
              id="rsvp-edit-button"
              type="button"
              className="btn btn--ghost"
              onClick={() => setSubmitted(false)}
            >
              Upravit startovní lístek
            </button>
          </div>
        ) : (
          <form id="rsvp-form" className="rsvp__card print-frame rsvp__form" onSubmit={handleSubmit} data-reveal>
            <div className="rsvp__row">
              <div className="rsvp__field">
                <label htmlFor="rsvp-name" className="rsvp__label">
                  Jméno a příjmení *
                </label>
                <input
                  id="rsvp-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Barbora a Štěpán"
                  className="rsvp__input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="rsvp__field">
                <label htmlFor="rsvp-email" className="rsvp__label">
                  E-mail *
                </label>
                <input
                  id="rsvp-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="zavodnik@example.cz"
                  className="rsvp__input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <fieldset className="rsvp__fieldset">
              <legend className="rsvp__label">Postavíte se s námi na start? *</legend>
              <div className="rsvp__choices">
                <label
                  htmlFor="rsvp-attending-yes"
                  className={`rsvp__choice${attending === 'yes' ? ' is-selected' : ''}`}
                >
                  <input
                    id="rsvp-attending-yes"
                    type="radio"
                    name="attending"
                    value="yes"
                    checked={attending === 'yes'}
                    onChange={() => setAttending('yes')}
                  />
                  <span>Ano! Jedu s pelotonem</span>
                </label>

                <label
                  htmlFor="rsvp-attending-no"
                  className={`rsvp__choice${attending === 'no' ? ' is-selected' : ''}`}
                >
                  <input
                    id="rsvp-attending-no"
                    type="radio"
                    name="attending"
                    value="no"
                    checked={attending === 'no'}
                    onChange={() => setAttending('no')}
                  />
                  <span>Bohužel to nevyjde, fandím na dálku</span>
                </label>
              </div>
            </fieldset>

            {attending === 'yes' && (
              <>
                <div className="rsvp__row">
                  <div className="rsvp__field">
                    <label htmlFor="rsvp-guests" className="rsvp__label">
                      Počet jezdců
                    </label>
                    <select
                      id="rsvp-guests"
                      name="guests"
                      className="rsvp__input"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                    >
                      {guestOptions.map((n) => (
                        <option key={n} value={n}>
                          {formatRiders(n)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="rsvp__field">
                    <label htmlFor="rsvp-song" className="rsvp__label">
                      Písnička na gramofon nebo k táboráku
                    </label>
                    <input
                      id="rsvp-song"
                      name="song"
                      type="text"
                      placeholder="Olympic – Dynamit / Bratři Ebenové"
                      className="rsvp__input"
                      value={song}
                      onChange={(e) => setSong(e.target.value)}
                    />
                  </div>
                </div>

                <div className="rsvp__field">
                  <label htmlFor="rsvp-dietary" className="rsvp__label">
                    Stravovací omezení / alergie
                  </label>
                  <input
                    id="rsvp-dietary"
                    name="dietary"
                    type="text"
                    placeholder="Vegetarián, bez lepku, …"
                    className="rsvp__input"
                    value={dietary}
                    onChange={(e) => setDietary(e.target.value)}
                  />
                </div>
              </>
            )}

            <div className="rsvp__field">
              <label htmlFor="rsvp-notes" className="rsvp__label">
                Vzkaz pro organizační výbor
              </label>
              <textarea
                id="rsvp-notes"
                name="notes"
                rows={3}
                placeholder="Dorazíme už 4. 6. na Prolog, budeme spát v chatce na Jalovci, …"
                className="rsvp__input rsvp__textarea"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="rsvp__footer">
              <p className="rsvp__deadline">Prosíme o potvrzení účasti do {wedding.rsvp.deadlineLabel}</p>
              <button id="rsvp-submit" type="submit" className="btn btn--primary">
                Potvrdit a odeslat
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

export default Rsvp;
