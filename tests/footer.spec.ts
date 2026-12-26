import { expect, test, type Page } from "@playwright/test";
import { homePath, locales } from "../src/i18n";
import { isDesktop } from "./viewport";

/**
 * The footer keeps to the page grid whatever the height of the sections above:
 * it starts on a line, its texts stand inside the first row and the name
 * inside the next, so no line crosses them.
 */
const HEADER_H = 73;

async function footerPlace(page: Page) {
  return page.evaluate((header) => {
    const row = Number.parseFloat(
      getComputedStyle(
        document.querySelector("footer .rows")!,
      ).backgroundSize.split(" ")[1]!,
    );
    /** The place of an element in page rows: 2.5 is the middle of the third. */
    const rows = (selector: string) => {
      const { top, bottom } = document
        .querySelector(selector)!
        .getBoundingClientRect();
      return [top, bottom].map((y) => (y + window.scrollY - header) / row) as [
        number,
        number,
      ];
    };
    const [start] = rows("footer");
    const first = Math.round(start);
    const inside = ([top, bottom]: [number, number], index: number) =>
      top > first + index && bottom < first + index + 1;
    return {
      startsOnLine: Math.abs(start - first) * row < 0.5,
      textsInside: inside(rows("[data-footer-texts] > *"), 0),
      nameInside: inside(rows("[data-footer-name] > *"), 1),
    };
  }, HEADER_H);
}

test.describe("footer", () => {
  test.skip(({ viewport }) => !isDesktop(viewport), "desktop only");

  for (const locale of locales) {
    test(`${locale}: no grid line crosses the footer's texts, also after a resize`, async ({
      page,
    }) => {
      await page.goto(homePath(locale));
      for (const [width, height] of [
        [1440, 900],
        [1024, 768],
        [1280, 720],
        [1920, 1080],
      ] as const) {
        await page.setViewportSize({ width, height });
        await expect
          .poll(() => footerPlace(page), { message: `at ${width}×${height}` })
          .toEqual({ startsOnLine: true, textsInside: true, nameInside: true });
      }
    });
  }
});
