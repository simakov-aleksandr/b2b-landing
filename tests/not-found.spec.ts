import { expect, test } from "@playwright/test";
import { ru } from "../src/i18n/ru";

/** An address that does not exist: the 404 page leads back to the home page. */
test("an unknown address shows the 404 page with a way home", async ({
  page,
}) => {
  const response = await page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: ru.notFound.title }),
  ).toBeVisible();

  await page.getByRole("link", { name: ru.notFound.home }).click();

  await expect(page).toHaveURL("/");
  await expect(
    page.getByRole("heading", { level: 1, name: ru.firstScreen.title }),
  ).toBeVisible();
});

/** The header's links lead to sections that only the home page has. */
test("the 404 page has no section links or menu", async ({ page }) => {
  await page.goto("/no-such-page");
  await expect(
    page.getByRole("banner").getByRole("link", { name: ru.header.logo }),
  ).toBeVisible();
  await expect(page.locator('a[href^="#"]')).toHaveCount(0);
  await expect(page.getByRole("button")).toHaveCount(0);
});
