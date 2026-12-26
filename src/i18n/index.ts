import type { Copy } from "./copy";
import { en } from "./en";
import { hu } from "./hu";
import { ru } from "./ru";

/** The site's languages in the switch's order, Russian at `/`. */
export const locales = ["ru", "en", "hu"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ru";

/** Each language's name in that language, for the switch. */
export const localeNames: Record<Locale, string> = {
  ru: "Русский",
  en: "English",
  hu: "Magyar",
};

const copies: Record<Locale, Copy> = { ru, en, hu };

/** The path of a language's home page: `/`, `/en/`, `/hu/`. */
export const homePath = (locale: Locale) =>
  locale === defaultLocale ? "/" : `/${locale}/`;

/** The language of a page, from `Astro.currentLocale`. */
export function toLocale(current: string | undefined): Locale {
  return locales.find((locale) => locale === current) ?? defaultLocale;
}

/** The copy for `Astro.currentLocale`. */
export const getCopy = (current: string | undefined): Copy =>
  copies[toLocale(current)];
