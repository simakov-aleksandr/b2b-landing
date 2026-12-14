// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

// Fonts come from the installed @fontsource packages and are served from the
// site's own domain: no Google Fonts CDN (GDPR) and no network during the build.
// knip.json ignores the packages, since only this config names them.
const fontsource = fontProviders.npm({ remote: false });

// https://astro.build/config
export default defineConfig({
  // The production address: canonical and Open Graph URLs are built on it.
  site: "https://simakov.dev",
  fonts: [
    {
      provider: fontsource,
      name: "Inter Tight",
      options: { package: "@fontsource/inter-tight" },
      cssVariable: "--font-inter-tight",
      weights: [800, 900],
      styles: ["normal"],
      subsets: ["cyrillic", "latin"],
      fallbacks: ["Inter", "system-ui", "sans-serif"],
    },
    {
      provider: fontsource,
      name: "Inter",
      options: { package: "@fontsource/inter" },
      cssVariable: "--font-inter",
      weights: [400, 500, 600],
      styles: ["normal"],
      subsets: ["cyrillic", "latin"],
      fallbacks: ["system-ui", "sans-serif"],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
