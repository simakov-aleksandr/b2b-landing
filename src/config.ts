/**
 * Contact links, profiles and company details of the page, in one place.
 */
const telegramUser = "iamsssa";
const telegram = `https://t.me/${telegramUser}`;

/** The Google Calendar booking page, behind "Выбрать время звонка". */
const booking = "https://calendar.app.google/S1EZrZaUEp4s9G1E6";

export const contacts = {
  telegram,
  telegramHandle: `@${telegramUser}`,
  booking,
  email: "aleksandr@simakov.dev",
} as const;

/** Where a contact button leads: the copy names the link, each language its own. */
export const contactHref = {
  telegram: contacts.telegram,
  booking: contacts.booking,
  email: `mailto:${contacts.email}`,
} as const;

export type ContactLink = keyof typeof contactHref;

/**
 * The owner's profiles on other sites, in the About section, the footer and the
 * structured data.
 */
export const profiles = {
  linkedin: {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/simakov-aleksandr/",
  },
  github: {
    name: "GitHub",
    url: "https://github.com/simakov-aleksandr",
  },
} as const;

export type ProfileName = keyof typeof profiles;

/**
 * The Hungarian company that invoices clients. These details are public and
 * shown in the footer (spec decision 16) and in the structured data.
 */
export const company = {
  name: "KamaWave Kft.",
  address: {
    postalCode: "1064",
    city: "Budapest",
    street: "Izabella utca 68/B A. lház. Fsz. 5. ajtó",
    /** ISO 3166-1 code, for the structured data only. */
    country: "HU",
  },
  registryNumber: "01-09-441470",
  taxNumber: "32766163-2-42",
} as const;
