/**
 * Contact links and company details of the page, in one place.
 */
const telegramUser = "iamsssa";
const telegram = `https://t.me/${telegramUser}`;

/**
 * The Google Calendar booking page. Until it exists, "Выбрать время звонка"
 * leads to Telegram (spec decision 8); the real link is a release blocker.
 */
const booking: string | undefined = undefined;

export const contacts = {
  telegram,
  telegramHandle: `@${telegramUser}`,
  booking: booking ?? telegram,
  email: "aleksandr@simakov.dev",
} as const;

/**
 * The Hungarian company that invoices clients. These details are public and
 * shown in the footer (spec decision 16).
 */
export const company = {
  name: "KamaWave Kft.",
  address: "1064 Budapest, Izabella utca 68/B A. lház. Fsz. 5. ajtó",
  registryNumber: "01-09-441470",
  taxNumber: "32766163-2-42",
} as const;
