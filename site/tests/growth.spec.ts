import { expect, test } from "@playwright/test";

test("成长顾问 · 从首页进入、切换示例、了解服务并联系", async ({ page }) => {
  await page.goto("/ming/");
  await page.getByRole("link", { name: "青少年成长顾问" }).click();
  await expect(page).toHaveURL(/\/ming\/#growth$/);
  const section = page.getByRole("region", { name: "青少年私人成长顾问" });
  await expect(section).toBeInViewport();
  await expect(section.getByRole("button", { pressed: true })).toHaveText("画故事书");
  await expect(section).toContainText("小狗已经到月亮上");
  for (const [button, text] of [["做小游戏", "她定规则"], ["探索生活", "排队人数"]]) {
    await section.getByRole("button", { name: button }).click();
    await expect(section.getByRole("button", { pressed: true })).toHaveText(button);
    await expect(section).toContainText(text);
  }
  await section.locator("summary").click();
  await expect(section.getByText(/事先和孩子约好/)).toBeVisible();
  const link = await section.getByRole("link", { name: /发邮件咨询/ }).getAttribute("href");
  const email = new URL(link!);
  expect(email.protocol).toBe("mailto:");
  expect(email.pathname).toBe(await section.getByRole("link", { name: /@/ }).textContent());
  expect(email.searchParams.get("subject")).toBe("咨询青少年私人成长顾问");
  await expect(section.locator("form, input, textarea")).toHaveCount(0);
});

test("成长顾问 · 窄屏直达及从站内其他页面进入", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/ming/#growth");
  const heading = page.getByRole("heading", { name: "青少年私人成长顾问" });
  await expect(heading).toBeInViewport({ ratio: 1 });
  await page.goto("/ming/cooperation");
  await page.getByRole("button", { name: "目录" }).click();
  await page.getByRole("navigation", { name: "移动端主导航" }).getByRole("link", { name: /成长顾问/ }).click();
  await expect(heading).toBeInViewport({ ratio: 1 });
  await expect(page.locator(".mobile-nav")).toBeHidden();
  for (const button of ["画故事书", "做小游戏", "探索生活"]) {
    await page.getByRole("button", { name: button }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  }
});
