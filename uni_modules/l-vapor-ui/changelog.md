# 更新日志

## 1.0.0

- 首个版本
- 新增 `vapor-button` 按钮组件：支持 `type` / `variant` / `size` / `round` / `block` / `disabled` / `loading` / `text` / `customClass` / `hover` / `hoverStayTime`，提供默认插槽与 `click` 事件；`hover` 默认开启按压态反馈，设为 `false` 可关闭
- 新增 `vapor-text` 文本组件：支持 `type` / `size` / `bold` / `decoration` / `color` / `lines` / `userSelect` / `prefix` / `suffix` / `text` / `customClass`，提供默认插槽
- 新增 `vapor-tag` 标签组件：支持 `type` / `plain` / `round` / `size` / `text`，提供默认插槽
- 新增 `vapor-card` 卡片组件：支持 `title` / `subtitle` / `border` / `shadow` / `hover` / `hoverStayTime`，提供 `default` / `header` / `footer` 插槽与 `click` 事件
- 新增 `vapor-cell` 单元格组件：支持 `title` / `value` / `label` / `isLink` / `hover` / `hoverStayTime`，提供 `title` / `label` / `value` 插槽与 `click` 事件，新增 6 个外部样式类与单元格主题变量
- 适配 uni-app x 蒸汽模式：组合式 API、样式隔离策略 2.0、class 选择器、CSS 变量主题、深色模式媒体查询
- 组件样式统一改为 SCSS：每个组件目录下新增 `index.scss`，组件内 `<style lang="scss">@import './index.scss';</style>` 引入
- 所有组件新增 `defineSlots` 插槽类型声明，插槽 props 使用具体类型（不再使用空对象），消除 Web 端「插槽不存在 / 无类型」诊断
- 外部样式类统一为 `customClass` / `customTitleClass` / `customSubtitleClass` / `customBodyClass`，替换原 `tagClass` / `cardClass` / `titleClass` / `subtitleClass` / `bodyClass`
- 演示页拆分为「一组件一页」：`pages/component/button`、`pages/component/text`、`pages/component/tag`、`pages/component/card`、`pages/component/cell`
- 演示页样式改为 SCSS，直接写在页面 `<style lang="scss">` 中；移除 `flex: 1` 以保证页面可滚动，示例元素使用 `.demo-item` 控制间距
- 具名插槽统一使用 `<template #header>` / `<template #footer>` 简写写法
- 各组件插槽透传自身状态 props（按钮透传 `text` / `type` / `variant` / `size` / `disabled` / `loading`，文本透传 `text` / `type` / `size`，标签透传 `text` / `type` / `plain` / `round` / `size`，卡片透传 `title` / `subtitle`）
- 修复 App 平台 `text` 嵌套不继承父级样式导致的字号 / 配色失效问题：`vapor-button` 的 `__label` 补齐变体与类型配色类，`vapor-tag` 新增 `__inner` 包裹层并补齐尺寸与配色类
- `vapor-text` 默认插槽内容统一包裹在 `vapor-text__inner` 中，字号与配色在各端一致生效
- 修复 `vapor-text` 自定义类颜色失效：蒸汽模式样式不继承，`customClass` 现在同时合并进内部 `vapor-text__inner` 文字节点，自定义配色才能作用于实际文字
- 修正 `vapor-text` 的 `lines`（`max-lines`）与 `userSelect`（`user-select`）属性说明：二者由官方 `text` 组件提供，并非 App 专属，移除模板中的 `#ifdef APP` 限制与「仅 App 平台生效」的错误标注
- 修复 `vapor-button` 文字对比度：亮色主色与 soft 文字色加深至 WCAG 4.5:1 门槛（亮色 solid / plain / dashed / text / soft 全达标）；暗色模式新增 `$vapor-button-solid-bg-dark` 专用实心底色表，白字对比度达 4.5:1，同时保留原主色供 plain/dashed/text 使用，避免加深主色导致深底亮字退化；暗色 `danger` 主色微调 `#e34d4d` → `#e45353` 使 plain 文字从 4.42:1 提升至 4.60:1。CSS 变量名不变，使用者已有覆盖继续生效
- 修复 `max-width` 不支持百分比导致的编译报错，改用像素值
- 修复 `vapor-card` 模板引用未定义的 `titleClass` / `subtitleClass` / `bodyClass` 导致的运行时 `ReferenceError`，改为基于 `customTitleClass` / `customSubtitleClass` / `customBodyClass` 的计算属性
- `defineSlots` 返回类型由 `any` 改为 `void`，并为每个插槽与插槽 props 补充 `@description` 说明
- `vapor-button` / `vapor-card` / `vapor-cell` 新增 `hoverStayTime` 属性，点击态保留时间由原生默认 400ms 缩短，按压效果更快消失；其中 `vapor-button` 默认 `60`，`vapor-card` / `vapor-cell` 默认 `100`
- 重新设计统一主题色板：新增根级 `theme.scss` 作为唯一色源（中性色为自调 slate 冷灰系，功能色为自调品牌色 primary `#2563eb` / success `#16a34a` / warning `#d97706` / danger `#dc2626` / info `#64748b`），`vapor-button` / `vapor-text` / `vapor-tag` / `vapor-card` / `vapor-cell` 全部改为 `@import '../../theme.scss';` 引入后派生配色，不再各自硬编码；浅色背景（soft）与边框由 `mix()` 从功能色自动派生，修改 `theme.scss` 即全局联动。功能色作实心底/白字及 primary/danger/info 作文字对白 ≥ 4.5:1，success/warning 为保留品牌鲜艳度取 3.2~3.3，小号文字场景改用 `$vapor-color-success-strong` / `$vapor-color-warning-strong` 加深档（对白 5.02:1）。CSS 变量名保持不变，使用者已有覆盖继续生效
- 统一尺寸配置：`theme.scss` 新增公用尺寸 token（`$vapor-size-height` / `-font` / `-line-height` / `-radius` / `-padding-x-control` / `-padding-x-tag` / `-padding-y-tag`），`vapor-button` / `vapor-text` / `vapor-tag` 的尺寸 map 全部改由这些 token 派生，同名档位（`medium` 等）的字号 / 行高 / 内边距跨组件一致；`vapor-tag` 尺寸档由 `small / medium / large` 补齐为 `mini / small / medium / large` 四档，与按钮、文本一致