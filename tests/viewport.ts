import type { ViewportSize } from "@playwright/test";

/**
 * The site's desktop breakpoint, `lg` in global.css: from 1024px the header
 * shows its nav and the scene stands in the first column; below, the menu
 * button and the strip.
 */
const DESKTOP_MIN = 1024;

/** Whether a test runs at a desktop width. */
export function isDesktop(viewport: ViewportSize | null): boolean {
  return (viewport?.width ?? 0) >= DESKTOP_MIN;
}
