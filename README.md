# 崔秀彬兔子大王 · GitHub Pages 版

这是一个可独立部署到 GitHub Pages 的完整 Vite + React 项目，不依赖 ChatGPT 或任何内部托管环境。

## 项目内容

- `index.html`：HTML 入口
- `src/App.jsx`：React 页面与交互逻辑
- `src/styles.css`：全部页面样式
- `public/cuixiubin.jpg`：网页图片
- `.github/workflows/deploy.yml`：GitHub Pages 自动部署

## 本地运行

```bash
pnpm install
pnpm dev
```

## 生产构建

```bash
pnpm build
```

构建结果位于 `dist/`。Vite 已设置 `base: "./"`，因此资源路径兼容 GitHub Pages 的仓库子目录。

## 部署到 GitHub Pages

1. 在 GitHub 新建一个空仓库。
2. 将本项目全部文件推送到仓库的 `main` 分支。
3. 打开仓库 **Settings → Pages**。
4. 在 **Build and deployment** 的 Source 中选择 **GitHub Actions**。
5. 等待仓库 Actions 页面中的 `Deploy to GitHub Pages` 工作流完成。

发布地址通常为：`https://你的用户名.github.io/仓库名/`。
