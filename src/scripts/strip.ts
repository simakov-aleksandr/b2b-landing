/**
 * The strip's geometry, shared by Scene's markup and the scene script. The
 * vehicle travels the strip between STRIP_INSET pixels in from either edge;
 * MARKS are the stages' marks along that stretch, as fractions of it
 * (ScenePro). Scene's CSS draws the same 44px.
 */
export const STRIP_INSET = 44;
export const MARKS = [0.1, 0.3667, 0.6333, 0.9] as const;
