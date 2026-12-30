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

test("首页来路区 · 精简后保留研究书名与入口", async ({ page }) => {
  await page.goto("/ming/", { waitUntil: "networkidle" });
  await expect(page.locator("#origin .p-origin-jiaming")).toHaveCount(0);
  await expect(page.locator("#origin")).not.toContainText("书稿整理修订中");
  await expect(page.locator("#origin")).not.toContainText("LRDF 研究中");
  await expect(page.locator("#origin")).not.toContainText("孩子兴致勃勃地给我们看她画的画");
  await expect(page.locator("#origin")).not.toContainText("把兴趣变成了任务");
  await expect(page.locator("#origin .p-origin-head h2")).toHaveText("先是在一线，后来才做家明。");
  await expect(page.locator("#origin .p-origin-copy > p").first()).toContainText("2016 年，我开始教孩子怎么学习。");
  await expect(page.locator("#origin .p-origin-copy > p").first()).toContainText("2021 年，我进入家庭教育一线。");
  await expect(page.locator("#origin .p-research-title")).toHaveText("我把这些问题写进了《先看清，再伸手》。");
  const bookLink = page.locator("#origin .p-research a.btn");
  await expect(bookLink).toContainText("看研究与我写的书");
  await expect(bookLink).toHaveAttribute("href", "/ming/expert-and-research");
  await expect(page.locator("#origin a", { hasText: "看书稿进度与限制" })).toHaveCount(0);
});

test("首页文案精简 · 必保信息与删重核对", async ({ page }) => {
  await page.goto("/ming/", { waitUntil: "networkidle" });

  const bodyChars = await page.evaluate(() =>
    (document.body.innerText || "").replace(/\s+/g, " ").trim().length,
  );
  expect(bodyChars).toBeLessThanOrEqual(2450);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);

  await expect(page.locator("#story .p-hero-lede")).toHaveCount(0);

  await expect(page.locator("#growth-view .p-values li").nth(2).locator("p")).toHaveText(
    "从孩子做得到的小事开始，练习自己选、去做，做完再回头看看，慢慢学会自己做主。",
  );
  await expect(page.locator("#method .p-dialog-close")).toHaveCount(0);
  await expect(page.locator("#method")).not.toContainText("同样是画画，孩子后来告诉我们的事，会改变我下一步怎么帮她。");
  await expect(page.locator("#method .p-dialog-side")).toHaveText(
    "听清楚，不等于不报班；报不报，等她把想说的说完，再一起决定。",
  );

  await expect(page.locator("#work .p-section-head h2")).toHaveText("我正在做的几件事。");
  await expect(page.locator("#work .p-section-head .p-lede")).toHaveText(
    "研究还在修订；这里只写真实进度，和哪些还不能保证。",
  );
  const workItems = page.locator("#work .p-work-item");
  await expect(workItems.nth(0).locator("h3")).toHaveText("LRDF");
  await expect(workItems.nth(0).locator(".p-tag")).toHaveText("研究中");
  await expect(workItems.nth(0).locator(".p-work-body")).toHaveText(
    "LRDF（生命恢复与发展研究）仍在研究中，不是已验证的结论，也不用于医疗诊断或治疗。",
  );
  await expect(workItems.nth(1).locator(".p-work-body")).toHaveText(
    "SSS 是家庭教育行业实践标准，分家长版《怎样挑选家庭教育服务》和同行实践版。",
  );
  await expect(workItems.nth(1).locator(".p-inline-body > p").nth(2)).toHaveText(
    "SSS 是行业实践标准，不是国家职业资格，也不能代替医疗、心理评估或治疗、学校评估、儿童保护这些专业职责。",
  );
  await expect(workItems.nth(2).locator(".p-work-body")).toHaveText("一本准备写给家长的读本。");
  await expect(workItems.nth(3).locator(".p-work-body")).toHaveText(
    "《孩子停下来的时候，他在做什么？》给家长打印试用：只记一个片段，留待下次对照。不是测评工具，不给孩子下结论。",
  );
  await expect(page.locator("#work .p-work-note")).toHaveCount(0);

  await expect(page.locator("#support .p-section-head h2")).toHaveText("两类成长支持。");
  await expect(page.locator("#support .p-section-head .p-lede")).toHaveText(
    "目标不同，可分开了解，也可一起商量。",
  );
  await expect(page.locator("#support .p-tag")).toHaveCount(0);
  const family = page.locator("#support-family");
  await expect(family.locator(".p-support-keywords")).toHaveText(
    "理解孩子 · 理清事实 · 先试一件小事 · 约好什么时候再看看",
  );
  await expect(family.locator(".p-support-list li")).toHaveText([
    "把家里反复发生的一件具体事说清楚；",
    "分清事实、家人的解释，还有仍然不知道的部分；",
    "找到一件家里实际做得到的事；",
    "过一段时间，再一起看看有什么变化、付出了什么、下一步怎么做。",
  ]);
  const youth = page.locator("#support-youth");
  await expect(youth.locator(".p-support-lede")).toHaveText(
    "借 AI 和真实做事的机会，陪青少年找兴趣、练能力，慢慢学会做主。",
  );
  await expect(youth.locator(".p-support-body > p").nth(0)).toHaveText(
    "面对的是青少年本人，主要是真人在支持。AI 只是工具，不是给孩子单独开的 AI 账号，也不会自动替家长看管孩子。",
  );
  await expect(youth.locator(".p-youth-paths dd").nth(3)).toHaveText(
    "在真实的学习任务里，找到卡在哪里，把大任务拆成小步，把想法变成下一步能做的事，做完再回头看看，也学着为自己的选择负责。",
  );
  await expect(page.locator("#support .p-support-safety > p")).toHaveText([
    "边界：不替代医疗诊断、心理治疗、学校评估或儿童保护服务。",
    "遇暴力、自伤/伤人风险、健康明显变化或安全担忧，先停下原计划，联系 110 / 120 或当地正规医院心理、精神卫生服务。",
    "AI 是工具，不替人做判断、行动或承担责任；未成年人需监护人知情、本人愿意，也不替家庭或青少年单方面定目标。",
  ]);
  await expect(page.locator("#support")).not.toContainText("方向 · 可沟通");

  const familyCopy = page.locator("#jiaming .p-family-copy");
  await expect(familyCopy.locator("p.p-lede")).toHaveText(
    "家明是家庭空间里的 AI 助手，不是真人顾问，也不是月明本人。它有单独的入口，不属于上面的真人服务。",
  );
  await expect(familyCopy.locator("p:not(.p-lede):not(.p-note)")).toHaveText(
    "想先把家里的一件小事说清楚，可以跟家明聊聊。它陪你把来路、当前路、未来路分开看；它会记错，你可以直接纠正。",
  );
  await expect(familyCopy.locator("p.p-note")).toContainText("家明不做诊断，不替代医疗或紧急救助");
  await expect(familyCopy.locator("p.p-note")).toContainText("110 / 120");
  await expect(familyCopy.locator(".p-ai-tag")).toHaveText("家明 · AI");
  const demo = page.locator("#jiaming .p-demo");
  await expect(demo.locator(".p-demo-head")).toHaveCount(0);
  await expect(demo.locator(".p-demo-caption")).toHaveText("家明怎样理解一个家。");
  await expect(demo.locator(".p-demo-node-copy span")).toHaveText([
    "从头到尾理清楚。",
    "分清已知、未知和推测。",
    "把可能的方向摆出来，不替家里做决定。",
    "做不做、什么时候做，由家里人定。",
  ]);
  await expect(demo.locator(".p-demo-foot")).toHaveText(
    "功能示意 · 非真实家庭记录 · 非软件截图 · 不可点",
  );
  await expect(page.locator("#jiaming .p-family-copy")).not.toContainText("也就是事情怎么走到今天");

  const building = page.locator("#jiaming .p-building");
  await expect(building.locator(".p-section-head .p-lede")).toHaveCount(0);
  await expect(building).not.toContainText("一个家庭空间，一个事业入口");
  await expect(building.locator(".p-building-links li").nth(0).locator("p")).toHaveText(
    "用「我与自己 / 我与家庭 / 我与世界」解释三个入口。",
  );
  await expect(building.locator(".p-building-links li").nth(1).locator("p")).toHaveText(
    "说出来、留下、回来：关掉窗口不会丢，以后还能回来。",
  );
  await expect(building.locator(".p-building-links li").nth(2).locator("p")).toHaveText(
    "按「你想做什么事」选入口，零基础也能上手；每个入口写清工具、第一步和限制。",
  );
  await expect(building.locator(".p-building-links li").nth(3).locator("p")).toHaveText(
    "各自独立，没有统一登录，也不共享数据或记忆。",
  );
  await expect(page.getByText("没有统一登录，也不共享数据或记忆", { exact: false })).toHaveCount(1);

  const contact = page.locator("#contact");
  await expect(contact.locator(".p-contact-card").nth(0).locator("p.p-note")).toHaveText(
    "第一次联络，不用孩子真名、学校、截图和病历。",
  );
  await expect(contact.locator(".p-contact-card").nth(1).locator("h3")).toHaveText("合作与交流");
  await expect(contact.locator(".p-contact-card").nth(1).locator("p").first()).toHaveText(
    "带一段去掉个人信息的家长提问来，一起分清事实和猜测，再试写一版老师能直接用的回复。",
  );

  const footer = page.locator("footer.site-footer");
  await expect(footer).not.toContainText("三个空间");
  await expect(footer.locator(".footer-meta p").nth(0)).toHaveText(
    "本站不放统计或追踪工具，也不用外部字体；你填写的内容只留在自己的设备里，不会被收集或上传。",
  );
  await expect(footer.locator(".footer-icp a")).toHaveText("陕ICP备2026014869号-2");
  await expect(footer.locator(".footer-icp a")).toHaveAttribute("href", "https://beian.miit.gov.cn/");
  await expect(footer.locator(".footer-icp a")).toHaveAttribute("target", "_blank");
});
