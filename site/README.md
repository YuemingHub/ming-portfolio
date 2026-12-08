# YUE MING ECOSYSTEM · 作品集源码

**正式入口：<https://ymai.me/>**

这是 `ming-portfolio` 的静态站点源码。2026-11-03 起正式入口为根路径；同一份构建也适用于 `/ming/` 历史入口、GitHub Pages 备份入口与其它子路径。

## 运行

要求 Node `^22.13.0 || >=24.0.0`。

```sh
npm ci
npm run dev
```

默认地址 <http://127.0.0.1:5173/>；同一份构建也可在 `/ming/` 子路径下运行。

## 构建

```sh
npm run build
```

构建产物在 `dist/`。资源使用相对路径（`vite.config.ts` 中 `base: "./"`），运行时根据地址识别 `/ming/`、`/ming-portfolio/` 或根路径；同一份产物不需要为不同入口分别构建。

部署要求（与根目录 `README.md`、`deploy/README.md` 一致）：

- 作品集由根路径静态目录承载；Self Space 由 `/gui/` 独立目录承载，两者互不接管。
- `/ming` 与 `/ming/*` 301 到根路径对应地址；深链尾斜杠 301 到无尾斜杠形式。
- 根目录保存可直接静态托管的构建结果，必须与 `site/dist` 一致（CI 校验）。
- 不修改 `/api/`、`/health`、`/api/wechat`；发布动作（nginx / DNS / 证书）需单独授权。

## 结构

- `src/site/`：站点内容、状态、证据、关系图与路由数据
- `src/pages/`：8 个页面
- `src/components/`：页面框架、体系图与状态组件
- `public/media/`：公开页截图
- `public/og-card.png`：分享卡片

## 数据边界

站点只展示公开页与内部记录支持的结论，不包含真实家庭数据、私有仓库链接或内部工程材料。Self Space 截图已于 2026-11-03 修复并补拍。详见站点 `/evidence` 页面。
