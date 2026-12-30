import { expect, test } from "@playwright/test";

test("Scripture albums and book listings share song pages", async ({ page }) => {
  await page.goto("/scripture/new-testament");
  await page.getByRole("link", { name: /View album/ }).click();
  await expect(page.locator("ol li")).toHaveCount(15);
  await expect(page.getByText("January 1, 2027")).toBeVisible();
  await expect(page.locator("ol li").first()).toContainText("Matthew 5:14-16");
  await expect(page.locator("ol li").last()).toContainText("John 17:3");
  await page.getByRole("link", { name: /For God So Loved/ }).click();
  await expect(page).toHaveURL(/\/songs\/the-gospels-john-3-16$/);
  const suno = page.getByRole("link", { name: "Suno", exact: true });
  await expect(suno).toHaveAttribute("href", "https://suno.com/s/xIo8yTaLY8IfZUc0");
  await expect(suno.locator("svg")).toBeVisible();
  const trackUrl = page.url();
  await page.getByRole("link", { name: "View track list" }).click();
  await page.getByRole("link", { name: /← New Testament/ }).click();
  await page.locator("summary").filter({ hasText: "John" }).click();
  await page.getByRole("link", { name: /John 3:16/ }).click();
  await expect(page).toHaveURL(trackUrl);
  await page.getByRole("link", { name: "View track list" }).click();
  await expect(page.getByText(/of 15 songs available/)).toBeVisible();
  await page.getByRole("link", { name: /Good Tidings of Great Joy/ }).click();
  await expect(page.getByRole("link", { name: "Luke 2:10-12" })).toHaveAttribute("href", "https://www.churchofjesuschrist.org/study/scriptures/nt/luke/2?lang=eng");
  await expect(page.locator('a[href="https://youtu.be/vJ0P8o8p96U"]')).toBeVisible();
});
