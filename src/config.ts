/**
 * Contact links of the page, in one place.
 */
const telegram = "https://t.me/iamsssa";

/**
 * The Google Calendar booking page. Until it exists, "Выбрать время звонка"
 * leads to Telegram (spec decision 8); the real link is a release blocker.
 */
const booking: string | undefined = undefined;

export const contacts = {
  telegram,
  booking: booking ?? telegram,
  email: "aleksandr@simakov.dev",
} as const;
