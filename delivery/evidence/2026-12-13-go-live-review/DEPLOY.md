# 发布记录 · 2026-12-13

发布标识：`20261213-go-live`。合并提交 `c63ed1a`（PR #9），发布 tree 与分支提交 `4d67fc2` 相同。

## 发布内容（v12）

- 首页「看完整脉络」改指 `/ecosystem` 交互体系图（12 节点 / 10 关系）；删除重复且已被 Owner 否定的五步线性页 `/lineage` 与对应路由、页脚入口。
- ShengLuo 证据校正：2026-12-10 已推送私有备份分支并核对远端；证据分层随实际变化为内部记录 36 条、还没补上 2 条，总数 47 不变；核对日期更新为 2026-12-10。
- 其余页面内容与 v11 一致；证据页保持完整。

## 产物与校验

| 项目 | 读数 |
| --- | --- |
| 根 `index.html` | 2608B / `856446c8db6d` |
| JS | `index-BQ9SBSie.js` / `f67e4297fd07` |
| CSS | `index-BV_trHZN.css` / `f8669011aa2d` |
| 文件校验 | 12 个文件逐个 sha256 与构建产物一致（解包后 `sha256sum -c` 全 OK） |
| 旧资源保留 | 上一版 `index-BngULNWq.js`、`index-BweI_pIM.css` 仍 200，供缓存旧 HTML 的客户端使用 |
| 原子切换 | `current` → `releases/20261213-go-live`；nginx 未改、未 reload、未 restart |
| 路由验收 | `verify-root.mjs post` 34/34 PASS（根路径字节绑定、8 路由、301、404、canonical、MIME） |
| 渲染验收 | `render-check.mjs` 9/9 PASS（8 路由 + 手机 390 溢出 0；图片失败 0、console 0、请求失败 0） |
| Self Space | `/gui/` 21361B `564a76ed4b5c`、`/gui/space/` 11117B `3fd6452c65a4`，与基线一致；真实浏览器打开 0 错误 |
| `/health` | 241B，与基线一致 |
| 部署前基线 | root 2619B `2ce5c6380cd3`（上一版）；备份保存在服务器内部目录 |

## 回滚点

`current` 指回 `releases/20261125-ecosystem-2023`，无需 reload；旧 release 均保留。

## 走查结论

上线前走查见 [AUDIT.md](AUDIT.md)：Blocker 0；Major 2 已修复（线性脉络页、ShengLuo 过时证据）；Minor 1 为本地 Firefox 用例超时抖动，单独重跑与 CI 均通过。全量 Playwright 101 条通过。
## 原始输出

- 生产双验收原始输出：[production-verification.log](production-verification.log)（`verify-root` 34/34 + `render-check` 9/9，0 FAIL）。
- 生产首页截图：`screens/prod-1440-home.png`、`screens/prod-390-home.png`（2026-12-13 发布后实拍）。
