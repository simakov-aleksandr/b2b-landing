import { expect, test, type Locator, type Page } from "@playwright/test";
import { getCopy, homePath, locales } from "../src/i18n";

/**
 * The links that lead out of the site: Telegram to write, the Google Calendar
 * booking page to pick a call, the LinkedIn and GitHub profiles. Each opens in a
 * new tab with no way back to this page (rel="noopener"). The outside pages are
 * stubbed, so the tests do not reach them. The email links open the mail
 * program, so only their address is checked.
 */
const TELEGRAM = "https://t.me/iamsssa";
const BOOKING = "https://calendar.app.google/S1EZrZaUEp4s9G1E6";
const LINKEDIN = "https://www.linkedin.com/in/simakov-aleksandr/";
const GITHUB = "https://github.com/simakov-aleksandr";
const EMAIL = "mailto:aleksandr@simakov.dev";

test.beforeEach(async ({ context }) => {
  for (const url of [TELEGRAM, BOOKING, LINKEDIN, GITHUB]) {
    await context.route(url, (route) =>
      route.fulfill({ contentType: "text/html", body: "<title>stub</title>" }),
    );
  }
});

/** Clicks `link` and returns the tab it opens, once it has loaded. */
async function follow(page: Page, link: Locator): Promise<Page> {
  await link.scrollIntoViewIfNeeded();
  const [tab] = await Promise.all([
    page.context().waitForEvent("page"),
    link.click(),
  ]);
  await tab.waitForLoadState();
  return tab;
}

/*
 * The expected addresses are written out rather than read from src/config.ts,
 * so a wrong link there fails the test instead of passing it.
 *
 * Russian: the three contact pairs lead to Telegram and the booking page, the
 * founders' button to Telegram. The other languages: the pairs lead to the
 * booking page and the email, the founders' button to the booking page. The
 * footer has Telegram and the email in every language; LinkedIn and GitHub are
 * in the About section and the footer.
 */
const linkCounts = {
  ru: { telegram: 5, booking: 3, email: 1 },
  en: { telegram: 1, booking: 4, email: 4 },
  hu: { telegram: 1, booking: 4, email: 4 },
} as const;

const buttonLinks = {
  ru: [TELEGRAM, BOOKING],
  en: [BOOKING, EMAIL],
  hu: [BOOKING, EMAIL],
} as const;

for (const locale of locales) {
  test.describe(`${locale} page`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(homePath(locale));
    });

    const counts = linkCounts[locale];
    const destinations = [
      { name: "Telegram", url: TELEGRAM, count: counts.telegram },
      { name: "the booking page", url: BOOKING, count: counts.booking },
      { name: "LinkedIn", url: LINKEDIN, count: 2 },
      { name: "GitHub", url: GITHUB, count: 2 },
    ];

    for (const { name, url, count } of destinations) {
      test(`every link to ${name} opens ${url} in a new tab, without an opener`, async ({
        page,
      }) => {
        const links = page.locator(`a[href="${url}"]`);
        await expect(links).toHaveCount(count);

        for (const link of await links.all()) {
          await expect(link).toHaveAttribute("target", "_blank");
          await expect(link).toHaveAttribute("rel", /\bnoopener\b/);

          const tab = await follow(page, link);
          expect(tab.url()).toBe(url);
          expect(await tab.evaluate(() => window.opener)).toBeNull();
          await tab.close();
          await expect(page).toHaveURL(homePath(locale));
        }
      });
    }

    test("the email links lead to the right address", async ({ page }) => {
      await expect(page.locator('a[href^="mailto:"]')).toHaveCount(
        counts.email,
      );
      await expect(page.locator(`a[href="${EMAIL}"]`)).toHaveCount(
        counts.email,
      );
    });

    test("the contact pairs' buttons lead where they say", async ({ page }) => {
      const { buttons } = getCopy(locale).contactPair;
      for (const [i, { label }] of buttons.entries()) {
        const links = page.getByRole("link", { name: label, exact: true });
        // The count keeps the loop from passing on no buttons at all.
        await expect(links).toHaveCount(3);
        for (const link of await links.all()) {
          await expect(link).toHaveAttribute("href", buttonLinks[locale][i]!);
        }
      }
    });

    test("the footer has Telegram, the email and the profiles", async ({
      page,
    }) => {
      const footer = page.getByRole("contentinfo");
      for (const url of [TELEGRAM, EMAIL, LINKEDIN, GITHUB]) {
        await expect(footer.locator(`a[href="${url}"]`)).toBeVisible();
      }
    });
  });
}
