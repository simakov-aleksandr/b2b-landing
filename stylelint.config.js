/** @type {import("stylelint").Config} */
export default {
  extends: ["stylelint-config-standard", "stylelint-config-tailwindcss"],
  rules: {
    // Tailwind v4: `@apply` takes utility class names, not a CSS prelude.
    "at-rule-prelude-no-invalid": [true, { ignoreAtRules: ["apply"] }],
    // Tailwind v4 functions: --theme(), --spacing(), --alpha().
    "declaration-property-value-no-unknown": [
      true,
      { ignoreProperties: { "/.+/": ["/--(theme|spacing|alpha)\\(/"] } },
    ],
    // `--theme(--color-x)` takes a bare custom property name.
    "custom-property-no-missing-var-function": null,
  },
  overrides: [
    {
      // <style> blocks in Astro components.
      files: ["**/*.astro"],
      customSyntax: "postcss-html",
    },
  ],
};
