import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { getCopy, homePath, localeNames, locales } from "../src/i18n";
import { isDesktop } from "./viewport";

/**
 * The three languages: the switch between them, what each page tells search
 * engines, its text and its accessibility.
 */
const SITE = "https://simakov.dev";

for (const locale of locales) {
  test.describe(`${locale} page`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(homePath(locale));
    });

    test("is in its language", async ({ page }) => {
      const { meta, firstScreen } = getCopy(locale);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page).toHaveTitle(meta.title);
      await expect(
        page.getByRole("heading", { level: 1, name: firstScreen.title }),
      ).toBeVisible();
    });

    test("names its own address and every language's", async ({
      page,
      request,
    }) => {
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `${SITE}${homePath(locale)}`,
      );
      const alternates = await page
        .locator('link[rel="alternate"][hreflang]')
        .evaluateAll((links) =>
          links.map((link) => [
            link.getAttribute("hreflang"),
            link.getAttribute("href"),
          ]),
        );
      expect(alternates).toEqual([
        ["ru", `${SITE}/`],
        ["en", `${SITE}/en/`],
        ["hu", `${SITE}/hu/`],
        ["x-default", `${SITE}/en/`],
      ]);
      const responses = await Promise.all(
        alternates.map(([, href]) => request.get(new URL(href!).pathname)),
      );
      for (const response of responses) expect(response.status()).toBe(200);
    });

    test("the switch leads to the other languages", async ({
      page,
      viewport,
    }) => {
      for (const to of locales.filter((other) => other !== locale)) {
        await page.goto(homePath(locale));
        const { header } = getCopy(locale);
        if (!isDesktop(viewport)) {
          await page.getByRole("button", { name: header.openMenu }).tap();
        }
        const languages = page.getByRole("navigation", {
          name: header.languageLabel,
        });
        await expect(languages.locator("[aria-current]")).toHaveAttribute(
          "hreflang",
          locale,
        );
        await languages.getByRole("link", { name: localeNames[to] }).click();

        await expect(page).toHaveURL(homePath(to));
        await expect(page.locator("html")).toHaveAttribute("lang", to);
      }
    });

    test("does not scroll sideways", async ({ page }) => {
      for (const width of [360, 390, 768, 1024, 1280, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        const overflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
        );
        expect(overflow, `at ${width}px`).toBeLessThanOrEqual(0);
      }
    });

    test("has no accessibility violations", async ({ page }) => {
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(
        violations.map(({ id, nodes }) => ({
          id,
          targets: nodes.map(({ target }) => target.join(" ")),
        })),
      ).toEqual([]);
    });
  });
}

for (const locale of locales.filter((other) => other !== "ru")) {
  test(`${locale} page has no Russian text left`, async ({ page }) => {
    await page.goto(homePath(locale));
    const left = await page.evaluate(() => {
      const found: string[] = [];
      const check = (text: string | null) => {
        if (text && /\p{Script=Cyrillic}/u.test(text)) found.push(text.trim());
      };
      // The switch names Russian in Russian; scripts hold data, not text.
      const skip = "script, style, [lang=ru]";
      for (const element of document.querySelectorAll("*")) {
        if (element.closest(skip)) continue;
        for (const name of ["alt", "title", "aria-label", "content"]) {
          check(element.getAttribute(name));
        }
        for (const node of element.childNodes) {
          if (node.nodeType === Node.TEXT_NODE) check(node.textContent);
        }
      }
      return found;
    });
    expect(left).toEqual([]);
  });
}

test("the 404 page has no accessibility violations", async ({ page }) => {
  await page.goto("/no-such-page");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map(({ id }) => id)).toEqual([]);
});
