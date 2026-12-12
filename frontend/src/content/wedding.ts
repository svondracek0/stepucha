/**
 * Single source of truth for all wedding content.
 * Edit names, date, venue and RSVP settings here – components read from it.
 */

export type IconName = 'calendar' | 'flag' | 'pin';

export type PracticalInfoImage = {
  /** Filename inside `frontend/src/assets/practical/` */
  file: string;
  alt: string;
};

export type WeddingContent = {
  couple: { first: string; second: string; initials: string };
  subtitle: string;
  /** ISO date-time with timezone offset for the top bar countdown */
  dateISO: string;
  countdownLabel: string;
  dateLabel: string;
  venue: {
    name: string;
    address: string;
    mapQuery: string;
    coordinates: { lat: number; lng: number };
  };
  practicalInfo: {
    intro: string;
    items: {
      title: string;
      text: string;
      images?: PracticalInfoImage[];
      link?: { href: string; label: string };
    }[];
  };
  rsvp: {
    deadlineLabel: string;
    lead: string;
    confirmationAttending: string;
    confirmationDeclining: string;
  };
  nav: { id: string; label: string }[];
};

export const wedding: WeddingContent = {
  couple: { first: 'Barbora', second: 'Štěpán', initials: 'B&Š' },
  subtitle: 'Brangelina nevyšla, přichází Štěpucha!',
  dateISO: '2027-06-05T13:00:00+02:00',
  countdownLabel: 'Startujeme za',
  dateLabel: '4.–5. 6. 2027',

  venue: {
    name: 'Turistické středisko Jalovec',
    address: 'Jalovec 42, 675 21 Číchov',
    mapQuery: 'Turistické středisko Jalovec, Číchov',
    coordinates: { lat: 49.2748426, lng: 15.7517947 },
  },

  practicalInfo: {
    intro:
      'Naši milí, už se nemůžeme dočkat, až si s Vámi přiťukneme na zdraví. Abychom si den všichni pořádně užili bez zbytečných zmatků, sepsali jsme pro Vás malý svatební tahák.',
    items: [
      {
        title: 'Doprava na obřad',
        text: 'Společný autobus vyráží ve 13:00 od Turistického střediska Jalovec. Po obřadu Vás přiveze zpět na Jalovec, kde to teprve roztočíme. Můžete jet i po vlastní ose, parkovacích míst u kostela je ale omezené množství.',
        images: [
          { file: 'transport.jpeg', alt: 'Společná cesta na obřad' },
          { file: 'transport_2.jpeg', alt: 'Doprava a parkování po vlastní ose' },
        ],
      },
      {
        title: 'Jídlo a občerstvení',
        text: 'Vzhledem k času obřadu si prosím oběd zajistěte po vlastní ose. Před kostelem bude drobné občerstvení, na Jalovci teplá večeře a noční raut.',
        images: [
          { file: 'food_1.jpg', alt: 'Zmrzlinová zastávka na kolech' },
          { file: 'cake_1.jpg', alt: 'Sladká tečka a dort' },
        ],
      },
      {
        title: 'Ubytování',
        text: 'Na Jalovci je dost míst pro každého ve velkých chatkách s povlečenými lůžkovinami. V areálu si můžete postavit stan nebo zaparkovat obytňák na louce.',
        images: [
          { file: 'accomodation_1.jpg', alt: 'Nocleh v areálu' },
          { file: 'accomodation_2.jpg', alt: 'Stanování na louce' },
        ],
      },
      {
        title: 'Svatební dary',
        text: 'Místo věcných darů oceníme finanční příspěvek dle Vašeho uvážení. Radost nám udělá také jakýkoli vzkaz či přání, které si budeme moci schovat na památku.',
        images: [
          { file: 'gift_1.jpg', alt: 'Radost z dárků u stromečku' },
          { file: 'gift_2.jpg', alt: 'Oslava s medailí' },
        ],
      },
      {
        title: 'Páteční přípravy',
        text: 'V pátek budeme chystat prostory, zdobit areál a stěhovat židle. Večer si společně uděláme večeři na grilu a půjdeme spát v rozumnou hodinu. Budeme rádi za pomoc s přípravami. Nocleh v chatkách je zajištěn i z pátku na sobotu.',
        images: [
          { file: 'preps_1.jpg', alt: 'Organizace a přípravy v plném proudu' },
          { file: 'preps_2.jpg', alt: 'Společné večerní grilování' },
        ],
      },
    ],
  },

  rsvp: {
    deadlineLabel: '31. března 2027',
    lead: 'Prosíme o vyplnění dotazníku níže, abychom pro Vás mohli včas zajistit ubytování, jídlo i společný autobus.',
    confirmationAttending:
      'Děkujeme za vyplnění! Vaše startovní číslo v našem svatebním pelotonu je potvrzeno. Těšíme se na Vás na Jalovci!',
    confirmationDeclining:
      'Děkujeme, že jste nám dali vědět. Bude nám líto, že se nepotkáme, ale moc si vážíme zprávy!',
  },

  nav: [
    { id: 'venue', label: 'Místo' },
    { id: 'practical-info', label: 'Praktické informace' },
    { id: 'rsvp', label: 'Účast' },
  ],
};
