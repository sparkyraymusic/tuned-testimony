import { expect, test } from "@playwright/test";
import { recentReleases, searchCatalog } from "../src/lib/discovery";
import { songs } from "../src/data/songs";

test("albums appear once on release day and searches include hymn numbers", () => {
  const gospel = songs.filter(song => song.albumSlug === "the-gospels");
  expect(recentReleases(gospel, "2026-12-31")).toHaveLength(0);
  expect(recentReleases(gospel, "2027-01-01")).toHaveLength(1);
  expect(searchCatalog(songs, "Hymn #2").length).toBeGreaterThan(0);
  expect(searchCatalog(songs, "Jeffrey R. Holland").length).toBeGreaterThan(0);
  expect(searchCatalog(songs, "Pop/Rock").length).toBeGreaterThan(0);
});

test("homepage carousels, navigation and search", async ({ page }) => {
  await page.goto("/");
  const featured = page.getByRole("region", { name: "Featured Music" });
  await expect(featured.getByRole("link").first()).toContainText("The Gospels");
  await featured.getByRole("button", { name: "Next release" }).click();
  await expect(featured.getByText("2 of 5")).toBeVisible();
  await page.getByRole("link", { name: "New Releases" }).click();
  await expect(page.locator("#recent h2")).toBeInViewport();
  await page.locator("#recent").getByRole("button", { name: "Next release" }).click();
  await expect(page.locator("#recent").getByText(/^2.4 of /)).toBeVisible();
  await expect(page.locator("header")).toBeInViewport();
  await page.getByRole("link", { name: "Search", exact: true }).click();
  await page.getByRole("searchbox").fill("John 3:16");
  await page.getByRole("searchbox").press("Enter");
  await page.getByRole("link", { name: /For God So Loved/ }).click();
  await expect(page).toHaveURL(/the-gospels-john-3-16/);
});

test("mobile collections menu and layout", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await expect(page.locator("#music article")).toHaveCount(7);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.locator("header summary").click();
  await page.getByRole("navigation", { name: "Main navigation" }).getByText("Scripture Songs").click();
  await expect(page).toHaveURL(/\/scripture$/);
});
