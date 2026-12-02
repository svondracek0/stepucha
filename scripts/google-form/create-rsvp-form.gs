/**
 * Google Apps Script – creates the Czech wedding RSVP Google Form
 * for Barbora & Štěpán (Turistické středisko Jalovec, 4.–5. 6. 2026)
 * and links a Google Sheet for responses.
 *
 * How to run:
 *   1. Open https://script.google.com and click "New project".
 *   2. Paste this entire file into Code.gs and save.
 *   3. Select `createWeddingRsvpForm` in the toolbar and click "Run".
 *   4. Authorize Google Forms & Google Sheets access when prompted.
 *   5. Copy the printed "Embed URL" into `frontend/src/content/wedding.ts`
 *      (`rsvp.googleFormUrl`) or `frontend/.env` (`VITE_RSVP_GOOGLE_FORM_URL`).
 */

function createWeddingRsvpForm() {
  const form = FormApp.create('Svatební dotazník – Barbora & Štěpán (Jalovec 2026)');

  form
    .setTitle('Potvrzení účasti – Barbora & Štěpán')
    .setDescription(
      'Turistické středisko Jalovec · Prolog 4. 6. & Grand Départ 5. 6. 2026\n\n' +
        'Prosíme o vyplnění do 30. dubna 2026, abychom pro vás mohli včas zajistit ' +
        'ubytování, jídlo i případnou společnou dopravu.'
    )
    .setConfirmationMessage(
      'Děkujeme za vyplnění! Vaše startovní číslo v našem svatebním pelotonu je potvrzeno. ' +
        'Těšíme se na vás na Jalovci!'
    )
    .setCollectEmail(false)
    .setLimitOneResponsePerUser(false)
    .setAllowResponseEdits(true)
    .setAcceptingResponses(true)
    .setProgressBar(false);

  // Google Workspace domains default to requiring org login; personal Gmail ignores this.
  try {
    form.setRequireLogin(false);
  } catch (_err) {
    // Expected on personal @gmail.com accounts.
  }

  // a) Name
  form
    .addTextItem()
    .setTitle('Jméno a příjmení')
    .setHelpText(
      'Uveďte prosím své jméno a příjmení (pokud vyplňujete za pár nebo rodinu, můžete uvést i jména doprovodu).'
    )
    .setRequired(true);

  // b) Number of guests brought along
  const guestsValidation = FormApp.createTextValidation()
    .setHelpText('Zadejte prosím celé číslo od 0 do 20 (0 = dorazím sám/sama).')
    .requireTextMatchesPattern('^(?:[0-9]|1[0-9]|20)$')
    .build();

  form
    .addTextItem()
    .setTitle('Počet hostů, které berete s sebou')
    .setHelpText(
      'Kolik dalších osob dorazí s vámi (partner/ka, děti apod.)? Zadejte 0, pokud přijedete sami.'
    )
    .setValidation(guestsValidation)
    .setRequired(true);

  // c) Special requirements
  form
    .addParagraphTextItem()
    .setTitle('Speciální požadavky')
    .setHelpText(
      'Cokoliv dalšího, na co bychom měli myslet – bezbariérový přístup, dětská postýlka, ' +
        'místo na kolo, hudební přání apod. (nepovinné).'
    )
    .setRequired(false);

  // d) Coming the day before
  form
    .addMultipleChoiceItem()
    .setTitle('Dorazíte už den předem (čtvrtek 4. 6. na Prolog)?')
    .setHelpText('V podvečer 4. 6. chystáme na Jalovci neformální zahřívací večer u ohně.')
    .setChoiceValues([
      'Ano, dorazím už ve čtvrtek 4. 6. na Prolog',
      'Ne, přijedu až v pátek 5. 6. na hlavní svatební den',
      'Zatím nevím, upřesním později',
    ])
    .setRequired(true);

  // e) Own accommodation
  form
    .addMultipleChoiceItem()
    .setTitle('Vlastní ubytování nebo nocleh na Jalovci?')
    .setHelpText(
      'Přímo v Turistickém středisku Jalovec jsou k dispozici pokoje v hlavní budově, ' +
        'dřevěné chatky i louka pro vlastní stany.'
    )
    .setChoiceValues([
      'Mám vlastní ubytování (mimo areál / pojedu domů)',
      'Chci ubytování na Jalovci (pokoj / chatka)',
      'Budu spát na Jalovci ve vlastním stanu / autě',
      'Zatím nevím, upřesním později',
    ])
    .setRequired(true);

  // f) Special diets
  form
    .addCheckboxItem()
    .setTitle('Speciální diety a potravinové alergie')
    .setHelpText(
      'Zaškrtněte vše, co platí pro vás či váš doprovod. Konkrétní alergie nebo počet porcí ' +
        'můžete upřesnit v poli „Jiné“.'
    )
    .setChoiceValues([
      'Bez omezení',
      'Vegetariánská strava',
      'Veganská strava',
      'Bezlepková dieta',
      'Bez laktózy',
    ])
    .showOtherOption(true)
    .setRequired(false);

  // g) Number / email for newsletter & WhatsApp
  form
    .addTextItem()
    .setTitle('Telefon (WhatsApp) a/nebo e-mail pro svatební novinky')
    .setHelpText(
      'Uveďte prosím telefonní číslo pro WhatsApp skupinu a/nebo e-mail pro organizační ' +
        'newsletter (můžete napsat obojí, např. +420 777 123 456, jmeno@example.cz).'
    )
    .setRequired(true);

  // h) Common bus travel
  form
    .addMultipleChoiceItem()
    .setTitle('Máte zájem o společnou autobusovou dopravu?')
    .setHelpText(
      'Zvažujeme vypravení společného autobusu – pomozte nám prosím zjistit zájem ' +
        '(v poli „Jiné“ můžete upřesnit místo nástupu).'
    )
    .setChoiceValues([
      'Ano, oba směry (tam i zpět)',
      'Ano, pouze cestu na svatbu',
      'Ano, pouze cestu zpět',
      'Ne, dopravím se po vlastní ose',
    ])
    .showOtherOption(true)
    .setRequired(true);

  // Create and link a Google Sheet to collect all responses automatically.
  const spreadsheet = SpreadsheetApp.create(
    'Svatební RSVP – Barbora & Štěpán (odpovědi)'
  );
  form.setDestination(FormApp.DestinationType.SPREADSHEET, spreadsheet.getId());

  const editUrl = form.getEditUrl();
  const publishedUrl = form.getPublishedUrl();
  const embedUrl =
    publishedUrl + (publishedUrl.indexOf('?') === -1 ? '?embedded=true' : '&embedded=true');

  Logger.log('============================================================');
  Logger.log('Google Form created successfully!');
  Logger.log('Edit Form URL:       ' + editUrl);
  Logger.log('Responses Sheet URL: ' + spreadsheet.getUrl());
  Logger.log('Public Form URL:     ' + publishedUrl);
  Logger.log('Embed URL (paste into frontend/src/content/wedding.ts or .env):');
  Logger.log(embedUrl);
  Logger.log('============================================================');
}
