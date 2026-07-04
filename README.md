# 有娃家庭 AI 一周三餐 Web 原型

这是正式微信小程序开发前的 React + Vite 前端原型，用于确认页面展示、核心流程和交互。

## 本地运行

```bash
cd /Users/tianshuai/personal/miniprogram_generate/menu-generator-web
npm install
npm run dev
```

打开 Vite 输出的本地地址，通常是：

```txt
http://localhost:5173
```

## Vercel 部署

将 `menu-generator-web` 目录作为项目根目录导入 Vercel：

```txt
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

## 当前原型范围

- 家庭画像填写
- 一周三餐菜单生成 mock
- 单餐替换 mock
- 菜谱详情弹窗
- 采购清单勾选和复制
- 本周营养总结
- 历史菜单入口与偏好本地保存
