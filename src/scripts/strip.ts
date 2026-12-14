/**
 * The strip's geometry, for the scene script. The vehicle's middle travels
 * the strip between STRIP_INSET pixels in from either edge; MARKS are where
 * each stage's stretch starts, as fractions of it: four equal quarters, the
 * last one ending at the far end (1). Scene's CSS draws the same 44px.
 */
export const STRIP_INSET = 44;
export const MARKS = [0, 0.25, 0.5, 0.75] as const;
