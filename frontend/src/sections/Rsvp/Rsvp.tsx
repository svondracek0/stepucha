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
          eyebrow={`Do ${rsvp.deadlineLabel}`}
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
                  <p className="rsvp__loading-text">Načítáme dotazník…</p>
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
            <p className="rsvp__placeholder-text">
              Formulář pro potvrzení účasti zde bude brzy k dispozici.
            </p>
            <div className="rsvp__footer">
              <p className="rsvp__deadline">Termín potvrzení účasti: {rsvp.deadlineLabel}</p>
              {env.isDev && (
                <p className="rsvp__config-hint">
                  Nastavení odkazu: <code>rsvp.googleFormUrl</code> nebo <code>VITE_RSVP_GOOGLE_FORM_URL</code>
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Rsvp;
