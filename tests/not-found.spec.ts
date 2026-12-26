import { expect, test } from "@playwright/test";
import { en, notFound } from "../src/i18n/en";

/**
 * An address that does not exist: the 404 page, in English for every address,
 * leads to the English home page.
 */
test("an unknown address shows the 404 page with a way home", async ({
  page,
}) => {
  const response = await page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: notFound.title }),
  ).toBeVisible();

  await page.getByRole("link", { name: notFound.home }).click();

  await expect(page).toHaveURL("/en/");
  await expect(
    page.getByRole("heading", { level: 1, name: en.firstScreen.title }),
  ).toBeVisible();
});

/** The header's links lead to sections that only the home page has. */
test("the 404 page has no section links or menu", async ({ page }) => {
  await page.goto("/no-such-page");
  await expect(
    page.getByRole("banner").getByRole("link", { name: en.header.logo }),
  ).toHaveAttribute("href", "/en/");
  await expect(page.locator('a[href^="#"]')).toHaveCount(0);
  await expect(page.getByRole("button")).toHaveCount(0);
});
