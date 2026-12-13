import type { AppEnv } from '../config/env';

export const COMING_DAY_BEFORE_OPTIONS = [
  {
    value: 'yes_friday',
    label: 'Ano, už v pátek 4. 6. na přípravy a gril',
  },
  {
    value: 'no_saturday',
    label: 'Ne, až v sobotu 5. 6.',
  },
  {
    value: 'undecided',
    label: 'Zatím nevím',
  },
] as const;

export const ACCOMMODATION_OPTIONS = [
  {
    value: 'jalovec_cabin',
    label: 'Chatka na Jalovci (s povlečením)',
  },
  {
    value: 'jalovec_tent_camper',
    label: 'Vlastní stan / obytňák na louce',
  },
  {
    value: 'own_accommodation',
    label: 'Vlastní ubytování mimo areál / pojedu domů',
  },
  {
    value: 'undecided',
    label: 'Zatím nevím',
  },
] as const;

export const COMMON_BUS_OPTIONS = [
  {
    value: 'both_ways',
    label: 'Ano',
  },
  {
    value: 'own_transport',
    label: 'Ne',
  },
] as const;

export const SPECIAL_DIET_OPTIONS = [
  { value: 'none', label: 'Bez omezení' },
  { value: 'vegetarian', label: 'Vegetariánská' },
  { value: 'vegan', label: 'Veganská' },
  { value: 'gluten_free', label: 'Bez lepku' },
  { value: 'lactose_free', label: 'Bez laktózy' },
] as const;

export type ComingDayBefore = (typeof COMING_DAY_BEFORE_OPTIONS)[number]['value'];
export type AccommodationChoice = (typeof ACCOMMODATION_OPTIONS)[number]['value'];
export type CommonBusChoice = (typeof COMMON_BUS_OPTIONS)[number]['value'];
export type SpecialDietChoice = (typeof SPECIAL_DIET_OPTIONS)[number]['value'];

export type RsvpFormValues = {
  attending: boolean;
  fullName: string;
  email: string;
  phone: string;
  guestsCount: string;
  comingDayBefore: ComingDayBefore | '';
  accommodation: AccommodationChoice | '';
  commonBus: CommonBusChoice | '';
  commonBusNote: string;
  specialDiets: SpecialDietChoice[];
  specialDietsOther: string;
  specialRequirements: string;
  /** Hidden anti-spam honeypot – must remain empty for real guests. */
  website: string;
};

export type RsvpTableName = 'rsvp_responses_dev' | 'rsvp_responses_prod';

export function getRsvpTableName(appEnv: AppEnv): RsvpTableName {
  return appEnv === 'dev' ? 'rsvp_responses_dev' : 'rsvp_responses_prod';
}

export type RsvpInsertRow = {
  attending: boolean;
  full_name: string;
  contact: string;
  email?: string | null;
  phone?: string | null;
  guests_count: number;
  coming_day_before: ComingDayBefore | null;
  accommodation: AccommodationChoice | null;
  common_bus: CommonBusChoice | null;
  common_bus_note: string | null;
  special_diets: SpecialDietChoice[];
  special_diets_other: string | null;
  special_requirements: string | null;
};

export type RsvpFieldErrors = Partial<
  Record<
    'fullName' | 'email' | 'phone' | 'guestsCount' | 'comingDayBefore' | 'accommodation' | 'commonBus',
    string
  >
>;

export type SubmitRsvpConfig = {
  supabaseUrl: string;
  supabaseAnonKey: string;
  appEnv: AppEnv;
  fetchImpl?: typeof fetch;
};

const REQUEST_TIMEOUT_MS = 12_000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function createInitialRsvpValues(): RsvpFormValues {
  return {
    attending: true,
    fullName: '',
    email: '',
    phone: '',
    guestsCount: '0',
    comingDayBefore: '',
    accommodation: '',
    commonBus: '',
    commonBusNote: '',
    specialDiets: [],
    specialDietsOther: '',
    specialRequirements: '',
    website: '',
  };
}

export function validateRsvpForm(values: RsvpFormValues): RsvpFieldErrors {
  const errors: RsvpFieldErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Vyplňte prosím jméno a příjmení.';
  } else if (values.fullName.trim().length > 200) {
    errors.fullName = 'Jméno může mít maximálně 200 znaků.';
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Vyplňte prosím e-mail.';
  } else if (email.length > 200 || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Zadejte prosím platný e-mail.';
  }

  const phone = values.phone.trim();
  const phoneDigits = phone.replace(/\D/g, '');
  if (!phone) {
    errors.phone = 'Vyplňte prosím telefonní číslo.';
  } else if (phone.length > 50 || phoneDigits.length < 6) {
    errors.phone = 'Zadejte prosím platné telefonní číslo.';
  }

  if (values.attending) {
    const guestsRaw = values.guestsCount.trim();
    if (!/^(?:[0-9]|1[0-9]|20)$/.test(guestsRaw)) {
      errors.guestsCount = 'Zadejte celé číslo od 0 do 20.';
    }
    if (!values.comingDayBefore) {
      errors.comingDayBefore = 'Vyberte prosím den příjezdu.';
    }
    if (!values.accommodation) {
      errors.accommodation = 'Vyberte prosím ubytování.';
    }
    if (!values.commonBus) {
      errors.commonBus = 'Vyberte prosím dopravu na obřad.';
    }
  }

  return errors;
}

export function buildRsvpPayload(values: RsvpFormValues): RsvpInsertRow {
  const trimOrNull = (value: string, maxLen: number): string | null => {
    const trimmed = value.trim();
    return trimmed ? trimmed.slice(0, maxLen) : null;
  };

  const email = trimOrNull(values.email, 200);
  const phone = trimOrNull(values.phone, 50);
  const combinedContact = [email, phone].filter(Boolean).join(' · ').slice(0, 200);

  if (!values.attending) {
    return {
      attending: false,
      full_name: values.fullName.trim().slice(0, 200),
      contact: combinedContact,
      email,
      phone,
      guests_count: 0,
      coming_day_before: null,
      accommodation: null,
      common_bus: null,
      common_bus_note: null,
      special_diets: [],
      special_diets_other: null,
      special_requirements: trimOrNull(values.specialRequirements, 1000),
    };
  }

  const parsedGuests = Number.parseInt(values.guestsCount.trim(), 10);

  return {
    attending: true,
    full_name: values.fullName.trim().slice(0, 200),
    contact: combinedContact,
    email,
    phone,
    guests_count: Number.isFinite(parsedGuests) ? Math.min(20, Math.max(0, parsedGuests)) : 0,
    coming_day_before: values.comingDayBefore || null,
    accommodation: values.accommodation || null,
    common_bus: values.commonBus || null,
    common_bus_note: trimOrNull(values.commonBusNote, 300),
    special_diets: [...values.specialDiets],
    special_diets_other: trimOrNull(values.specialDietsOther, 300),
    special_requirements: trimOrNull(values.specialRequirements, 1000),
  };
}

export async function submitRsvpToSupabase(
  values: RsvpFormValues,
  config: SubmitRsvpConfig,
): Promise<void> {
  // Silently succeed if the hidden honeypot field was filled by an automated bot
  if (values.website.trim()) {
    return;
  }

  const url = config.supabaseUrl.trim().replace(/\/+$/, '');
  const anonKey = config.supabaseAnonKey.trim();

  if (!url || !anonKey) {
    throw new Error(
      'Formulář zatím není připojen k databázi (chybí VITE_SUPABASE_ANON_KEY). Zkuste to prosím později nebo nám napište napřímo.',
    );
  }

  const tableName = getRsvpTableName(config.appEnv);
  const payload = buildRsvpPayload(values);
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    apikey: anonKey,
    // INSERT-only RLS policy does not grant SELECT, so return=minimal is required
    Prefer: 'return=minimal',
  };

  // Legacy anon JWT keys expect Authorization: Bearer; newer sb_publishable_ keys use apikey only
  if (anonKey.startsWith('eyJ')) {
    headers.Authorization = `Bearer ${anonKey}`;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const fetchFn = config.fetchImpl ?? fetch;
    const endpoint = `${url}/rest/v1/${tableName}`;
    let response = await fetchFn(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    // Graceful fallback if 002_split_contact_email_phone.sql has not been applied to the remote DB yet
    if (response.status === 400) {
      const errorText = await response.text().catch(() => '');
      if (/PGRST204|email|phone/i.test(errorText)) {
        const { email: _email, phone: _phone, ...legacyPayload } = payload;
        response = await fetchFn(endpoint, {
          method: 'POST',
          headers,
          body: JSON.stringify(legacyPayload),
          signal: controller.signal,
        });
      }
    }

    if (!response.ok) {
      throw new Error(
        `Odeslání se nepodařilo (chyba ${response.status}). Zkuste to prosím za chvíli znovu.`,
      );
    }
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new Error('Server neodpovídá včas. Zkontrolujte připojení a zkuste to prosím znovu.');
    }
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Odeslání se nepodařilo. Zkuste to prosím znovu.');
  } finally {
    clearTimeout(timeoutId);
  }
}
