# 首页补入 Owner 已批准公开的事实（2026-12-18）

Owner 2026-12-18 回复：`2000+ 家庭 / 33,488 条家长问题 / 35 岁西安` 可公开。此前线上只用了「2016 年起、十年一线」。

## 改动

- `site/src/pages/HomePage.tsx`
  - 首屏 kicker：`月明 · 家庭教育一线` → `月明 · 35 岁 · 西安 · 家庭教育一线`
  - 首屏副句：`2016 年起在家庭教育一线。` → `2016 年起在家庭教育一线，累计服务 2000+ 家庭、整理 33,488 条家长问题。`
- 根目录构建产物同步（`index.html`、`assets/index-BWFvu3uo.js`；CSS 未变）。

## 验证

- `cd site && npm run build` 通过；根产物与 `site/dist` 逐项一致（`cmp` / `diff -r`）。
- `npx playwright test`：101 passed、24 skipped、exit 0（日志存于本机备份目录，未入库）。
- Chromium 实测（`/ming/` 前缀）：三种宽度横向溢出均为 0（1440 / 768 / 390）；首屏文案与预期一致。
- 截图：`home-desktop-1440.png`、`home-tablet-768.png`、`home-mobile-390.png`。

## 上线（2026-12-18）

- PR #12 合并提交 `eec25dc`；CI 三项绿（Build+Playwright 3m19s）。
- release `20261218-owner-facts`：`sha256sum -c` 12/12 OK（根 `index.html` 2608B / `c87411d46e7c`，JS `index-BWFvu3uo.js` / `5b102c70c3df`）；保留上一版 JS `index-BQ9SBSie.js`；`current` 原子切换，未 reload / restart。
- 公网 `verify-root.mjs post` 34/34；`render-check` 9/9（8 路由 0 错误、手机 390 溢出 0）；`/gui/`、`/health` 与基线一致。
- 线上 Chromium 实读：kicker「月明 · 35 岁 · 西安 · 家庭教育一线」；副句含「累计服务 2000+ 家庭、整理 33,488 条家长问题」。
- 回滚点：`current` 切回 `20261213-go-live`（见 `delivery/06` §19）。
