# Xiaohongshu Mobile Link

一个基于 Vite、React 和 TypeScript 的前端项目。

## 本地运行

确保本机已安装 Node.js 和 npm。

```bash
npm install
npm run dev
```

启动后，按终端提示打开本地地址，通常是 `http://localhost:5173/`。

## 构建

构建命令：

```bash
npm run build
```

构建输出目录：

```text
dist
```

本地预览生产构建：

```bash
npm run preview
```

## Vercel 部署

1. 将项目推送到 GitHub、GitLab 或 Bitbucket。
2. 在 Vercel 新建项目并导入该仓库。
3. 保持框架预设为 `Vite`，或手动填写：
   - Install Command: `npm install`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. 点击 Deploy。

后续推送到默认分支后，Vercel 会自动重新构建并发布。

## Cloudflare Pages 部署

1. 将项目推送到 GitHub 或 GitLab。
2. 在 Cloudflare Dashboard 进入 Workers & Pages，创建 Pages 项目。
3. 连接仓库并选择该项目。
4. 构建设置填写：
   - Framework preset: `Vite`
   - Build command: `npm run build`
   - Build output directory: `dist`
5. 保存并部署。

后续推送到绑定分支后，Cloudflare Pages 会自动重新构建并发布。

## GitHub Pages 静态部署

GitHub Pages 可以直接发布 `npm run build` 生成的 `dist` 静态文件。推荐使用 GitHub Actions 自动部署。

在仓库中创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install dependencies
        run: npm install

      - name: Build
        run: npm run build

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

然后在 GitHub 仓库设置中进入 Pages，将 Source 选择为 `GitHub Actions`。

如果部署到项目页，例如 `https://用户名.github.io/仓库名/`，需要在 `vite.config.ts` 中设置 `base: '/仓库名/'`，否则静态资源路径可能无法正确加载。
