import { expect, test, type Page } from "@playwright/test";
import { getCopy, homePath, locales, type Locale } from "../src/i18n";
import { ru } from "../src/i18n/ru";
import { isDesktop } from "./viewport";

/**
 * The header's anchors and the mobile menu. A section is reached when its
 * top stands at the header's bottom edge (73px on desktop, 56px below
 * 1024px), or as close as the page lets it, at the very end of the page.
 */
const sectionsOf = (locale: Locale) =>
  Object.entries(getCopy(locale).header.nav).map(([id, label]) => ({
    id,
    label,
  }));
const sections = sectionsOf("ru");

const HEADER_H = { desktop: 73, mobile: 56 } as const;

/**
 * Checks that section `id` comes to rest right under the header: its top at
 * the header's bottom edge, or below it when the page ends first. Polled, so
 * the smooth scroll has time to start and finish.
 */
async function expectUnderHeader(
  page: Page,
  id: string,
  headerH: number,
  home = "/",
) {
  await expect(page).toHaveURL(`${home}#${id}`);
  await expect
    .poll(
      () =>
        page.evaluate(
          ({ sectionId, header }) => {
            const section = document.getElementById(sectionId);
            if (!section) return `no #${sectionId} on the page`;
            const top = section.getBoundingClientRect().top;
            const root = document.documentElement;
            const atEnd =
              window.scrollY + window.innerHeight >= root.scrollHeight - 1;
            const rests =
              Math.abs(top - header) < 1 || (atEnd && top >= header - 1);
            return rests
              ? "under the header"
              : `top at ${top.toFixed(1)}px, scrollY ${window.scrollY}`;
          },
          { sectionId: id, header: headerH },
        ),
      { message: `#${id} comes to rest under the header`, timeout: 5000 },
    )
    .toBe("under the header");
}

test.describe("desktop header", () => {
  test.skip(({ viewport }) => !isDesktop(viewport), "desktop only");

  for (const locale of locales) {
    for (const { id, label } of sectionsOf(locale)) {
      test(`${locale}: «${label}» scrolls to #${id} below the header`, async ({
        page,
      }) => {
        await page.goto(homePath(locale));
        await page
          .getByRole("banner")
          .getByRole("link", { name: label, exact: true })
          .click();
        await expectUnderHeader(page, id, HEADER_H.desktop, homePath(locale));
      });
    }
  }
});

const openButton = (page: Page) =>
  page.getByRole("button", { name: ru.header.openMenu });
const menu = (page: Page) =>
  page.getByRole("dialog", { name: ru.header.menuLabel });

test.describe("mobile menu", () => {
  test.skip(({ viewport }) => isDesktop(viewport), "mobile only");

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("the menu button opens the menu", async ({ page }) => {
    await expect(menu(page)).toBeHidden();
    await expect(openButton(page)).toHaveAttribute("aria-expanded", "false");

    await openButton(page).tap();

    await expect(menu(page)).toBeVisible();
    await expect(openButton(page)).toHaveAttribute("aria-expanded", "true");
    for (const { label } of sections) {
      await expect(menu(page).getByRole("link", { name: label })).toBeVisible();
    }
  });

  test("focus stays inside the open menu", async ({ page }) => {
    await openButton(page).tap();
    await expect(
      menu(page).getByRole("button", { name: ru.header.closeMenu }),
    ).toBeFocused();

    // The logo, the close button, five links and three languages: two rounds.
    for (let i = 0; i < 20; i++) {
      await page.keyboard.press("Tab");
      const escaped = await page.evaluate(() => {
        const focused = document.activeElement;
        if (!focused || focused === document.body) return false;
        return !focused.closest("dialog[open]");
      });
      expect(escaped, `Tab ${i + 1} left the menu`).toBe(false);
    }
  });

  test("Esc closes the menu", async ({ page }) => {
    await openButton(page).tap();
    await expect(menu(page)).toBeVisible();

    await page.keyboard.press("Escape");

    await expect(menu(page)).toBeHidden();
    await expect(openButton(page)).toHaveAttribute("aria-expanded", "false");
    await expect(openButton(page)).toBeFocused();
  });

  for (const locale of locales) {
    const { openMenu, menuLabel } = getCopy(locale).header;
    for (const { id, label } of sectionsOf(locale)) {
      test(`${locale}: a tap on «${label}» closes the menu and scrolls to #${id}`, async ({
        page,
      }) => {
        await page.goto(homePath(locale));
        const button = page.getByRole("button", { name: openMenu });
        const dialog = page.getByRole("dialog", { name: menuLabel });
        await button.tap();
        await dialog.getByRole("link", { name: label, exact: true }).tap();

        await expect(dialog).toBeHidden();
        await expect(button).toHaveAttribute("aria-expanded", "false");
        await expectUnderHeader(page, id, HEADER_H.mobile, homePath(locale));
      });
    }
  }
});
