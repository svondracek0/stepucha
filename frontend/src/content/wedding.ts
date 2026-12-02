/**
 * Single source of truth for all wedding content.
 * Edit names, date, venue and RSVP settings here – components read from it.
 */

export type IconName = 'calendar' | 'flag' | 'pin';

export type WeddingContent = {
  couple: { first: string; second: string; initials: string };
  subtitle: string;
  stayTuned: string;
  /** ISO date-time with timezone offset for the top bar countdown */
  dateISO: string;
  countdownLabel: string;
  dateLabel: string;
  venue: {
    name: string;
    address: string;
    mapQuery: string;
  };
  rsvp: {
    deadlineLabel: string;
    lead: string;
    /**
     * Public Google Form URL (`/viewform` or `/viewform?embedded=true`).
     * Can also be provided via `VITE_RSVP_GOOGLE_FORM_URL` in `frontend/.env`.
     * Leave empty while the Google Form is being set up.
     */
    googleFormUrl: string;
    /** Recommended desktop iframe height in pixels */
    iframeHeight: number;
  };
  nav: { id: string; label: string }[];
};

export const wedding: WeddingContent = {
  couple: { first: 'Barbora', second: 'Štěpán', initials: 'B&Š' },
  subtitle: 'Have you heard of Brangelina? Now get ready for Štěpucha!',
  stayTuned: 'Zůstaňte na příjmu!',
  dateISO: '2026-06-05T13:00:00+02:00',
  countdownLabel: 'Grand départ à',
  dateLabel: '4.–5. 6. 2026',

  venue: {
    name: 'Turistické středisko Jalovec',
    address: 'Jalovec 42, 675 21 Číchov',
    mapQuery: 'Turistické středisko Jalovec, Číchov',
  },

  rsvp: {
    deadlineLabel: '30. dubna 2026',
    lead: 'Prosíme o vyplnění dotazníku níže.',
    googleFormUrl: '',
    iframeHeight: 1550,
  },

  nav: [
    { id: 'venue', label: 'Místo' },
    { id: 'rsvp', label: 'Účast' },
  ],
};
