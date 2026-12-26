import { expect, test, type Page } from "@playwright/test";
import { homePath, locales } from "../src/i18n";
import { isDesktop } from "./viewport";

/**
 * The footer's name display stands between two lines of the page grid,
 * whatever the height of the texts above it.
 */
const HEADER_H = 73;

/** How far the name's top is from the nearest line, and its letters' overflow. */
async function namePlace(page: Page) {
  return page.evaluate((header) => {
    const name = document.querySelector("[data-footer-name]")!;
    const { top, height } = name.getBoundingClientRect();
    const past = (top + window.scrollY - header) % height;
    const row = Number.parseFloat(
      getComputedStyle(
        document.querySelector("footer .rows")!,
      ).backgroundSize.split(" ")[1]!,
    );
    return {
      offLine: Math.round(Math.min(past, height - past)),
      offRow: Math.round(height - row),
      overflows: name.firstElementChild!.getBoundingClientRect().height > row,
    };
  }, HEADER_H);
}

test.describe("footer name", () => {
  test.skip(({ viewport }) => !isDesktop(viewport), "desktop only");

  for (const locale of locales) {
    test(`${locale}: stands between two grid lines, also after a resize`, async ({
      page,
    }) => {
      await page.goto(homePath(locale));
      for (const [width, height] of [
        [1440, 900],
        [1024, 768],
        [1280, 620],
        [1920, 1080],
      ] as const) {
        await page.setViewportSize({ width, height });
        await expect
          .poll(() => namePlace(page), { message: `at ${width}×${height}` })
          .toEqual({ offLine: 0, offRow: 0, overflows: false });
      }
    });
  }
});
