/**
 * Single source of truth for all wedding content.
 * Edit names, date, venue, schedule and texts here – components read from it.
 */

export type IconName = 'bike' | 'rings' | 'glass' | 'dinner' | 'music' | 'moon' | 'flag' | 'pin' | 'car' | 'bed' | 'shirt';

export type Checkpoint = {
  time: string;
  /** Cycling-themed label, e.g. "Prolog · 4. 6." or "Grand Départ · 5. 6." */
  stage: string;
  title: string;
  description: string;
  icon: IconName;
  /** Relative height on the elevation profile, 0 (valley) – 1 (summit) */
  elevation: number;
};

export type InfoCard = {
  icon: IconName;
  title: string;
  text: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type RsvpQuestion = {
  id: string;
  label: string;
  description: string;
};

export type WeddingContent = {
  couple: { first: string; second: string; initials: string };
  /** ISO date-time with timezone offset of the Grand Départ ceremony */
  dateISO: string;
  dateLabel: string;
  tagline: string;
  location: { region: string; country: string };
  story: { title: string; paragraphs: string[]; stats: Stat[] };
  route: { title: string; lead: string; checkpoints: Checkpoint[] };
  venue: {
    name: string;
    address: string;
    mapQuery: string;
    description: string;
    info: InfoCard[];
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
    /** Overview of attendee questions collected in the Google Form */
    questions: RsvpQuestion[];
  };
  nav: { id: string; label: string }[];
};

export const wedding: WeddingContent = {
  couple: { first: 'Barbora', second: 'Štěpán', initials: 'B&Š' },
  dateISO: '2026-06-05T13:00:00+02:00',
  dateLabel: 'Prolog 4. 6. · Grand Départ 5. 6. 2026',
  tagline: 'Po modré turistické značce až na Jalovec – dvě kola do kopce a jeden společný tandem z kopce.',
  location: { region: 'Turistické středisko Jalovec · Vysočina', country: 'Česká republika' },

  story: {
    title: 'Naše dosavadní jízda',
    paragraphs: [
      'Všechno to začalo píchnutou duší na lesní pěšině a setkáním s někým, kdo měl v brašně náhradní lepení a pumpičku. O jednu záplatu později už jsme šlapali stejným směrem – a od té doby jsme vlastně nezastavili.',
      'Společně jsme projeli stovky kilometrů po lesních cestách a modrých turistických značkách, dělili se o čaj z termosky a tatranky na vyhlídkách a zjistili, že ty nejkrásnější rozhledy čekají vždycky až na vrcholu stoupání.',
      'Teď měníme dvě samostatná kola za jeden společný tandem. Už 4. června rozjedeme na modré turistické značce v Turistickém středisku Jalovec neformální Prolog a 5. června 2026 odstartujeme hlavní etapu – náš Grand Départ.',
    ],
    stats: [
      { value: '4. 6.', label: 'Prolog na Jalovci' },
      { value: '5. 6.', label: 'Grand Départ' },
      { value: '2 → 1', label: 'Dvě kola v jeden tandem' },
      { value: '∞', label: 'Společných kilometrů před námi' },
    ],
  },

  route: {
    title: 'Itinerář svatební etapy',
    lead: 'Začínáme už 4. 6. podvečerním Prologem v Turistickém středisku Jalovec. Hlavní svatební etapa – Grand Départ – startuje 5. 6. 2026.',
    checkpoints: [
      {
        time: '4. 6. · 17:00',
        stage: 'Prolog',
        title: 'Příjezd na Jalovec & zahřívací večer',
        description: 'Ubytování v chatkách a pokojích Turistického střediska Jalovec, neformální uvítání, naražení prvního sudu a večerní posezení u ohně.',
        icon: 'flag',
        elevation: 0.15,
      },
      {
        time: '5. 6. · 11:30',
        stage: 'Prezentace',
        title: 'Sraz jezdců před Grand Départ',
        description: 'Příjezd dalších hostů na Jalovec, převzetí startovních čísel a osvěžení čepovanou Kofolou či domácí limonádou.',
        icon: 'bike',
        elevation: 0.28,
      },
      {
        time: '5. 6. · 13:00',
        stage: 'Grand Départ',
        title: 'Svatební obřad pod širým nebem',
        description: 'Hlavní startovní praporek klesá v areálu Jalovce. Kapesníčky s sebou, doporučujeme obuv vhodnou do trávy.',
        icon: 'rings',
        elevation: 0.55,
      },
      {
        time: '5. 6. · 14:30',
        stage: 'Rychlostní prémie',
        title: 'Přípitek a společné focení',
        description: 'Slavnostní přípitek, gratulace novomanželům a velká památeční fotografie celého pelotonu na Jalovci.',
        icon: 'glass',
        elevation: 0.42,
      },
      {
        time: '5. 6. · 16:00',
        stage: 'Bufet · Občerstvení',
        title: 'Svatební hostina',
        description: 'Společná hostina v jídelně a na terase střediska Jalovec, svatební koláčky a krátké zdravice sportovních ředitelů.',
        icon: 'dinner',
        elevation: 0.72,
      },
      {
        time: '5. 6. · 19:00',
        stage: 'Horská prémie',
        title: 'První tanec a krájení dortu',
        description: 'Vrchol naší etapy – první novomanželský tanec následovaný rozkrojením svatebního dortu.',
        icon: 'music',
        elevation: 1,
      },
      {
        time: '5. 6. · 21:00',
        stage: 'Táborák · Cíl',
        title: 'Táborák a večerní veselí',
        description: 'Kytary u táboráku v lesním areálu Jalovce, oblíbené desky a tanec pod hvězdnou oblohou.',
        icon: 'moon',
        elevation: 0.78,
      },
    ],
  },

  venue: {
    name: 'Turistické středisko Jalovec',
    address: 'Jalovec 42, 675 21 Číchov',
    mapQuery: 'Turistické středisko Jalovec, Číchov',
    description:
      'Turistické a rekreační středisko Jalovec v Číchově leží přímo na modré turistické značce v lesích Českomoravské vrchoviny nedaleko řeky Jihlavy – naše základna pro Prolog 4. 6. i Grand Départ 5. 6. 2026.',
    info: [
      {
        icon: 'bike',
        title: 'Na kole a po modré',
        text: 'Areál leží přímo na modré turistické značce a u cyklostezky údolím řeky Jihlavy. Stojany na kola i pumpička budou na Jalovci připraveny.',
      },
      {
        icon: 'car',
        title: 'Autem či vlakem',
        text: 'Parkování je možné přímo v areálu střediska Jalovec (Číchov), případně přijeďte vlakem do zastávky Číchov či Bransouze a dojděte k nám po modré značce.',
      },
      {
        icon: 'bed',
        title: 'Ubytování na Jalovci',
        text: 'Spát se bude přímo v pokojích hlavní budovy a dřevěných chatkách v Turistickém středisku Jalovec (už od Prologu 4. 6.), případně ve vlastním stanu.',
      },
      {
        icon: 'shirt',
        title: 'Co na sebe',
        text: 'Na Prolog 4. 6. táborová pohoda, na Grand Départ 5. 6. slavnostní, pohodlné oblečení v přírodním či jemně retro duchu bez jehlových podpatků.',
      },
    ],
  },

  rsvp: {
    deadlineLabel: '30. dubna 2026',
    lead: 'Dejte nám prosím vědět přes formulář níže, zda dorazíte už 4. 6. na Prolog, nebo 5. 6. na samotný Grand Départ v Turistickém středisku Jalovec.',
    googleFormUrl: '',
    iframeHeight: 1550,
    questions: [
      {
        id: 'name',
        label: 'Jméno a příjmení',
        description: 'Vaše jméno (případně jména spolucestujících).',
      },
      {
        id: 'guests',
        label: 'Počet doprovodu',
        description: 'Kolik dalších hostů berete s sebou (0 = dorazíte sami).',
      },
      {
        id: 'requirements',
        label: 'Speciální požadavky',
        description: 'Bezbariérový přístup, dětská postýlka, místo na kolo či další poznámky.',
      },
      {
        id: 'day-before',
        label: 'Příjezd už den předem (4. 6.)',
        description: 'Zda se k nám přidáte už ve čtvrtek na podvečerní Prolog.',
      },
      {
        id: 'accommodation',
        label: 'Vlastní ubytování / nocleh na Jalovci',
        description: 'Vlastní ubytování mimo areál, pokoj či chatka na Jalovci, nebo stan.',
      },
      {
        id: 'diets',
        label: 'Speciální diety a alergie',
        description: 'Vegetariánská, veganská, bezlepková, bez laktózy nebo jiné alergie.',
      },
      {
        id: 'contact',
        label: 'Telefon (WhatsApp) / e-mail',
        description: 'Kontakt pro svatební newsletter a organizační WhatsApp skupinu.',
      },
      {
        id: 'bus',
        label: 'Společná autobusová doprava',
        description: 'Zájem o společný autobus (tam, zpět, oba směry nebo vlastní doprava).',
      },
    ],
  },

  nav: [
    { id: 'story', label: 'Příběh' },
    { id: 'route', label: 'Harmonogram' },
    { id: 'venue', label: 'Jalovec' },
    { id: 'rsvp', label: 'Účast' },
  ],
};
