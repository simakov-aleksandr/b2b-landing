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
    // Kebab-case, plus Tailwind v4 namespace resets in @theme: `--color-*: initial`.
    "custom-property-pattern": [
      "^[a-z][a-z0-9]*(-[a-z0-9]+)*(-\\*)?$",
      { message: "Expected custom property name to be kebab-case" },
    ],
  },
  overrides: [
    {
      // <style> blocks in Astro components.
      files: ["**/*.astro"],
      customSyntax: "postcss-html",
    },
  ],
};
