# KB Atlas · 个人 CS & AI 知识体系可视化

极简 Notion / PPT 讲义风知识可视化站点（React 19 + TypeScript + Vite 8 + Tailwind v4），支持暗黑/浅色双主题、点击式术语弹窗、轻量 SVG 内存示意图与交互步进小动画、侧滑抽屉双视图（**按体系树** / **按 8 周路线**）。

- 当前已迁移样板卡：**`Py-01` 对象模型与生命周期**（源自 `CS/Python/1. 对象模型与生命周期.md` v1.1）
- 目录已预置：`CS`（5 大模块 35 张卡：`23 core + 12 ext`）及预留 `AI`（5 大子域：LLM / PostTraining / Agent / Multimodal / Infrastructure）

## 本地开发

```bash
npm install
npm run dev
```

## 静态构建与 GitHub Pages

已配置 `base: './'`，可直接构建静态产物部署至 GitHub Pages 或任意子路径：

```bash
npm run build
```
