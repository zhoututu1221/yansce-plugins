# 言戏 · 扩展插件（自由扩展架构）

言戏插件采用类 Cordis / DeepSeek Harness 的**可组合、可逆扩展架构**：插件直接挂载到言戏前端界面与工作区上下文中，可以自由新增独立页面、不锁屏侧边栏、页面内嵌挂件、右键菜单、全局主题样式、快捷键和自定义服务，停用或卸载时所有副作用自动干净撤回。AI 服务密钥仍由桌面端 Rust 后端保管，不会暴露给前端或插件。

## 快速开始

```sh
# 1. 免构建纯 JS 模板（直接嵌入分镜表顶部）
pnpm plugin:create my-widget inline-widget

# 2. React + TypeScript 深度魔改模板（独立页面 + 非模态侧边栏 + 右键菜单 + 主题样式）
pnpm plugin:create my-mod react-mod

# 本地热重载调试（保存即自动更新，不丢编辑器状态）
pnpm plugin:dev my-mod

# 校验与打包（输出目录可直接本地导入桌面端）
pnpm plugin:check my-mod
pnpm plugin:build my-mod
```

## 清单结构 (`manifest.json`)

```json
{
  "manifestVersion": 3,
  "id": "my-mod",
  "name": "我的魔改插件",
  "version": "1.0.0",
  "minAppVersion": "0.5.0",
  "author": "local",
  "category": "tool",
  "description": "自由扩展言戏界面与工作流",
  "main": "index.js",
  "styles": ["style.css"],
  "assets": []
}
```

- `main`：ES Module 入口文件（`.js` / `.mjs`），导出 `activate(ctx)`（或 `export default function(ctx)`）。若项目中有 `src/index.tsx` / `src/index.ts`，`pnpm plugin:build` 会自动打包并复用宿主 React 19 实例。
- `styles`：可选 CSS 文件列表，启用时自动注入页面，停用/卸载自动移除。
- `contributes.providerPresets`：AI 服务商预设 JSON（可与 `main` 共存或单独提供）。

## 核心能力 (`ctx`)

| 能力 | API | 说明 |
| --- | --- | --- |
| 页面插槽 | `ctx.ui.registerSlot(name, reg)` | 直接嵌入 `storyboard.top`、`storyboard.row.footer`、`episode.header.actions`、`home.top`、`app.overlay` 等 18 个扩展位，支持 `append` / `prepend` / `replace` |
| 非模态侧边栏 | `ctx.ui.registerPanel` / `openPanel` / `togglePanel` | 贴右侧打开，**不锁死主界面**，可调宽度，支持多标签切换 |
| 独立页面 | `ctx.ui.registerPage` | 自动注册 `/ext/:pluginId/:pageId` 路由，可选显示在顶栏导航 |
| 右键菜单 | `ctx.ui.registerContextMenu('shot', ...)` | 向分镜行右键菜单追加自定义操作 |
| 全局样式 | `ctx.ui.addStyle(css)` | 动态注入主题/布局 CSS，卸载自动撤回 |
| 可选弹窗 | `ctx.ui.openModal(...)` | 按需打开弹窗 |
| 快捷键命令 | `ctx.commands.register({ id, title, shortcut, run })` | 注册全局快捷键与命令 |
| 工作区读写 | `ctx.workspace.*` / `ctx.studio.*` | 读取与订阅快照、选区、事件，调用共享业务与 AI 提交服务 |
| 持久化存储 | `ctx.storage.get/set/delete/getJSON/setJSON` | 按工作区保存在 SQLite `plugin_storage` 表，随工作区迁移与备份 |
| 服务扩展/覆写 | `ctx.services.provide / get / override` | 跨插件共享服务，或可逆覆写已有服务 |
| 后台工作流 | `ctx.workflow.launch(...)` | 桌面端 SQLite 断点防重复计费 + FFmpeg 视频合成 |
