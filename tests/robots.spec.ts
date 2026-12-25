import { expect, test } from "@playwright/test";

/** What crawlers read: robots.txt lets them in and names the sitemap. */
const SITE = "https://simakov.dev";

test("robots.txt lets every crawler in and names the sitemap", async ({
  request,
}) => {
  const response = await request.get("/robots.txt");
  expect(response.status()).toBe(200);
  const text = await response.text();
  expect(text).toContain(`Sitemap: ${SITE}/sitemap.xml`);
  expect(text).not.toMatch(/^Disallow:/m);
});

test("the sitemap lists the page in every language", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const text = await response.text();
  const pages = [...text.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url);
  expect(pages).toEqual([`${SITE}/`, `${SITE}/en/`, `${SITE}/hu/`]);
});
