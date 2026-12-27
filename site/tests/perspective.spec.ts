import { expect, test } from "@playwright/test";

test("个人主页只保留一个思想、专业与研究入口，按需阅读", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/ming/");
  await expect(page.locator(".p-home > section")).toHaveCount(4);
  await page.getByRole("button", { name: "目录" }).click();
  const menu = page.getByRole("navigation", { name: "移动端主导航" });
  await expect(menu.locator('a[href$="/expert-and-research"]')).toHaveCount(1);
  await menu.getByRole("link", { name: /思想、专业与研究/ }).click();
  await expect(page.locator("h1")).toHaveText("思想、专业与研究");
  const topics = page.locator(".perspective-topics");
  await expect(topics.locator("details[open]")).toHaveCount(0);
  for (const label of ["我的思想", "我的专业", "我的研究"]) {
    await topics.locator("summary").filter({ hasText: label }).click();
    await expect(topics.locator("details[open]")).toHaveCount(1);
    await expect(topics.locator("details[open] summary")).toContainText(label);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  }
  await topics.locator("summary").last().click();
  await expect(topics.locator("details[open]")).toHaveCount(0);
});

test("旧的研究链接直达相应项目", async ({ page }) => {
  for (const id of ["book", "lab", "expert-os", "lrdf"]) {
    await page.goto(`/ming/expert-and-research#${id}`);
    await expect(page.locator(`#${id} a`)).toBeInViewport();
    await expect(page.locator("details[open]")).toHaveCount(1);
  }
});

test("手机点开书稿时直接定位到可见的项目卡片", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/ming/expert-and-research#book");
  await page.locator("#book a").click();
  await expect(page.locator(".evidence-card#project-book h3")).toBeInViewport();
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(page.locator("#project-book")).toHaveCount(1);
  await expect(page.locator("tr#project-book")).toBeVisible();
});
