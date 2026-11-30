# 更新日志

记录 vueleaflet 组件库和官网的重要改动。也可查看 [英文更新日志](https://github.com/brandonxiang/vueleaflet/blob/HEAD/CHANGELOG.md) 或阅读[官网中文版](https://vueleaflet.brandonxiang.top/changelog/?lang=zh-CN)。

## 未发布

暂无未发布的改动。

## 4.0.0-beta.2 — 2026-11-30

此版本是 npm `next` 标签下的 Leaflet 2 预览版。默认 `latest` 标签仍指向使用 Leaflet 1 的稳定版。

### 新增

- 新增支持瓦片取消的 `LGridLayer`、挂载现有 Leaflet 图层的 `LNativeLayer`，以及通过插槽提供实例的 `LIcon`、`LDivIcon`、`LCanvas`、`LSVG`。自定义瓦片示例无需瓦片服务器，即可体验这六个组件。
- 官网新增中英双语更新日志，可直接查看 npm 上已发布的版本。
- 完善双语组件参考，补齐转发的事件、公开扩展 API 以及 Leaflet 内置图钉换色示例。
- 首页快速开始、文档和交互示例源码支持语法高亮。代码配色随站点主题切换，复制时仍得到原始代码。

## 4.0.0-beta.1 — 2026-11-30

已发布到 npm 的 [`next`](https://www.npmjs.com/package/vueleaflet/v/4.0.0-beta.1) 标签。默认 `latest` 仍指向使用 Leaflet 1 的稳定版。

### 破坏性变更

- 升级到 Leaflet `2.0.0-beta.5` 和 Vue `3.6.0-rc.17`。Leaflet 2 自带 TypeScript 类型声明并使用具名导入；迁移时请移除 `@types/leaflet`。
- 包仅提供 ESM 和 TypeScript 类型声明，不再提供 UMD 和 CommonJS 入口。
- 新代码优先使用 Leaflet 2 的指针事件。原有 Vue `@mouse*` 监听器保留为兼容别名。

### 新增

- `LMap` 支持用 `v-model:center` 和 `v-model:zoom` 双向同步视图，支持通过 `options.translate` 翻译 Leaflet 标签，或通过 `options.crs` 传入自定义坐标系类。
- `LPopup` 和 `LTooltip` 支持响应式默认插槽、`options.content` 和独立位置。
- 新增 `LControlFullscreen` 和响应式标记旋转，支持 Leaflet 2 的图层切换控件标题。WMS 参数设为 `null` 或 `undefined` 时不会发送。
- 官网上线 12 个可复制 Vue 源码的交互示例、中英双语组件文档和主题切换。
- 新增 Vue Vapor 互操作演示。`vueleaflet` 组件仍使用 Virtual DOM，并非原生支持 Vapor。

## 3.0.3 — 2026-05-10

已发布到 npm，使用 [Leaflet 1.9](https://www.npmjs.com/package/vueleaflet/v/3.0.3)。

### 新增

- 新增 `LLayerGroup`、`LFeatureGroup`、`LPane`、`LImageOverlay`、`LVideoOverlay`、`LSVGOverlay`、`LTileLayerWMS` 和 `LControl`。
- 新增 `LTileLayer` 别名并保留 `LTilelayer`，支持通过 Vue 监听常用 Leaflet 事件。
- 新增组件文档、CI 和生命周期测试。

### 变更

- 通过共用的图层生命周期逻辑将图层挂载到最近的父容器，并在卸载时清理。
- 矢量样式、常用标记选项、瓦片显示设置和 GeoJSON 数据支持响应式更新。
- 开发工具链迁移到 Vite+。

### 修复

- `LMap` 在卸载时清理 Leaflet 实例。
- 子图层等待父容器就绪后再挂载。

较早的版本请查看 [npm 版本历史](https://www.npmjs.com/package/vueleaflet?activeTab=versions)。
