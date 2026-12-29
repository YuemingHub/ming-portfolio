import { test, expect } from "@playwright/test";

test("旅程 1 · 机构合作方：先看机构服务，再生成一页简报", async ({ page }, testInfo) => {
  await page.goto("/ming/institution", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1 })).toContainText("家庭教育机构");

  await page.getByRole("link", { name: "联系与合作" }).first().click();
  await expect(page).toHaveURL(/\/ming\/cooperation/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("先看真实资产");

  const form = page.locator(".brief-form");
  await form.locator("select").selectOption({ label: "家庭教育机构" });
  await form.locator("textarea").nth(0).fill("首咨之后，家长在 7 天内流失。");
  await form.locator("textarea").nth(1).fill("先用一次真实服务断点做 30 天小样本试点。");

  const preview = await page.locator(".brief-output textarea").inputValue();
  expect(preview).toContain("家庭教育机构");
  expect(preview).toContain("7 天内流失");
  expect(preview).toContain("30 天小样本试点");
  expect(preview).toContain("未发送、未保存");

  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("button", { name: "复制这份简报" }).click();
  await expect(page.locator(".brief-status")).toContainText("已复制");
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied.replace(/\r\n/g, "\n")).toBe(preview.replace(/\r\n/g, "\n"));

  await page.screenshot({ path: testInfo.outputPath("journey-1-institution.png"), fullPage: false });
});

test("旅程 2 · 技术评估者：核对体系关系与验证中状态", async ({ page }, testInfo) => {
  await page.goto("/ming/ecosystem", { waitUntil: "networkidle" });
  await expect(page.locator("body")).toContainText("公开链接");
  await expect(page.locator("body")).toContainText("不是数据流");
  await expect(page.locator("body")).toContainText("公开导航链接不等于数据互通");

  await page.goto("/ming/evidence", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /^正在验证/ }).click();
  await expect(page.locator(".filter-result")).toHaveText("显示 5 / 16 条记录");
  await expect(page.locator(".evidence-table tbody tr")).toHaveCount(5);
  await expect(page.getByRole("button", { name: /^还不能发布 0$/ })).toBeVisible();

  await page.screenshot({ path: testInfo.outputPath("journey-2-technical.png"), fullPage: false });
});

test("旅程 3 · 家庭用户：只走公开入口，不触发登录或数据采集", async ({ page }, testInfo) => {
  await page.goto("/ming/spaces#family", { waitUntil: "networkidle" });
  await expect(page.locator("#family")).toBeVisible();
  await expect(page.locator("#family")).toContainText("让家庭被理解");
  await expect(page.locator("body")).toContainText("登录后的家庭页面与真实家庭数据不在本站展示");

  expect(await page.locator("input[type=password]").count()).toBe(0);
  expect(await page.locator("form").count()).toBe(0);
  const external = page.getByRole("link", { name: /打开 ymai\.love/ }).first();
  await expect(external).toHaveAttribute("href", "https://ymai.love");

  await page.screenshot({ path: testInfo.outputPath("journey-3-family.png"), fullPage: false });
});

test("旅程 4 · 研究/写作者：从专业页进入研究资产与证据", async ({ page }, testInfo) => {
  await page.goto("/ming/expert-and-research", { waitUntil: "networkidle" });
  for (const text of ["Expert OS", "LRDF", "Family Reality Lab", "家长读本"]) {
    await expect(page.locator("body")).toContainText(text);
  }
  await expect(page.locator("body")).toContainText("未关闭");

  await page.goto("/ming/evidence", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /^研究 \/ 理论探索/ }).click();
  await expect(page.locator(".filter-result")).toHaveText("显示 3 / 16 条记录");
  await expect(page.locator(".evidence-table tbody tr")).toHaveCount(3);

  await page.screenshot({ path: testInfo.outputPath("journey-4-research.png"), fullPage: false });
});

test("旅程 5 · 技术评估者：核对 MKI 与 ShengLuo 的接入边界", async ({ page }, testInfo) => {
  await page.goto("/ming/agent-space#connected-projects", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { name: "先接入，再验证。" })).toBeVisible();
  await expect(page.locator(".connected-card")).toHaveCount(2);
  await expect(page.locator(".connected-card").nth(0)).toContainText("真实知识读取与公众可用性仍未验证");
  await expect(page.locator(".connected-card").nth(1)).toContainText("公开安装不等于当前版本已验证");
  await expect(page.locator(".connected-card .status-zh")).toHaveText(["正在验证", "正在验证"]);
  await page.locator("#connected-projects").scrollIntoViewIfNeeded();
  await page.screenshot({ path: testInfo.outputPath("journey-5-connected-projects.png"), fullPage: false });

  await page.locator(".connected-card").nth(0).getByRole("link", { name: "查看证据与限制" }).click();
  await expect(page).toHaveURL(/\/ming\/evidence#project-mki$/);
  await expect(page.locator(".evidence-layer > b")).toHaveText(["9", "36", "2"]);
  const mki = page.locator("#project-mki");
  await expect(mki).toContainText("MKI");
  await expect(mki).toContainText("不能宣称公众可用或已被真实采用");
  await expect(mki.getByText("VALIDATION", { exact: true })).toBeVisible();
  await expect(mki.getByRole("link", { name: /MKI 源码仓/ })).toHaveAttribute(
    "href",
    "https://github.com/YuemingHub/MKI-Ming-Knowledge-Intelligence",
  );

  const shengluo = page.locator("#project-shengluo");
  await expect(shengluo).toContainText("发布用的仓库，不是开发主仓");
  await expect(shengluo.getByText("VALIDATION", { exact: true })).toBeVisible();
  await expect(shengluo.getByRole("link", { name: "dsh-shengluo 发布仓库" })).toHaveAttribute(
    "href",
    "https://github.com/YuemingHub/dsh-shengluo",
  );
});

test("首页来路区 · 家明三段定稿文案与标签", async ({ page }) => {
  await page.goto("/ming/", { waitUntil: "networkidle" });
  const block = page.locator("#origin .p-origin-jiaming");
  await expect(block).toBeVisible();
  const data = await block.evaluate((el) => {
    const paragraphs = [...el.children]
      .filter((child) => child.tagName === "P")
      .map((p) => {
        const clone = p.cloneNode(true) as HTMLElement;
        const tag = clone.querySelector(".p-tag")?.textContent?.trim() ?? "";
        clone.querySelector(".p-tag")?.remove();
        return { text: (clone.textContent ?? "").trim(), tag };
      });
    const tag = el.querySelector(".p-tag.p-ai-tag");
    return {
      paragraphs,
      tagText: tag?.textContent?.trim() ?? "",
      tagVisible: tag ? !!(tag as HTMLElement).offsetWidth : false,
      oldCopyPresent: /也因为一次谈话结束后|家里的日子还在继续|只留下第一次的判断|一个家庭 AI 助手/.test(el.textContent ?? ""),
    };
  });
  expect(data.tagText).toBe("家明 · AI 助手");
  expect(data.tagVisible).toBe(true);
  expect(data.oldCopyPresent).toBe(false);
  expect(data.paragraphs).toEqual([
    { text: "这也是我后来做家明的原因。", tag: "家明 · AI 助手" },
    {
      text: "一次谈话总有结束的时候，但一个家庭的生活还在继续。上周，孩子兴致勃勃地给我们看她画的画，我们想着要不要给她报个画画班。过了几天才发现，她其实更享受想画的时候就画一会儿，画完又去做别的事情。",
      tag: "",
    },
    {
      text: "如果我们急着把一次喜欢变成一项培养计划，反而可能错过孩子原本简单的快乐，把兴趣变成了任务。",
      tag: "",
    },
  ]);
});
