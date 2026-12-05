## 1.0.4 (2026-12-05)
- 新增 vapor-textarea 文本域：多行输入，支持字数统计（`showCount`，超出 `maxlength` 上限时标红）、长度限制（`maxlength`，`-1` 不限制）、自动增高（`autoHeight` + `minHeight` / `maxHeight`）、禁用 / 只读、3 种外观（描边 / 浅灰底 / 下划线）× 4 档尺寸，以及 `focus` / `blur` / `confirm` / `linechange` / `keyboardheightchange` 等事件与 `focus()` / `blur()` 组件方法。
## 1.0.3 (2026-12-05)
- 修复 tree：`getCheckedKeys()` / `getIndeterminateKeys()` / `getSelectedKey()` 与 `v-model`、`change` 事件保持一致，统一返回节点原始 key 类型；`check` / `expand` 事件的 `checkedKeys` / `expandedKeys` 同步还原，不再混用内部字符串索引。
- 优化 tree：树数据异步刷新后调和内部选中 / 勾选 / 展开状态，丢弃已不存在的节点 key，受控 `expandedKeys` / `v-model` 以 props 为准重新应用；`checkable`、`defaultExpandAll` 动态切换时正确迁移状态。
- 优化 tree：平台声明与实际验证范围对齐，仅声明 App 平台（目前 App-Android 实测通过），小程序 / Web 端不再声明支持。
- 修复 tag：`customClass` 同时作用到内部文本，便于外部样式定制可见文字外观。
## 1.0.2 (2026-12-05)
优化tree组件
## 1.0.1 (2026-12-05)

修改文档。

## 1.0.0 (2026-12-05)

当前版本包含以下组件：

| 组件 | 说明 |
| --- | --- |
| `vapor-button` | 按钮：5 档语义色 × 5 种变体（实心 / 朴素 / 虚线 / 柔和 / 文字）× 4 档尺寸，支持图标与自定义图标尺寸、胶囊圆角、宽度撑满、禁用、加载态与按压态反馈 |
| `vapor-text` | 文本：5 档语义色 × 4 档字号，支持加粗、装饰线、自定义颜色、超行省略、文本选择，以及前缀 / 后缀文本 |
| `vapor-tag` | 标签：5 档语义色，朴素（浅底彩字）与实心两种风格，支持胶囊圆角与 4 档尺寸 |
| `vapor-card` | 卡片：标题、副标题、边框、阴影与点击态，提供页头 / 内容区 / 页尾三个插槽 |
| `vapor-cell` | 单元格：标题、内容值、说明文字、跳转箭头与点击态，提供标题 / 说明 / 内容值三个具名插槽 |
| `vapor-tree` | 树形视图：展开 / 收起、单选高亮、复选框多选与半选态、搜索定位、节点禁用、加载态与空态，基于 `list-view` 虚拟列表实现，大数据量下只渲染可见行 |
| `vapor-input` | 输入框：左侧标签、前后缀文本与图标、密码明文切换、清除按钮、禁用 / 只读、聚焦态、3 种外观（描边 / 浅灰底 / 下划线）× 4 档尺寸、10 种输入类型 |
| `vapor-icon` | 图标：内置 599 个 iconfont 字形，支持尺寸、6 档语义色、自定义颜色，以及压在品牌色块上的前景色 |

组件库内的图标统一走 `vapor-icon`；配色与尺寸 token 来自 `theme.scss`，深色模式随系统主题切换。各组件的属性、事件、插槽与主题变量详见 [readme.md](readme.md)。
