# vapor-ui 文档站点

基于 [VitePress](https://vitepress.dev/) 构建的组件库文档，部署在 GitHub Pages。

## 本地开发

```bash
cd docs
npm install
npm run dev      # 开发服务器，默认 http://localhost:5173
npm run build    # 构建到 .vitepress/dist
npm run preview  # 本地预览构建产物
```

## 部署

`.github/workflows/deploy-docs.yml` 在推送到 `main` 且 `docs/**` 有改动时自动构建，并通过 GitHub Actions 发布到 GitHub Pages。

首次启用需在 GitHub 仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。之后每次推送文档改动会自动重新部署。

## 结构

```
docs/
├── .vitepress/
│   ├── config.mts        # VitePress 配置（导航 / 侧边栏 / base）
│   └── dist/             # 构建产物（gitignore）
├── public/
│   └── favicon.svg
├── index.md              # 首页（hero + features）
├── guide/                # 指南
│   ├── getting-started.md
│   ├── props-convention.md
│   ├── theming.md
│   └── changelog.md
└── components/           # 组件文档（每个组件一页）
    ├── button.md
    ├── text.md
    ├── tag.md
    ├── card.md
    ├── cell.md
    ├── input.md
    ├── tree.md
    └── icon.md
```

## base 路径

`config.mts` 的 `base` 设为 `/vapor-ui/`，与 GitHub Pages 项目站点地址 `https://<user>.github.io/vapor-ui/` 对应。若仓库名变更，需同步修改 `base` 与 `head` 中的 favicon 路径。

## 目录根缓存

GitHub Pages 的 CDN（Fastly）会缓存站点路径。若曾在 Pages 设置里配置过自定义域名又移除，`/vapor-ui/` 目录根可能被边缘节点缓存成旧的 301 重定向，且无显式过期头、短期内不会自愈（`index.html` 及各子页面不受影响）。触发一次重新部署（推送任意 `docs/` 改动）会用新构建产物覆盖该路径缓存，恢复根路径 200。
