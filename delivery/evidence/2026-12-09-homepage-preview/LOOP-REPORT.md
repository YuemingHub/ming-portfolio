# 预览循环记录 · 2026-12-09

> 用途：记录「做 → 发现问题 → 修 → 再审」这一轮的现场问题与处理，供下一轮直接接着做，也供 Owner / GPT 统一裁定。
> 对应 Draft PR：<https://github.com/YuemingHub/ming-portfolio/pull/9>（未合并、未部署）。
> 本文件只记录事实与决定；不重复站点内容，不新建第二份计划。

## 0. 本轮边界

- 只收敛首页前三屏：月明是谁 / 正在做什么 / 真实成果 / 如何合作。
- 不合并、不部署；不改 nginx / DNS / 证书；不碰 `/gui/`、`/api/`、`/health`。
- 不使用 PR #4；Issue #1 保持 OPEN。
- 身份内容只用已公开的本人原话（`archive/pre-qoder-2026-11-02/index.html`），不新编。

## 1. 已做的两轮

### 第一轮（对外可见的首屏改动）

1. 首屏补回「我是月明（Ming）…」身份段（逐字取自旧版已公开首页）。
2. 主张句改为第一人称：「我想做成的一件事：让普通人花最小的成本，借到世界上已经存在的优秀 AI 能力……」
3. 首屏补一行「想合作？看合作方式」入口（手机端可见）。
4. 手机端体系图由三列挤排改为两行布局（标题、节点、状态不再竖排/截断）。
5. 同步根目录构建产物（`index.html` / `assets/`）。

### 第二轮（自查后修复，不改页面观感）

6. `site/README.md` 仍写旧入口 `/ming/` 与旧部署规则，与根路径现状冲突 —— 已改为根路径 + `/gui/` 独立 + `/ming` 301，并删掉过期的 `EVIDENCE_PENDING` 说明。
7. 补拍 768 / 1024 宽度基线，确认无横向溢出、首屏结构正常。
8. Agent Space 侧发现并修复两处真实问题（见 §3）。

## 2. 过程中发现的问题

| # | 问题 | 怎么发现 | 处理 | 状态 |
|---|---|---|---|---|
| 1 | 首屏看不到「月明是谁」，只像机构品牌 | 陌生人视角看首屏截图 | 补回 archive 中已公开的本人原话；不编造 | 已修 |
| 2 | 手机端体系图把「研究与知识」等标题挤成竖排 | 390×844 截图 | ≤620px 改为两行布局，状态另起一行 | 已修 |
| 3 | `site/README.md` 写「正式入口 /ming/」并说作品集部署在子路径 | 与根 README、deploy/README 对照 | 改为根路径；部署约束与根 README 对齐 | 已修 |
| 4 | Agent Space 项目登记把 Ming Portfolio 现状指向 `evidence/VERIFICATION.md`，该文件不存在 | 按登记去找，`find` 无结果 | 指针改为 `README.md` + `deploy/README.md` + `delivery/` | 已修 |
| 5 | 开发日志 600 行硬顶，导致每次写日志都要压缩历史 | 本轮为加一条日志压缩了 11-18 条目 | 2026-12 前条目原样归档到 `历史/开发日志-2026-12前.md`，主日志 219 行 | 已修 |
| 6 | 线上页面 `<meta name="robots" content="noindex, nofollow">`，搜索引擎不收录 | 抓取线上 index.html | 未改。是否开放收录属对外发布决定 | **待 Owner** |
| 7 | PR #4 落后 main 9 个提交且 CONFLICTING | `gh pr view 4` | 未使用、未合并、未关闭 | 保持原状 |
| 8 | Issue #1 是历史 Owner Intent，描述里的入口/架构已过期 | `gh issue view 1` | 只作为意图来源，不回写旧事实；本 PR 引用不关闭 | 保持 OPEN |
| 9 | 本机 ming-portfolio 主检出落后远端 38 个提交（但无本地独有提交） | `git rev-list --left-right` | 未动主检出；从 `origin/main` 开隔离工作树 | 已隔离 |

## 3. Agent Space 实际验证（不是报告词）

| 能力 | 结果 | 证据 |
|---|---|---|
| 入口恢复 | PASS：从 `ENTRY.md` 冷启动，跑 `resolve-reality` | 入口指向 `D:\服务器\repos\agent-space`，与 origin/main 一致 |
| 现实解析 | PASS：经 `SOURCES.md` + `00_索引/项目登记.md` 独立找到 `YuemingHub/ming-portfolio`，未依赖外部喂路径 | 项目登记 B 类第 5 行 |
| 现场核对 | PASS：main `38cba61`、线上 index.html 哈希 `2ce5c638…` 与仓库根一致、构建产物可复现 | 三份比对（index/favicon/og/assets/media）全过 |
| 能力借用 | PASS：用仓库既有 Vite/Playwright/审计脚本，未新建工具或平台 | `npm run build`、`npx playwright test`、`scripts/audit-repo.mjs` |
| 执行 | PASS：首页首屏最小改动 + 双端截图 + 测试全绿 | 本地 101 passed / 24 skipped / 0 failed |
| 独立验收 | 待最终 SHA：由独立 Checker 复核并写 PR 评论 | 见 PR #9 评论 |
| 回流 | PASS：源码、根产物、证据都回到 ming-portfolio 仓库分支 | `feat/homepage-owner-preview-20261209` |
| Owner 负担 | 本轮 0 次技术操作要求 | 唯一请求见 §5 |

## 4. 验证记录

- `npm ci && npm run build`：通过；根产物与 `site/dist` 逐项一致。
- 线上 vs 仓库：`https://ymai.me/` 的 index.html 与 main 根 index.html SHA-256 相同。
- Playwright 全量：101 passed / 24 skipped / 0 failed（chromium / webkit / firefox / journeys / mobile）。
- `node scripts/audit-repo.mjs`：PASS。
- 宽度：1440 / 1024 / 768 / 390 均无横向溢出（`scrollWidth == clientWidth`）。
- GitHub CI：以 PR #9 检查页为准（本地结果不作为远端已绿的替代）。

## 5. 待 Owner / GPT（最多三条，大白话）

1. **首屏像不像你**：打开预览看首页前三屏，回答「像不像你真正想表达的自己和正在做的事情？」——不需要说技术意见。
2. **要不要让搜索引擎收录**：现在线上是 `noindex`。A 先保持（不公开收录）；B 改成可收录并补 sitemap（需要单独发布授权）。默认不动，等你说 B 才做。
3. **PR #4 怎么办**：已冲突、落后 9 个提交。A 先留着；B 关闭；C 由下一轮评估重开。默认 A。

## 6. 下一轮循环规则

1. 先读本文件，再看 PR #9 最新状态。
2. 每个新问题加一行 §2（问题 / 发现方式 / 处理 / 状态），修完补验证。
3. 修完重跑：build 一致性、相关 Playwright、宽度检查。
4. 仅在「确实需要 Owner 价值判断或发布授权」时进 §5；其它技术问题自行修。
