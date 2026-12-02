import { useState } from 'react';
import { Icon } from '../../components/Icon/Icon';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { env } from '../../config/env';
import { wedding } from '../../content/wedding';
import './Rsvp.css';

type ResolvedFormUrls = {
  embedUrl: string;
  directUrl: string;
};

function resolveGoogleFormUrls(rawUrl: string): ResolvedFormUrls | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }

    const embed = new URL(parsed.toString());
    embed.searchParams.delete('usp');
    embed.searchParams.set('embedded', 'true');

    const direct = new URL(parsed.toString());
    direct.searchParams.delete('embedded');

    return {
      embedUrl: embed.toString(),
      directUrl: direct.toString(),
    };
  } catch {
    return null;
  }
}

export function Rsvp() {
  const { rsvp } = wedding;
  const configuredUrl = env.rsvpGoogleFormUrl || rsvp.googleFormUrl;
  const formUrls = resolveGoogleFormUrls(configuredUrl);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  return (
    <section id="rsvp" className="section rsvp" aria-labelledby="rsvp-heading">
      <span className="stripes rsvp__stripes" aria-hidden="true" />

      <div className="container rsvp__container">
        <SectionHeading
          id="rsvp-heading"
          eyebrow={`Startovní lístek · Do ${rsvp.deadlineLabel}`}
          title="Potvrzení účasti"
          lead={rsvp.lead}
        />

        {formUrls ? (
          <div className="rsvp__card print-frame rsvp__embed-card" data-reveal>
            <div className="rsvp__toolbar">
              <p className="rsvp__deadline">Prosíme o vyplnění do {rsvp.deadlineLabel}</p>
              <a
                id="rsvp-open-external"
                className="btn btn--ghost rsvp__external-btn"
                href={formUrls.directUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Otevřít v novém okně
              </a>
            </div>

            <div
              className={`rsvp__frame-wrap${iframeLoaded ? ' is-loaded' : ''}`}
              aria-busy={!iframeLoaded}
            >
              {!iframeLoaded && (
                <div className="rsvp__loading" role="status" aria-live="polite">
                  <span className="rsvp__loading-icon">
                    <Icon name="flag" size={22} />
                  </span>
                  <p className="rsvp__loading-text">Načítáme svatební dotazník…</p>
                </div>
              )}

              <iframe
                id="rsvp-google-form"
                className="rsvp__iframe"
                title="Svatební dotazník – potvrzení účasti"
                src={formUrls.embedUrl}
                height={rsvp.iframeHeight}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                onLoad={() => setIframeLoaded(true)}
              >
                Načítání formuláře…
              </iframe>
            </div>

            <div className="rsvp__footer">
              <p className="rsvp__fallback-note">
                Nezobrazuje se formulář správně?{' '}
                <a
                  id="rsvp-open-external-footer"
                  className="rsvp__fallback-link"
                  href={formUrls.directUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Otevřete jej přímo v Google Formulářích
                </a>
                .
              </p>
            </div>
          </div>
        ) : (
          <div className="rsvp__card print-frame rsvp__placeholder" data-reveal>
            <div className="rsvp__placeholder-header">
              <span className="rsvp__placeholder-icon">
                <Icon name="flag" size={24} />
              </span>
              <div className="rsvp__placeholder-intro">
                <h3 className="rsvp__placeholder-title">Svatební Google Formulář připraven k propojení</h3>
                <p className="rsvp__placeholder-text">
                  Jakmile dotazník spustíte přes připravený skript a doplníte jeho odkaz do konfigurace,
                  zobrazí se zde přímo vložený formulář s těmito otázkami:
                </p>
              </div>
            </div>

            <ol className="rsvp__question-list">
              {rsvp.questions.map((question, index) => (
                <li key={question.id} className="rsvp__question-item">
                  <span className="rsvp__question-index" aria-hidden="true">
                    {String.fromCharCode(97 + index)})
                  </span>
                  <div className="rsvp__question-body">
                    <p className="rsvp__question-label">{question.label}</p>
                    <p className="rsvp__question-desc">{question.description}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="rsvp__footer">
              <p className="rsvp__deadline">Termín potvrzení účasti: {rsvp.deadlineLabel}</p>
              <p className="rsvp__config-hint">
                Nastavení odkazu: <code>rsvp.googleFormUrl</code> nebo <code>VITE_RSVP_GOOGLE_FORM_URL</code>
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Rsvp;
