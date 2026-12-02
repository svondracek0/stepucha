import { useState } from 'react';
import { env } from '../../config/env';
import './EnvBadge.css';

/**
 * Subtle floating indicator shown only on non-production ('dev') environments
 * so guests and testers never confuse the develop preview with the live wedding site.
 */
export function EnvBadge() {
  const [dismissed, setDismissed] = useState(false);

  if (!env.isDev || dismissed) {
    return null;
  }

  const branchLabel = env.gitBranch && env.gitBranch !== 'main' ? env.gitBranch : '';

  return (
    <aside
      id="env-badge"
      className="env-badge"
      role="status"
      aria-live="polite"
      aria-label="Vývojové prostředí"
    >
      <span className="env-badge__dot" aria-hidden="true" />
      <span className="env-badge__label">DEV</span>
      {branchLabel && <span className="env-badge__branch">{branchLabel}</span>}
      <button
        id="env-badge-dismiss"
        type="button"
        className="env-badge__dismiss"
        aria-label="Skrýt označení vývojového prostředí"
        onClick={() => setDismissed(true)}
      >
        ×
      </button>
    </aside>
  );
}

export default EnvBadge;
