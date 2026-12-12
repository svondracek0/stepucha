import { useState, type FormEvent } from 'react';
import { Icon } from '../../components/Icon/Icon';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { env } from '../../config/env';
import { wedding } from '../../content/wedding';
import {
  ACCOMMODATION_OPTIONS,
  COMING_DAY_BEFORE_OPTIONS,
  COMMON_BUS_OPTIONS,
  SPECIAL_DIET_OPTIONS,
  createInitialRsvpValues,
  submitRsvpToSupabase,
  validateRsvpForm,
  type RsvpFieldErrors,
  type RsvpFormValues,
  type SpecialDietChoice,
} from '../../lib/supabaseRsvp';
import './Rsvp.css';

export function Rsvp() {
  const { rsvp } = wedding;
  const [values, setValues] = useState<RsvpFormValues>(createInitialRsvpValues);
  const [fieldErrors, setFieldErrors] = useState<RsvpFieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedAttending, setSubmittedAttending] = useState<boolean | null>(null);

  const isDatabaseConfigured = Boolean(env.supabaseUrl && env.supabaseAnonKey);

  function updateField<K extends keyof RsvpFormValues>(key: K, value: RsvpFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (key in fieldErrors) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof RsvpFieldErrors];
        return next;
      });
    }
    if (submitError) {
      setSubmitError(null);
    }
  }

  function handleAttendingChange(attending: boolean) {
    setValues((prev) => ({ ...prev, attending }));
    if (!attending) {
      setFieldErrors((prev) => ({
        fullName: prev.fullName,
        contact: prev.contact,
      }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  }

  function handleDietToggle(diet: SpecialDietChoice) {
    setValues((prev) => {
      const exists = prev.specialDiets.includes(diet);
      if (diet === 'none') {
        return { ...prev, specialDiets: exists ? [] : ['none'] };
      }
      const withoutNone = prev.specialDiets.filter((item) => item !== 'none');
      const next = exists
        ? withoutNone.filter((item) => item !== diet)
        : [...withoutNone, diet];
      return { ...prev, specialDiets: next };
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors = validateRsvpForm(values);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitError('Zkontrolujte prosím zvýrazněná povinná pole.');
      return;
    }

    setFieldErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      await submitRsvpToSupabase(values, {
        supabaseUrl: env.supabaseUrl,
        supabaseAnonKey: env.supabaseAnonKey,
        appEnv: env.appEnv,
      });
      setSubmittedAttending(values.attending);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Odeslání se nepodařilo. Zkuste to prosím za chvíli znovu.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleReset() {
    setValues(createInitialRsvpValues());
    setFieldErrors({});
    setSubmitError(null);
    setSubmittedAttending(null);
  }

  return (
    <section id="rsvp" className="section rsvp" aria-labelledby="rsvp-heading">
      <span className="stripes rsvp__stripes" aria-hidden="true" />

      <div className="container rsvp__container">
        <SectionHeading
          id="rsvp-heading"
          eyebrow={`Do ${rsvp.deadlineLabel}`}
          title="Potvrzení účasti"
          lead={rsvp.lead}
        />

        {submittedAttending !== null ? (
          <div
            className="rsvp__card print-frame rsvp__success"
            role="status"
            aria-live="polite"
            data-reveal
          >
            <span className="rsvp__success-icon" aria-hidden="true">
              <Icon name="flag" size={24} />
            </span>
            <h3 className="rsvp__success-title">
              {submittedAttending ? 'Těšíme se na Vás!' : 'Děkujeme za zprávu'}
            </h3>
            <p className="rsvp__success-text">
              {submittedAttending ? rsvp.confirmationAttending : rsvp.confirmationDeclining}
            </p>
            <button
              id="rsvp-reset"
              type="button"
              className="btn btn--ghost rsvp__reset-btn"
              onClick={handleReset}
            >
              Vyplnit další odpověď
            </button>
          </div>
        ) : (
          <form
            id="rsvp-form"
            className="rsvp__card print-frame rsvp__form"
            onSubmit={handleSubmit}
            noValidate
            data-reveal
          >
            {/* Hidden anti-spam honeypot */}
            <div className="rsvp__honeypot" aria-hidden="true">
              <label htmlFor="rsvp-website">Web</label>
              <input
                id="rsvp-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={(e) => updateField('website', e.target.value)}
              />
            </div>

            {/* Attendance toggle */}
            <fieldset className="rsvp__fieldset">
              <legend className="rsvp__legend">Dorazíte na naši svatbu?</legend>
              <div className="rsvp__toggle-grid">
                <label
                  className={`rsvp__choice rsvp__choice--pill${values.attending ? ' is-selected' : ''}`}
                  htmlFor="rsvp-attending-yes"
                >
                  <input
                    id="rsvp-attending-yes"
                    className="rsvp__choice-input"
                    type="radio"
                    name="attending"
                    checked={values.attending}
                    onChange={() => handleAttendingChange(true)}
                  />
                  <span>Ano, dorazím</span>
                </label>

                <label
                  className={`rsvp__choice rsvp__choice--pill${!values.attending ? ' is-selected' : ''}`}
                  htmlFor="rsvp-attending-no"
                >
                  <input
                    id="rsvp-attending-no"
                    className="rsvp__choice-input"
                    type="radio"
                    name="attending"
                    checked={!values.attending}
                    onChange={() => handleAttendingChange(false)}
                  />
                  <span>Bohužel nedorazím</span>
                </label>
              </div>
            </fieldset>

            {/* Name & contact */}
            <div className="rsvp__row">
              <div className="rsvp__field">
                <label className="rsvp__label" htmlFor="rsvp-full-name">
                  Jméno a příjmení&nbsp;<span className="rsvp__req" aria-hidden="true">*</span>
                </label>
                <p id="rsvp-full-name-help" className="rsvp__help">
                  Pokud vyplňujete za pár nebo rodinu, můžete uvést i jména doprovodu.
                </p>
                <input
                  id="rsvp-full-name"
                  className={`rsvp__input${fieldErrors.fullName ? ' is-invalid' : ''}`}
                  type="text"
                  name="fullName"
                  autoComplete="name"
                  required
                  maxLength={200}
                  placeholder="Např. Jan a Jana Novákovi"
                  value={values.fullName}
                  aria-invalid={Boolean(fieldErrors.fullName)}
                  aria-describedby={
                    fieldErrors.fullName ? 'rsvp-full-name-help rsvp-full-name-error' : 'rsvp-full-name-help'
                  }
                  onChange={(e) => updateField('fullName', e.target.value)}
                />
                {fieldErrors.fullName && (
                  <p id="rsvp-full-name-error" className="rsvp__error" role="alert">
                    {fieldErrors.fullName}
                  </p>
                )}
              </div>

              <div className="rsvp__field">
                <label className="rsvp__label" htmlFor="rsvp-contact">
                  Telefon (WhatsApp) a/nebo e-mail&nbsp;<span className="rsvp__req" aria-hidden="true">*</span>
                </label>
                <p id="rsvp-contact-help" className="rsvp__help">
                  Pro WhatsApp skupinu a důležité organizační novinky před svatbou.
                </p>
                <input
                  id="rsvp-contact"
                  className={`rsvp__input${fieldErrors.contact ? ' is-invalid' : ''}`}
                  type="text"
                  name="contact"
                  autoComplete="email"
                  required
                  maxLength={200}
                  placeholder="+420 777 123 456, jmeno@example.cz"
                  value={values.contact}
                  aria-invalid={Boolean(fieldErrors.contact)}
                  aria-describedby={
                    fieldErrors.contact ? 'rsvp-contact-help rsvp-contact-error' : 'rsvp-contact-help'
                  }
                  onChange={(e) => updateField('contact', e.target.value)}
                />
                {fieldErrors.contact && (
                  <p id="rsvp-contact-error" className="rsvp__error" role="alert">
                    {fieldErrors.contact}
                  </p>
                )}
              </div>
            </div>

            {values.attending && (
              <>
                {/* Number of additional guests */}
                <div className="rsvp__field rsvp__field--compact">
                  <label className="rsvp__label" htmlFor="rsvp-guests-count">
                    Počet hostů, které berete s sebou&nbsp;<span className="rsvp__req" aria-hidden="true">*</span>
                  </label>
                  <p id="rsvp-guests-count-help" className="rsvp__help">
                    Kolik dalších osob dorazí s Vámi (partner/ka, děti apod.)? Zadejte 0, pokud přijedete sami.
                  </p>
                  <input
                    id="rsvp-guests-count"
                    className={`rsvp__input rsvp__input--number${fieldErrors.guestsCount ? ' is-invalid' : ''}`}
                    type="number"
                    name="guestsCount"
                    inputMode="numeric"
                    min={0}
                    max={20}
                    step={1}
                    required
                    value={values.guestsCount}
                    aria-invalid={Boolean(fieldErrors.guestsCount)}
                    aria-describedby={
                      fieldErrors.guestsCount
                        ? 'rsvp-guests-count-help rsvp-guests-count-error'
                        : 'rsvp-guests-count-help'
                    }
                    onChange={(e) => updateField('guestsCount', e.target.value)}
                  />
                  {fieldErrors.guestsCount && (
                    <p id="rsvp-guests-count-error" className="rsvp__error" role="alert">
                      {fieldErrors.guestsCount}
                    </p>
                  )}
                </div>

                {/* Coming day before (Fri 4. 6. 2027) */}
                <fieldset
                  className="rsvp__fieldset"
                  aria-describedby={fieldErrors.comingDayBefore ? 'rsvp-day-before-error' : undefined}
                >
                  <legend className="rsvp__legend">
                    Dorazíte už v pátek 4. 6. 2027 na přípravy a večerní grilování?&nbsp;
                    <span className="rsvp__req" aria-hidden="true">*</span>
                  </legend>
                  <p className="rsvp__help">
                    V pátek chystáme areál a večer společně grilujeme. Nocleh v chatkách je zajištěn i z pátku na sobotu.
                  </p>
                  <div className="rsvp__options">
                    {COMING_DAY_BEFORE_OPTIONS.map((option) => {
                      const inputId = `rsvp-coming-day-before-${option.value}`;
                      const selected = values.comingDayBefore === option.value;
                      return (
                        <label
                          key={option.value}
                          htmlFor={inputId}
                          className={`rsvp__choice${selected ? ' is-selected' : ''}`}
                        >
                          <input
                            id={inputId}
                            className="rsvp__choice-input"
                            type="radio"
                            name="comingDayBefore"
                            value={option.value}
                            checked={selected}
                            onChange={() => updateField('comingDayBefore', option.value)}
                          />
                          <span>{option.label}</span>
                        </label>
                      );
                    })}
                  </div>
                  {fieldErrors.comingDayBefore && (
                    <p id="rsvp-day-before-error" className="rsvp__error" role="alert">
                      {fieldErrors.comingDayBefore}
                    </p>
                  )}
                </fieldset>

                {/* Accommodation */}
                <fieldset
                  className="rsvp__fieldset"
                  aria-describedby={fieldErrors.accommodation ? 'rsvp-accommodation-error' : undefined}
                >
                  <legend className="rsvp__legend">
                    Ubytování na Jalovci nebo vlastní?&nbsp;<span className="rsvp__req" aria-hidden="true">*</span>
                  </legend>
                  <p className="rsvp__help">
                    Přímo v areálu jsou chatky s povlečenými lůžkovinami i louka pro vlastní stany a obytňáky.
                  </p>
                  <div className="rsvp__options">
                    {ACCOMMODATION_OPTIONS.map((option) => {
                      const inputId = `rsvp-accommodation-${option.value}`;
                      const selected = values.accommodation === option.value;
                      return (
                        <label
                          key={option.value}
                          htmlFor={inputId}
                          className={`rsvp__choice${selected ? ' is-selected' : ''}`}
                        >
                          <input
                            id={inputId}
                            className="rsvp__choice-input"
                            type="radio"
                            name="accommodation"
                            value={option.value}
                            checked={selected}
                            onChange={() => updateField('accommodation', option.value)}
                          />
                          <span>{option.label}</span>
                        </label>
                      );
                    })}
                  </div>
                  {fieldErrors.accommodation && (
                    <p id="rsvp-accommodation-error" className="rsvp__error" role="alert">
                      {fieldErrors.accommodation}
                    </p>
                  )}
                </fieldset>

                {/* Common bus */}
                <fieldset
                  className="rsvp__fieldset"
                  aria-describedby={fieldErrors.commonBus ? 'rsvp-bus-error' : undefined}
                >
                  <legend className="rsvp__legend">
                    Máte zájem o společnou autobusovou dopravu?&nbsp;
                    <span className="rsvp__req" aria-hidden="true">*</span>
                  </legend>
                  <p className="rsvp__help">
                    Společný autobus vyráží ve 13:00 od Turistického střediska Jalovec na obřad a po obřadu zpět.
                  </p>
                  <div className="rsvp__options">
                    {COMMON_BUS_OPTIONS.map((option) => {
                      const inputId = `rsvp-bus-${option.value}`;
                      const selected = values.commonBus === option.value;
                      return (
                        <label
                          key={option.value}
                          htmlFor={inputId}
                          className={`rsvp__choice${selected ? ' is-selected' : ''}`}
                        >
                          <input
                            id={inputId}
                            className="rsvp__choice-input"
                            type="radio"
                            name="commonBus"
                            value={option.value}
                            checked={selected}
                            onChange={() => updateField('commonBus', option.value)}
                          />
                          <span>{option.label}</span>
                        </label>
                      );
                    })}
                  </div>
                  {fieldErrors.commonBus && (
                    <p id="rsvp-bus-error" className="rsvp__error" role="alert">
                      {fieldErrors.commonBus}
                    </p>
                  )}
                  <div className="rsvp__sub-field">
                    <label className="rsvp__sub-label" htmlFor="rsvp-bus-note">
                      Poznámka k dopravě (nepovinné)
                    </label>
                    <input
                      id="rsvp-bus-note"
                      className="rsvp__input"
                      type="text"
                      name="commonBusNote"
                      maxLength={300}
                      placeholder="Např. místo nástupu, kolik míst potřebujete v autobusu…"
                      value={values.commonBusNote}
                      onChange={(e) => updateField('commonBusNote', e.target.value)}
                    />
                  </div>
                </fieldset>

                {/* Special diets */}
                <fieldset className="rsvp__fieldset">
                  <legend className="rsvp__legend">Speciální diety a potravinové alergie</legend>
                  <p className="rsvp__help">
                    Zaškrtněte vše, co platí pro Vás či Váš doprovod (nepovinné).
                  </p>
                  <div className="rsvp__diet-grid">
                    {SPECIAL_DIET_OPTIONS.map((option) => {
                      const inputId = `rsvp-diet-${option.value}`;
                      const checked = values.specialDiets.includes(option.value);
                      return (
                        <label
                          key={option.value}
                          htmlFor={inputId}
                          className={`rsvp__choice rsvp__choice--check${checked ? ' is-selected' : ''}`}
                        >
                          <input
                            id={inputId}
                            className="rsvp__choice-input"
                            type="checkbox"
                            name="specialDiets"
                            value={option.value}
                            checked={checked}
                            onChange={() => handleDietToggle(option.value)}
                          />
                          <span>{option.label}</span>
                        </label>
                      );
                    })}
                  </div>
                  <div className="rsvp__sub-field">
                    <label className="rsvp__sub-label" htmlFor="rsvp-diet-other">
                      Jiné alergie nebo upřesnění počtu porcí (nepovinné)
                    </label>
                    <input
                      id="rsvp-diet-other"
                      className="rsvp__input"
                      type="text"
                      name="specialDietsOther"
                      maxLength={300}
                      placeholder="Např. alergie na ořechy, 1× vegetariánská porce…"
                      value={values.specialDietsOther}
                      onChange={(e) => updateField('specialDietsOther', e.target.value)}
                    />
                  </div>
                </fieldset>
              </>
            )}

            {/* Special requirements / message */}
            <div className="rsvp__field">
              <label className="rsvp__label" htmlFor="rsvp-requirements">
                {values.attending ? 'Speciální požadavky nebo vzkaz' : 'Vzkaz pro nás (nepovinné)'}
              </label>
              <p id="rsvp-requirements-help" className="rsvp__help">
                {values.attending
                  ? 'Cokoliv dalšího, na co bychom měli myslet – dětská postýlka, místo na kolo, hudební přání apod. (nepovinné).'
                  : 'Chcete nám zanechat krátkou zprávu nebo přání?'}
              </p>
              <textarea
                id="rsvp-requirements"
                className="rsvp__textarea"
                name="specialRequirements"
                rows={3}
                maxLength={1000}
                placeholder={
                  values.attending
                    ? 'Napište nám cokoliv důležitého…'
                    : 'Moc na vás budeme myslet…'
                }
                value={values.specialRequirements}
                aria-describedby="rsvp-requirements-help"
                onChange={(e) => updateField('specialRequirements', e.target.value)}
              />
            </div>

            {submitError && (
              <div className="rsvp__alert" role="alert">
                {submitError}
              </div>
            )}

            <div className="rsvp__submit-row">
              <button
                id="rsvp-submit"
                type="submit"
                className="btn btn--primary rsvp__submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? 'Odesíláme…'
                  : values.attending
                    ? 'Odeslat potvrzení účasti'
                    : 'Odeslat odpověď'}
              </button>
              <p className="rsvp__deadline">Prosíme o vyplnění do {rsvp.deadlineLabel}</p>
            </div>

            {env.isDev && !isDatabaseConfigured && (
              <div className="rsvp__footer">
                <p className="rsvp__config-hint">
                  DEV: Nastavte <code>VITE_SUPABASE_ANON_KEY</code> v <code>frontend/.env</code> pro odesílání do{' '}
                  <code>{env.supabaseUrl}</code>.
                </p>
              </div>
            )}
          </form>
        )}
      </div>
    </section>
  );
}

export default Rsvp;
