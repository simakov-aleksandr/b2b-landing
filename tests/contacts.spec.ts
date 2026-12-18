import { expect, test, type Locator, type Page } from "@playwright/test";
import { ru } from "../src/i18n/ru";

/**
 * The links that lead out of the site: Telegram to write, the Google Calendar
 * booking page to pick a call, the LinkedIn and GitHub profiles. Each opens in a
 * new tab with no way back to this page (rel="noopener"). The outside pages are
 * stubbed, so the tests do not reach them.
 */
const TELEGRAM = "https://t.me/iamsssa";
const BOOKING = "https://calendar.app.google/S1EZrZaUEp4s9G1E6";
const LINKEDIN = "https://www.linkedin.com/in/simakov-aleksandr/";
const GITHUB = "https://github.com/simakov-aleksandr";

test.beforeEach(async ({ context, page }) => {
  for (const url of [TELEGRAM, BOOKING, LINKEDIN, GITHUB]) {
    await context.route(url, (route) =>
      route.fulfill({ contentType: "text/html", body: "<title>stub</title>" }),
    );
  }
  await page.goto("/");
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
 */
const destinations = [
  // The three contact pairs, the founders' call to action and the footer.
  { name: "Telegram", url: TELEGRAM, count: 5 },
  // The three contact pairs: «Выбрать время звонка».
  { name: "the booking page", url: BOOKING, count: 3 },
  // The About section and the footer.
  { name: "LinkedIn", url: LINKEDIN, count: 2 },
  { name: "GitHub", url: GITHUB, count: 2 },
] as const;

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
      await expect(page).toHaveURL("/");
    }
  });
}

test("the contact pairs' buttons lead to Telegram and the booking page", async ({
  page,
}) => {
  const { telegram, booking } = ru.contactPair;
  /*
   * The pairs' buttons, found by their names. The counts keep the loops from
   * passing on no buttons at all; the booking page's three are its only
   * links, also counted by href above.
   */
  for (const link of await page.getByRole("link", { name: telegram }).all()) {
    await expect(link).toHaveAttribute("href", TELEGRAM);
  }
  for (const link of await page.getByRole("link", { name: booking }).all()) {
    await expect(link).toHaveAttribute("href", BOOKING);
  }
  await expect(page.getByRole("link", { name: telegram })).toHaveCount(3);
  await expect(page.getByRole("link", { name: booking })).toHaveCount(3);
});
