# Astro components instead of the design system's React components

The simakov.dev design system ships its components (Button, Eyebrow, Grid, Price, PriceRow, ChipChain, Fact, StrikeList) as a React 18 bundle, and its README assumes Next.js. We rewrite them as `.astro` components that send no JavaScript to the browser, and React is not installed. The page is static text with two interactive parts, the scene and the mobile menu, which get plain `<script>` modules; React islands would add a runtime for components that never change after render and work against the Lighthouse target of 95+ on mobile.

## Consequences

- The design system's component READMEs and `index.d.ts` stay the spec: props and variants of the Astro components mirror them, so a change there is ported here by hand.
- Do not "just import" the React bundle to save time: that reverses this decision and needs a new ADR.
