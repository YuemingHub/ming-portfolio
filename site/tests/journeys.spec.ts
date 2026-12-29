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

test("首页说人话文案 · 19 条定稿与来路区条目核对", async ({ page }) => {
  await page.goto("/ming/", { waitUntil: "networkidle" });

  await expect(page.locator("#growth-view .p-section-head .p-lede")).toHaveText(
    "先守住安全与尊重，再谈责任感、自主，还有一个人慢慢长大的样子。",
  );
  await expect(page.locator("#growth-view .p-values li").nth(2).locator("p")).toHaveText(
    "从孩子做得到的小事开始，练习自己选、自己去做，做完再回头看看，慢慢学会自己做主。",
  );
  await expect(page.locator("#method .p-dialog-body > p").nth(1)).toHaveText(
    "她画了画，还想和我们说点什么。至于是想学画，还是想讲故事，光凭这一句话还看不出来。",
  );

  await expect(page.locator("#work .p-section-head h2")).toHaveText("我正在做的几件事。");
  await expect(page.locator("#work .p-section-head .p-lede")).toHaveText(
    "研究还在修订。下面写的是它们现在真实的进度，以及哪些还不能保证。",
  );
  const sss = page.locator("#work .p-work-item").nth(1);
  await expect(sss.locator(".p-work-body")).toHaveText(
    "SSS 提出的家庭教育行业实践标准，分两个版本：给家长看的《怎样挑选家庭教育服务》，和给同行看的实践版。",
  );
  await expect(sss.locator(".p-inline-body > p").nth(1)).toHaveText(
    "同行版写清了服务要求、专业边界和培训安排；里面的案例是去掉个人信息、综合几个案例写成的，不用来证明效果。",
  );
  await expect(sss.locator(".p-inline-body > p").nth(2)).toHaveText(
    "SSS 是行业实践标准，不是国家职业资格，也不能代替医疗、心理评估或治疗、学校评估、儿童保护这些专业职责。",
  );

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
  await expect(family.locator(".p-support-body > p").nth(1)).toHaveText(
    "怎么支持，可以跟着家里的情况调整；如果某个安排让家里太累，就换成一件做得到的事。",
  );

  const youth = page.locator("#support-youth");
  await expect(youth.locator(".p-support-lede")).toHaveText(
    "借助 AI 和真实做事的机会，陪青少年找到兴趣、练出能力，慢慢学会自己做主。",
  );
  await expect(youth.locator(".p-support-body > p").nth(0)).toHaveText(
    "面对的是青少年本人，主要是真人在支持。AI 只是工具，不是给孩子单独开的 AI 账号，也不会自动替家长看管孩子。",
  );
  const paths = youth.locator(".p-youth-paths dd");
  await expect(paths.nth(0)).toHaveText("先看他对什么愿意长久花心思，再一起找真正能试一试的机会。");
  await expect(paths.nth(1)).toHaveText("学怎么用 AI 做事：提问、判断、核对、修改，也自己承担结果。");
  await expect(paths.nth(3)).toHaveText(
    "在真实的学习任务里，找到卡在哪里，把大任务拆成小步，把想法变成下一步能做的事，做完再回头看看，也学着为自己的选择负责。",
  );
  await expect(youth.locator(".p-youth-paths + p")).toHaveText(
    "方式：可以在西安见面，也可以线上。先了解青少年本人愿不愿意、准备得怎么样，以及家里的情况，再一起定目标。西安线下见面的场地、陪同和安全安排，会先和监护人、青少年本人确认。",
  );
  await expect(page.locator("#support .p-support-safety > p").nth(1)).toHaveText(
    "如果遇到暴力、有人可能伤害自己或别人、健康上出现明显变化，或者你担心孩子的安全，请先停下原来的教育计划，及时联系 110 / 120 或当地正规医院的心理、精神卫生服务。",
  );

  const familyCopy = page.locator("#jiaming .p-family-copy");
  await expect(familyCopy.locator("p.p-lede")).toHaveText(
    "家明是家庭空间里的 AI 助手，不是真人顾问，也不是月明本人。它有单独的入口，不属于上面的真人服务。",
  );
  await expect(familyCopy.locator("p:not(.p-lede):not(.p-note)")).toHaveText(
    "如果你想先把家里的一件小事说清楚，可以跟家明聊聊。它陪你把来路、当前路和未来路分开看——也就是事情怎么走到今天、现在怎么看、下一步有哪些可能；它也会记错，家长可以直接纠正，怎么做由家里人自己决定。",
  );
  const demo = page.locator("#jiaming .p-demo");
  await expect(demo.locator(".p-demo-node-copy span")).toHaveText([
    "把事情从头到尾理清楚。",
    "分清哪些已经知道、哪些还不知道、哪些只是推测。",
    "把可能的方向摆出来，不替家里做决定。",
    "它说错了可以直接改；做不做、什么时候做，由家里人定。",
  ]);
  await expect(demo.locator(".p-demo-foot")).toHaveText(
    "这只是一张示意图，不是软件截图，也不是真实的家庭记录；图里没有可以点的对话框。",
  );

  const building = page.locator("#jiaming .p-building");
  await expect(building.locator(".p-section-head .p-lede")).toHaveText(
    "一个家庭空间，一个事业入口，还有我自己的空间。",
  );
  await expect(building).not.toContainText("两个我自己的空间");
  await expect(building.locator(".p-building-links li").nth(2).locator("p")).toHaveText(
    "按「你想做什么事」选入口，零基础也能上手；每个入口先用什么工具、第一步做什么、有什么限制，都写清楚。",
  );

  const contact = page.locator("#contact .p-contact-card").nth(1);
  await expect(contact.locator("h3")).toHaveText("合作与交流");
  await expect(contact.locator("p").first()).toHaveText(
    "你可以带一段去掉个人信息的家长提问来，我们一起看哪些是事实、哪些是猜测，再试着写一版老师能直接用的回复。",
  );
  await expect(page.locator("footer .footer-meta p").nth(1)).toHaveText(
    "本站不放统计或追踪工具，也不用外部字体；你在页面上填写的内容只留在你自己的设备里，不会被收集或上传。",
  );
});
