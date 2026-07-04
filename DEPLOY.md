# 公网部署指南

当前项目推荐部署到 Vercel。

## 1. 提交到 GitHub

```bash
cd /Users/tianshuai/personal/miniprogram_generate/menu-generator-web
git init
git add .
git commit -m "init menu generator web prototype"
```

然后在 GitHub 新建仓库，并按 GitHub 页面提示执行 `git remote add` 和 `git push`。

## 2. 导入 Vercel

进入 Vercel 后选择：

```txt
Add New Project
Import Git Repository
```

如果仓库根目录就是 `menu-generator-web`，保持默认即可。

如果仓库根目录是 `miniprogram_generate`，需要设置：

```txt
Root Directory: menu-generator-web
```

## 3. Vercel 构建配置

项目已经包含 `vercel.json`，Vercel 会自动使用：

```txt
Install Command: pnpm install
Build Command: pnpm run build
Output Directory: dist
Framework Preset: Vite
```

部署成功后会得到一个公网地址，例如：

```txt
https://family-menu-generator-web.vercel.app
```
