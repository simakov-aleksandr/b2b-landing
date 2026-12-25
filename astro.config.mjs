// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, envField, fontProviders } from "astro/config";

// Fonts come from the installed @fontsource packages and are served from the
// site's own domain: no Google Fonts CDN (GDPR) and no network during the build.
// knip.json ignores the packages, since only this config names them.
const fontsource = fontProviders.npm({ remote: false });

// https://astro.build/config
export default defineConfig({
  // The production address: canonical and Open Graph URLs are built on it.
  site: "https://simakov.dev",
  // Russian at /, the others at /en/ and /hu/; src/i18n/index.ts has the same list.
  i18n: {
    locales: ["ru", "en", "hu"],
    defaultLocale: "ru",
  },
  env: {
    schema: {
      // Set by Vercel on its builds and unset elsewhere. Only production
      // builds, the live site, carry the analytics script (Base.astro).
      VERCEL_ENV: envField.enum({
        context: "server",
        access: "public",
        values: ["production", "preview", "development"],
        optional: true,
      }),
    },
  },
  fonts: [
    {
      provider: fontsource,
      name: "Inter Tight",
      options: { package: "@fontsource/inter-tight" },
      cssVariable: "--font-inter-tight",
      weights: [800, 900],
      styles: ["normal"],
      subsets: ["cyrillic", "latin", "latin-ext"],
      fallbacks: ["Inter", "system-ui", "sans-serif"],
    },
    {
      provider: fontsource,
      name: "Inter",
      options: { package: "@fontsource/inter" },
      cssVariable: "--font-inter",
      weights: [400, 500, 600],
      styles: ["normal"],
      subsets: ["cyrillic", "latin", "latin-ext"],
      fallbacks: ["system-ui", "sans-serif"],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
