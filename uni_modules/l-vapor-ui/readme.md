# l-vapor-ui

面向 uni-app x **蒸汽（Vapor）模式**的组件库示例。

## 环境要求

- HBuilderX 5.38+
- uni-app x 蒸汽模式（`manifest.json` 中 `uni-app-x.vapor = true`）

## 安装

将本目录放入项目的 `uni_modules` 下，或在插件市场搜索安装。

安装后即可通过 easycom 直接使用，无需 import 与注册：

```html
<template>
	<vapor-button type="primary">按钮</vapor-button>
	<vapor-text type="success">文本</vapor-text>
	<vapor-tag type="success">已完成</vapor-tag>
	<vapor-card title="标题" :border="true">
		自定义内容
	</vapor-card>
	<vapor-cell title="单元格" value="内容值" :is-link="true"></vapor-cell>
</template>
```

## 组件清单

| 组件 | 说明 |
| --- | --- |
| `vapor-button` | 按钮，支持 `type` / `variant` / `size` / `round` / `block` / `disabled` / `loading` |
| `vapor-text` | 文本，支持 `type` / `size` / `bold` / `decoration` / `color` / `lines` / `userSelect` |
| `vapor-tag` | 标签，支持 `type` / `plain` / `round` / `size` / `text` |
| `vapor-card` | 卡片，支持 `title` / `subtitle` / `border` / `shadow` / `hover` |
| `vapor-cell` | 单元格，支持 `title` / `value` / `label` / `isLink` / `hover` |

### vapor-button

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `text` | `string` | `''` | 按钮文字；未传入默认插槽内容时生效 |
| `type` | `'primary' \| 'success' \| 'info' \| 'warning' \| 'danger'` | `'primary'` | 按钮类型（配色） |
| `variant` | `'solid' \| 'plain' \| 'dashed' \| 'soft' \| 'text'` | `'solid'` | 按钮变体 |
| `size` | `'mini' \| 'small' \| 'medium' \| 'large'` | `'medium'` | 按钮尺寸 |
| `round` | `boolean` | `false` | 是否为胶囊圆角 |
| `block` | `boolean` | `false` | 是否宽度撑满父容器 |
| `disabled` | `boolean` | `false` | 是否禁用（不触发 `click`，无点击态） |
| `loading` | `boolean` | `false` | 是否展示加载态（不触发 `click`） |
| `customClass` | `string` | `''` | 根节点附加样式类 |
| `hover` | `boolean` | `true` | 是否展示点击按压态反馈；设为 `false` 关闭按压态 |
| `hoverStayTime` | `number` | `60` | 手指松开后点击态保留时间（毫秒），默认比原生 `view` 的 400ms 更快消失 |

事件：`click`（`UniPointerEvent`），仅在未禁用、未加载时派发。

插槽：`default`（按钮内容），作用域 props：`text` / `type` / `variant` / `size` / `disabled` / `loading`。

`customClass` 覆盖背景/文字配色的注意点：组件的变体配色由复合类（如 `.vapor-button--solid.vapor-button--primary`）控制，CSS 权重高于单个自定义类，直接在自定义类里写 `background-color` 会被压过。蒸汽模式禁用后代选择器，也无法靠 `.parent .custom` 提权重。改背景/文字色请覆盖对应主题变量（如 `--vapor-button-primary-bg`），见下方「主题变量」。

### vapor-text

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `text` | `string` | `''` | 文本内容；未传入默认插槽内容时生效 |
| `type` | `'default' \| 'primary' \| 'success' \| 'warning' \| 'error'` | `'default'` | 文本类型（配色） |
| `size` | `'mini' \| 'small' \| 'medium' \| 'large'` | `'medium'` | 字号 |
| `bold` | `boolean` | `false` | 是否加粗 |
| `decoration` | `'none' \| 'underline' \| 'line-through'` | `'none'` | 文字装饰线 |
| `color` | `string` | `''` | 自定义文字颜色，优先级高于 `type` 配色 |
| `lines` | `number` | `-1` | 最大显示行数（对应 `max-lines`），超出部分省略 |
| `userSelect` | `boolean` | `false` | 是否可选中文本；Web 平台会使文本节点显示为 inline-block，App 平台弹出"复制"菜单 |
| `prefix` | `string` | `''` | 前缀文本 |
| `suffix` | `string` | `''` | 后缀文本 |
| `customClass` | `string` | `''` | 根节点附加样式类 |

插槽：`default`（文本内容），作用域 props：`text` / `type` / `size`。

### vapor-tag

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `text` | `string` | `''` | 标签文字；未传入默认插槽内容时生效 |
| `type` | `'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'primary'` | 标签类型 |
| `plain` | `boolean` | `true` | `true` 为浅底彩字朴素风格，`false` 为实心填充风格 |
| `round` | `boolean` | `false` | 是否为胶囊圆角 |
| `size` | `'mini' \| 'small' \| 'medium' \| 'large'` | `'medium'` | 标签尺寸 |
| `customClass` | `string` | `''` | 根节点附加样式类 |

插槽：`default`（标签内容），作用域 props：`text` / `type` / `plain` / `round` / `size`。

### vapor-card

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | `string` | `''` | 卡片标题 |
| `subtitle` | `string` | `''` | 卡片副标题 |
| `border` | `boolean` | `true` | 是否显示边框 |
| `shadow` | `boolean` | `false` | 是否展示阴影 |
| `hover` | `boolean` | `false` | 是否可点击（触发点击态并派发 `click`） |
| `customClass` | `string` | `''` | 卡片根节点样式类 |
| `customTitleClass` | `string` | `''` | 标题样式类 |
| `customSubtitleClass` | `string` | `''` | 副标题样式类 |
| `customBodyClass` | `string` | `''` | 内容区样式类 |
| `hoverStayTime` | `number` | `100` | 手指松开后点击态保留时间（毫秒），默认比原生 `view` 的 400ms 更快消失 |

事件：`click`（`UniPointerEvent`），仅在 `hover` 为 `true` 时派发。

插槽：`default`（内容区，作用域 props：`title` / `subtitle`）、`header`（页头，作用域 props：`title` / `subtitle`）、`footer`（页尾，作用域 props：`title`）。

具名插槽使用简写写法：

```html
<vapor-card title="标题">
	<template #header>
		<text>自定义页头</text>
	</template>
	<template #footer>
		<text>自定义页尾</text>
	</template>
</vapor-card>
```

### vapor-cell

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | `string` | `''` | 左侧标题 |
| `value` | `string` | `''` | 右侧内容值 |
| `label` | `string` | `''` | 标题下方的说明文字 |
| `isLink` | `boolean` | `false` | 是否展示右侧箭头 |
| `hover` | `boolean` | `false` | 是否可点击（触发点击态并派发 `click`） |
| `customClass` | `string` | `''` | 单元格根节点样式类 |
| `customLeftClass` | `string` | `''` | 左侧区域样式类 |
| `customRightClass` | `string` | `''` | 右侧区域样式类 |
| `customTitleClass` | `string` | `''` | 标题样式类 |
| `customValueClass` | `string` | `''` | 内容值样式类 |
| `customLabelClass` | `string` | `''` | 说明文字样式类 |
| `hoverStayTime` | `number` | `100` | 手指松开后点击态保留时间（毫秒） |

事件：`click`（`UniPointerEvent`），仅在 `hover` 为 `true` 时派发。

插槽：`title`（标题，作用域 props：`title`）、`label`（说明文字，作用域 props：`label`）、`value`（内容值，作用域 props：`value`）。

```html
<vapor-cell title="标题" value="内容值" :is-link="true">
	<template #title>
		<text>自定义标题</text>
	</template>
	<template #value>
		<text>自定义内容</text>
	</template>
</vapor-cell>
```

## 主题定制

全部组件的配色与尺寸均来自单一源 `theme.scss`，各组件通过 `@import '../../theme.scss';` 引入后派生自己的配色 / 尺寸 map，修改 `theme.scss` 即可全局联动：

- **配色**：色板参考 uView Pro（<https://gitee.com/anyup/uView-Pro>）的成熟体系，功能色分四档，职责互不重叠——
  - **品牌色**（`$vapor-color-*`）对应 uView 的 `--u-type-*`：primary `#2979ff` / success `#19be6b` / warning `#ff9900` / danger `#fa3534` / info `#909399`。用于实心底色、描边、loading 指示器。
  - **浅色底**（`$vapor-color-*-light`）对应 `--u-type-*-light`：用于 soft 变体与朴素标签的底色。
  - **按下态**（`$vapor-color-*-active`）对应 `--u-type-*-dark`：实心按钮按下时的底色。
  - **禁用态**（`$vapor-color-*-disabled`）对应 `--u-type-*-disabled`：朴素标签的描边色。
  - **文字色**（`$vapor-color-*-text`）：uView 原色直接当文字偏浅（success 仅 2.44:1），这里保持同色相加深到 ≥ 4.5:1——primary `#2563eb` / success `#107a45` / warning `#c2410c` / danger `#d0271f` / info `#6d7077`，用于一切「文字压在背景上」的场景。
  - 中性色沿用 uView Pro 的灰阶：文字 `#303133` / `#606266` / `#6d7077`，边框 `#dcdfe6`，分割线 `#e4e7ed`，浅底 `#f3f4f6`。
- **尺寸**：`$vapor-size-*` 系列原子 token（高度 / 字号 / 行高 / 圆角 / 内边距），`button` / `tag` / `text` 的尺寸 map 全部由此派生，保证同名档位（`mini` / `small` / `medium` / `large`）跨组件一致；取值对齐 uView Pro（375pt 设计宽下 1rpx = 0.5px，按钮 mini 50rpx / small 60rpx / default 80rpx / large 100rpx，标签 default 22rpx / mini 20rpx）。

### 对比度

组件内所有文字 / 文字型图标均按 WCAG 2.x 相对亮度公式验算，浅色与深色模式全部达到 AA（≥ 4.5:1）：

| 场景 | 对比度区间 |
| --- | --- |
| 中性文字（标题 / 正文 / 次要） | 4.96 ~ 17.14:1 |
| 功能色文字（白底：`vapor-text`、朴素 / 虚线 / 文字按钮） | 4.87 ~ 5.40:1 |
| 功能色文字（浅色底：朴素标签、柔和按钮） | 4.51 ~ 4.83:1 |
| 深色模式功能色（深底） | 5.15 ~ 17.14:1 |

唯一低于 WCAG 门槛的是**实心按钮 / 实心标签上的白字**：success `#19be6b` 为 2.44:1、warning `#ff9900` 为 2.14:1，低于 1.4.11 的 3:1 非文本对比度。这两个色值取自 uView Pro，为保持与主流组件库一致的明亮观感而保留，已在 `tools/contrast-check.js` 中登记为**显式例外**（其它任何填充色低于 3:1 仍会阻断）。需要更高对比度时，用 CSS 变量覆盖即可，例如 `--vapor-button-success-bg`、`--vapor-tag-success-solid`。

`vapor-cell` 的箭头是功能指示而非纯装饰，默认色取 `$vapor-text-secondary`（对白 4.96:1），未使用对比度更低的 muted 色。

### 宿主工程的深色模式

组件已内置 `@media (prefers-color-scheme: dark)` 样式，但**宿主工程需要完成配置，媒体查询才会生效**。
以下配置属于宿主工程职责，组件库不附带这些文件（它们会污染使用者的工程）。

App 端只需让应用主题跟随系统：

```jsonc
// manifest.json
{
	"app": {
		// App 端跟随系统主题（否则 appTheme 固定为 light，深色模式不触发）
		"defaultAppTheme": "auto"
	}
}
```

小程序端额外需要 `darkmode` 与 `themeLocation`，并把 `theme.json` 放在**宿主工程根目录**
（与 `pages.json` 同级，路径大小写敏感，不能放在 `static/` 下）：

```jsonc
// manifest.json
{
	"mp-weixin": { "darkmode": true, "themeLocation": "theme.json" },
	"mp-alipay": { "darkmode": true, "themeLocation": "theme.json" }
}
```

```jsonc
// pages.json：导航栏与页面背景色改用主题变量，避免深色下导航栏仍是浅色
{
	"globalStyle": {
		"navigationBarTextStyle": "@navTxtStyle",
		"navigationBarBackgroundColor": "@navBgColor",
		"backgroundColor": "@bgColor",
		"backgroundTextStyle": "@bgTxtStyle"
	}
}
```

```jsonc
// theme.json（宿主工程根目录）：仅能用于 pages.json 中的 @ 引用
{
	"light": {
		"navBgColor": "#F8F8F8",
		"navTxtStyle": "black",
		"bgColor": "#F8F8F8",
		"bgTxtStyle": "dark"
	},
	"dark": {
		"navBgColor": "#0F1216",
		"navTxtStyle": "white",
		"bgColor": "#0F1216",
		"bgTxtStyle": "light"
	}
}
```

> 注意：uni-app x 的 `app` 节点只识别 `defaultAppTheme`，`darkmode` / `themeLocation` 是小程序端的配置项。
> App 端与 Web 端的 `theme.json` 固定读取工程根目录。

组件内部同时暴露 CSS 变量并提供亮色 fallback，可在使用方覆盖：

```css
.vapor-tag {
	/* 新色板 primary 功能色为 #2563eb，浅底由 mix() 派生 */
	--vapor-tag-primary-bg: #e5ecfd;
	--vapor-tag-primary-text: #2563eb;
}
```

### 按钮变量

| 变量 | 用途 |
| --- | --- |
| `--vapor-button-{type}-bg` / `-bg-dark` | 实心变体底色与边框色 |
| `--vapor-button-{type}-on-bg` / `-on-bg-dark` | 实心变体文字色 |
| `--vapor-button-{type}-border` / `-border-dark` | 朴素 / 虚线变体边框色 |
| `--vapor-button-{type}-fg` / `-fg-dark` | 朴素 / 虚线 / 文字变体文字色 |
| `--vapor-button-{type}-soft-bg` / `-soft-bg-dark` | 柔和变体底色 |
| `--vapor-button-{type}-soft-fg` / `-soft-fg-dark` | 柔和变体文字色 |
| `--vapor-button-plain-bg` / `-plain-bg-dark` | 朴素 / 虚线变体底色 |

`{type}` 取值为 `primary` / `success` / `info` / `warning` / `danger`。

### 文本变量

| 变量 | 用途 |
| --- | --- |
| `--vapor-text-{type}-color` | 文本配色 |
| `--vapor-text-{type}-color-dark` | 深色模式文本配色 |

`{type}` 取值为 `default` / `primary` / `success` / `warning` / `error`。

### 标签变量

| 变量 | 用途 |
| --- | --- |
| `--vapor-tag-{type}-bg` | 朴素风格底色 |
| `--vapor-tag-{type}-border` | 朴素风格边框色 |
| `--vapor-tag-{type}-text` | 朴素风格文字色 |
| `--vapor-tag-{type}-solid` | 实心风格底色与边框色 |
| `--vapor-tag-{type}-on-solid` | 实心风格文字色 |
| `--vapor-tag-{type}-bg-dark` / `-border-dark` / `-text-dark` | 深色模式朴素风格配色 |
| `--vapor-tag-{type}-solid-dark` / `-on-solid-dark` | 深色模式实心风格配色 |

`{type}` 取值为 `primary` / `success` / `warning` / `danger` / `info`。

### 卡片变量

| 变量 | 用途 |
| --- | --- |
| `--vapor-card-bg` | 卡片背景色 |
| `--vapor-card-border-color` | 卡片边框色 |
| `--vapor-card-hover-bg` | 卡片点击态背景色 |
| `--vapor-card-title-color` | 卡片标题文字色 |
| `--vapor-card-subtitle-color` | 卡片副标题文字色 |
| `--vapor-card-divider-color` | 页尾分隔线颜色 |
| `--vapor-card-bg-dark` / `-border-color-dark` / `-hover-bg-dark` | 深色模式配色 |
| `--vapor-card-title-color-dark` / `-subtitle-color-dark` / `-divider-color-dark` | 深色模式文字与分隔线配色 |

### 单元格变量

| 变量 | 用途 |
| --- | --- |
| `--vapor-cell-bg` | 单元格背景色 |
| `--vapor-cell-hover-bg` | 单元格点击态背景色 |
| `--vapor-cell-title-color` | 标题文字色 |
| `--vapor-cell-value-color` | 内容值文字色 |
| `--vapor-cell-label-color` | 说明文字颜色 |
| `--vapor-cell-arrow-color` | 右侧箭头颜色 |
| `--vapor-cell-bg-dark` / `-hover-bg-dark` | 深色模式背景配色 |
| `--vapor-cell-title-color-dark` / `-value-color-dark` / `-label-color-dark` / `-arrow-color-dark` | 深色模式文字配色 |

组件默认 `styleIsolation` 为 `isolated`，外部同名 class 不会影响组件样式；
如需定制内部子元素样式，请使用组件提供的 `*-class` 外部样式类（external-class）。

## 样式实现约定

- 每个组件目录下的 `index.scss` 存放全部样式，组件内通过 `<style lang="scss">@import './index.scss';</style>` 引入。
- 蒸汽模式仅支持 class 选择器，SCSS 嵌套产物统一为独立 class 或复合 class，不使用后代 / 子代选择器。
- 蒸汽模式样式不继承，文字样式全部落在 `<text>` 自身；App 平台 `text` 嵌套时子级不继承父级样式，因此内部 `text` 需独立携带字号与配色类。
- App 平台不支持 `:active` 伪类，点击态统一使用 `hover-class` 实现。
- 蒸汽模式不支持 `gap`，元素间距统一使用 `margin`。
- `max-width` 仅支持像素值，不支持百分比。
- 样式隔离策略 2.0 下，父组件（页面）样式不作用于子组件，仅 Web 端根节点可能受影响。因此：
  - **间距与排版由外层 `<view>` 承载**，不要把页面 class 直接挂在组件标签上，否则各端表现不一致。
  - 需要定制组件根节点时，使用组件开放的外部样式类（`custom-class` 等）或组件标签上的内联 `style`（内联样式不受隔离影响）。

## 平台支持

| Web | 微信小程序 | Android | iOS | HarmonyOS |
| :- | :- | :- | :- | :- |
| 5.38 | 5.38 | 5.38 | 5.38 | 5.38 |

`vapor-text` 的 `lines`（最大行数，对应 `max-lines`）与 `userSelect`（文本可选，对应 `user-select`）直接透传给内置 `text` 组件，各平台表现以 `text` 组件官方文档为准：Web 平台开启 `userSelect` 会使文本节点显示为 inline-block，App 平台则弹出"复制"菜单。

## 许可

MIT
