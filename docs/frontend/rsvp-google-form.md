# RSVP Google Form Setup

The `#rsvp` section ([`Rsvp.tsx`](../../frontend/src/sections/Rsvp/Rsvp.tsx)) embeds a public Google Form inside the framed RSVP card and includes a fallback link to open the form in a new tab.

## 1. Create the Google Form automatically (recommended)

A ready-to-run Google Apps Script is provided in [`scripts/google-form/create-rsvp-form.gs`](../../scripts/google-form/create-rsvp-form.gs). It creates the Czech form with all 8 attendee questions and automatically links a Google Sheet for responses.

1. Open [script.google.com](https://script.google.com) and click **New project**.
2. Replace the contents of `Code.gs` with [`scripts/google-form/create-rsvp-form.gs`](../../scripts/google-form/create-rsvp-form.gs) and save.
3. Select `createWeddingRsvpForm` in the top toolbar and click **Run**.
4. Review and grant permissions (Google Forms & Google Sheets) when prompted.
5. Check the **Execution log** at the bottom – it prints:
   - **Edit Form URL** – open this to tweak wording or theme color (tip: use vintage pink `#8c4156` with `#fdf8f2` background to match the site).
   - **Responses Sheet URL** – Google Sheet where every submission lands automatically.
   - **Embed URL** – full `https://docs.google.com/forms/d/e/.../viewform?embedded=true` URL.

> Note: Use the full `docs.google.com/forms/d/e/.../viewform` URL, **not** a shortened `forms.gle/...` link, so iframe embedding works reliably across browsers.

## 2. Connect the form to the website

Choose either option:

- **Option A – Commit in content config (recommended for public wedding site):**
  Paste the Embed URL into `rsvp.googleFormUrl` in [`frontend/src/content/wedding.ts`](../../frontend/src/content/wedding.ts).
- **Option B – Environment variable override:**
  Copy `frontend/.env.example` to `frontend/.env` and set `VITE_RSVP_GOOGLE_FORM_URL=<your-embed-url>`.

`Rsvp.tsx` automatically adds `?embedded=true` for the `<iframe>` and strips it for the "Otevřít v novém okně" fallback link. You can also adjust `rsvp.iframeHeight` in `wedding.ts` if you add or remove questions later.

## 3. Configured attendee questions (Czech)

| # | Field | Czech question title | Type | Required |
| - | ----- | -------------------- | ---- | -------- |
| a | Name | Jméno a příjmení | Short answer | Yes |
| b | Guests brought along | Počet hostů, které berete s sebou | Short answer (whole number `0`–`20`) | Yes |
| c | Special requirements | Speciální požadavky | Paragraph | No |
| d | Coming the day before | Dorazíte už den předem (čtvrtek 4. 6. na Prolog)? | Multiple choice | Yes |
| e | Own accommodation | Vlastní ubytování nebo nocleh na Jalovci? | Multiple choice | Yes |
| f | Special diets | Speciální diety a potravinové alergie | Checkboxes + Other | No |
| g | Contact (newsletter / WhatsApp) | Telefon (WhatsApp) a/nebo e-mail pro svatební novinky | Short answer | Yes |
| h | Common bus travel | Máte zájem o společnou autobusovou dopravu? | Multiple choice + Other | Yes |
