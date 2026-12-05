# vapor-ui

面向 uni-app x **蒸汽（Vapor）模式**的组件库示例。

📖 **在线文档**：<https://githublmy.github.io/vapor-ui/> —— 各组件的属性、事件、插槽与主题变量速查。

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
	<vapor-input v-model="value" placeholder="请输入内容" clearable></vapor-input>
</template>
```

## 组件清单

| 组件 | 说明 |
| --- | --- |
| `vapor-button` | 按钮，支持 `type` / `variant` / `size` / `round` / `block` / `disabled` / `loading` / `icon` |
| `vapor-text` | 文本，支持 `type` / `size` / `bold` / `decoration` / `color` / `lines` / `userSelect` |
| `vapor-tag` | 标签，支持 `type` / `plain` / `round` / `size` / `text` |
| `vapor-card` | 卡片，支持 `title` / `subtitle` / `border` / `shadow` / `hover` |
| `vapor-cell` | 单元格，支持 `title` / `value` / `label` / `isLink` / `hover` |
| `vapor-tree` | 树形视图，支持展开收起 / 单选 / 复选多选与半选 / 搜索 / 禁用 / 加载态 |
| `vapor-input` | 输入框，支持 `v-model` / `label` / `prefix` / `suffix` / `prefixIcon` / `suffixIcon` / `password` / `passwordToggle` / `clearable` / `disabled` / `readonly` / `variant` / `size` |
| `vapor-icon` | 图标，内置 599 个 iconfont 字形，支持 `name` / `size` / `type` / `color` |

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
| `icon` | `string` | `''` | 按钮图标名，取值为 `vapor-icon` 的图标名（如 `search`、`star`）；加载态下不显示 |
| `iconSize` | `number \| string` | `''` | 按钮图标尺寸，留空时跟随按钮字号档位（比同档文字略大）；数字按 px 处理，纯数字字符串同样按 px，带单位（如 `18px`、`1.2rem`）的字符串原样透传 |
| `customClass` | `string` | `''` | 根节点附加样式类 |
| `hover` | `boolean` | `true` | 是否展示点击按压态反馈；设为 `false` 关闭按压态 |
| `hoverStayTime` | `number` | `60` | 手指松开后点击态保留时间（毫秒），默认比原生 `view` 的 400ms 更快消失 |

事件：`click`（`UniPointerEvent`），仅在未禁用、未加载时派发。

插槽：`default`（按钮内容），作用域 props：`text` / `type` / `variant` / `size` / `disabled` / `loading`。

`customClass` 覆盖背景/文字配色的注意点：组件的变体配色由复合类（如 `.vapor-button--solid.vapor-button--primary`）控制，CSS 权重高于单个自定义类，直接在自定义类里写 `background-color` 会被压过。蒸汽模式禁用后代选择器，也无法靠 `.parent .custom` 提权重。改背景/文字色请覆盖对应主题变量（如 `--vapor-button-primary-bg`），见下方「主题变量」。

```html
<!-- 带图标：图标取 vapor-icon 的图标名 -->
<vapor-button icon="search">搜索</vapor-button>
<vapor-button icon="delete" type="danger" variant="soft">删除</vapor-button>

<!-- 自定义图标尺寸 -->
<vapor-button icon="bell" :icon-size="24">自定义尺寸</vapor-button>
```

图标配色自动跟随按钮：`plain` / `dashed` / `text` / `soft` 变体用类型色（与文字同色），`solid` 变体用「压在品牌色块上的前景色」（浅色模式白字、深色模式深底文字）。

图标尺寸默认跟随按钮字号档位，但比同档文字大一档：字体图标的字形只占 em 框的 0.78 左右（`search` 为 0.783em），与文字同字号时图标墨迹只有文字的 0.86 倍，视觉上偏小，因此默认取文字字号的 1.23 倍左右（mini 14 / small 15 / medium 19 / large 22）。需要另定时用 `iconSize`。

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

### vapor-tree

树形视图：展开 / 收起、单选高亮、复选框多选与半选态、搜索定位、节点禁用、加载态，基于 `list-view` 虚拟列表实现，大数据量下只渲染可见行。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `data` | `Array` | `[]` | 树数据，节点默认结构 `{ id, label, children, disabled }` |
| `v-model` | `string \| number \| Array \| null` | `null` | 绑定值。单选为节点 key，多选为已完全勾选的 key 数组（不含半选态）；内部按字符串比对，对外输出还原节点原始 key 类型 |
| `treeProps` | `Object` | `{}` | 节点字段映射 `{ key, label, children, disabled }`，每个字段支持属性名或函数两种写法 |
| `checkable` | `boolean` | `false` | 是否显示复选框（多选模式） |
| `selectableType` | `string` | `'all'` | 节点可选策略：`all` 全部可选；`leaf` 只能选中叶子节点，父节点仅可展开 |
| `searchable` | `boolean` | `false` | 是否显示搜索框 |
| `expandedKeys` | `Array` | `[]` | 已展开的节点 key 列表（受控） |
| `defaultExpandAll` | `boolean` | `false` | 是否默认展开全部节点（树数据异步加载完成后同样生效） |
| `defaultExpandLevel` | `number` | `0` | 默认展开的层级上限，`0` 表示不限制 |
| `loading` | `boolean` | `false` | 是否加载中，加载时隐藏列表与搜索框 |
| `loadingText` | `string` | `'加载中...'` | 加载中提示文案 |
| `themeColor` | `string` | `''` | 覆盖组件库主色（影响复选框选中态、命中高亮、清除按钮、加载指示器）；留空则使用主题色板 |
| `indentWidth` | `number` | `18` | 每级缩进像素 |
| `rowHeight` | `number` | `44` | 行高像素 |
| `emptyText` | `string` | `'暂无数据'` | 空数据提示文案 |
| `customClass` | `string` | `''` | 根节点样式类 |
| `customNodeClass` | `string` | `''` | 节点行样式类 |
| `customLabelClass` | `string` | `''` | 节点文本样式类 |
| `customSearchClass` | `string` | `''` | 搜索栏样式类 |

事件：

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| `node-click` | 单选模式下点击了节点文本 | `{ key, label, node, level, path, pathLabels, pathKeys, parentKey, parentKeys, parentLabel, parentPath, parentNode }` |
| `check` | 多选模式下勾选状态变化 | 同上 + `checked`、`checkedKeys`（不含半选态，还原节点原始 key 类型） |
| `expand` | 展开状态变化 | 同上 + `expanded`、`expandedKeys`（还原节点原始 key 类型） |
| `change` | 选中值变化，与 `v-model` 一致 | 单选为节点原始 key，多选为已勾选 key 数组 |

组件方法（通过 ref 调用）：`setLoading(visible)`、`isLoading()`、`expandAll()`、`collapseAll()`、`getCheckedKeys()`、`getCheckedNodes()`、`getIndeterminateKeys()`、`getIndeterminateNodes()`、`getSelectedKey()`、`getSelectedNode()`。其中 `getCheckedKeys()`、`getIndeterminateKeys()`、`getSelectedKey()` 与 `v-model` / `change` 事件一致，返回节点原始 key 类型（如数字 id 返回数字）；节点对象里的 `key` 为内部字符串索引，原始值见 `rawKey`。

样式变量：`--vapor-tree-row-bg`、`--vapor-tree-selected-bg`、`--vapor-tree-primary`、`--vapor-tree-primary-text` 等，可在组件上通过 `custom-class` 覆盖。

> `vapor-tree` 目前仅在 App-Android 端实测通过；iOS / HarmonyOS 基于同一套原生 `list-view` / `list-item`，尚未实测；小程序 / Web 端暂未适配验证。组件基于内置 `list-view` / `list-item` 实现，二者必须写在同一个 `.uvue` 文件内，否则 `list-item` 不会复用。

> **基座依赖**：`searchable` 搜索框使用内置 `input` 组件，App 端属 `uni-form` 模块。App 端若提示「uni-form 模块不存在，请重新打自定义基座」，说明当前基座是在引入本组件之前制作的、不含该模块，需要重新制作包含 `uni-form` 的自定义调试基座；不开启 `searchable` 时组件不渲染 `input`，不依赖该模块。
>
> 原因：uni-app x 的 App 端是原生渲染，`input` 对应的是系统原生文本控件（Android `AppCompatEditText` / iOS `UITextField`），其原生实现被打进基座 App 的 `uni-form` 模块。自定义调试基座按项目实际用到的模块裁剪打包，而真机热刷新只同步 JS 与资源、不重编原生模块，所以项目新增表单类组件后必须重打基座；标准基座由 DCloud 预置了常用模块（含表单类组件），可直接运行，但包名与证书是 DCloud 的。

```html
<!-- 单选 -->
<vapor-tree :data="treeData" v-model="selectedKey" @node-click="onNodeClick"></vapor-tree>

<!-- 多选 -->
<vapor-tree :data="treeData" v-model="checkedKeys" checkable @check="onCheck"></vapor-tree>
```

### vapor-input

单行输入框：支持左侧标签、前后缀、清除按钮、禁用 / 只读、聚焦态、三种外观与四档尺寸。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string` | `''` | 绑定值，配合 `v-model` 使用 |
| `type` | `string` | `'text'` | 输入类型，可选 `text` / `number` / `digit` / `idcard` / `tel` / `email` / `url` / `search` / `nickname` |
| `password` | `boolean` | `false` | 是否为密码类型：输入内容以掩码显示（内置 `input` 的 `password` 属性，uni-app x 的 `type` 合法值不含 `password`） |
| `passwordToggle` | `boolean` | `true` | 密码框是否显示「明文 / 密文」切换的眼睛图标：点击图标在密文与明文之间切换（仅 `password` 为 `true` 且非禁用 / 只读时生效） |
| `placeholder` | `string` | `''` | 占位文案 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `readonly` | `boolean` | `false` | 是否只读：不可编辑，外观保持正常（与 `disabled` 的区别是不置灰） |
| `clearable` | `boolean` | `false` | 是否显示清除按钮（有值且非禁用 / 只读时显示） |
| `maxlength` | `number` | `-1` | 最大输入长度，`-1` 表示不限制 |
| `focus` | `boolean` | `false` | 是否自动聚焦 |
| `confirmType` | `string` | `'done'` | 键盘确认按钮文案，可选 `done` / `go` / `next` / `search` / `send` / `return` |
| `adjustPosition` | `boolean` | `true` | 软键盘弹出时是否自动上推页面 |
| `cursorColor` | `string` | `''` | 光标颜色，留空使用系统默认 |
| `size` | `'mini' \| 'small' \| 'medium' \| 'large'` | `'medium'` | 尺寸档 |
| `variant` | `'outlined' \| 'filled' \| 'underline'` | `'outlined'` | 外观样式：描边 / 浅灰底 / 下划线 |
| `label` | `string` | `''` | 左侧标签文案 |
| `labelWidth` | `number \| string` | `0` | 左侧标签固定宽度：数字按 px 处理（`64` → `64px`），带单位的字符串原样透传（`"64px"` / `"50%"` / `"300rpx"` / `"2rem"`）；`0` 或空表示自适应 |
| `prefix` | `string` | `''` | 前缀文本（配合 `prefix` 插槽使用） |
| `prefixIcon` | `string` | `''` | 前缀图标名，取值为 `vapor-icon` 的图标名（如 `search`、`user`）；与 `prefix` 文本同时存在时图标在前 |
| `suffix` | `string` | `''` | 后缀文本（配合 `suffix` 插槽使用） |
| `suffixIcon` | `string` | `''` | 后缀图标名，取值为 `vapor-icon` 的图标名（如 `close`、`eye`）；与 `suffix` 文本同时存在时图标在后 |

输入框的图标尺寸跟随 `size` 档位（前后缀 13 / 14 / 17 / 20，清除叉号 14 / 15 / 18 / 20）：字体图标的字形只占 em 框的 0.78 左右，与文字同字号会显得偏小，因此比同档文字略大一档。
| `themeColor` | `string` | `''` | 常态边框颜色（下划线变体为底边颜色），留空使用组件库默认边框色；聚焦时不换色 |
| `customClass` | `string` | `''` | 根节点样式类 |
| `customInputClass` | `string` | `''` | 输入框样式类 |
| `customLabelClass` | `string` | `''` | 标签样式类 |
| `customPrefixClass` | `string` | `''` | 前缀样式类 |
| `customSuffixClass` | `string` | `''` | 后缀样式类 |
| `customClearClass` | `string` | `''` | 清除按钮样式类 |

事件：

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| `update:modelValue` | 值变化（`v-model` 双向绑定） | `value: string` |
| `input` | 输入时触发 | `UniInputEvent` |
| `focus` | 获得焦点 | `UniInputFocusEvent` |
| `blur` | 失去焦点 | `UniInputBlurEvent` |
| `confirm` | 点击键盘确认按钮 | `UniInputConfirmEvent` |
| `clear` | 点击清除按钮 | - |

插槽：`prefix`（输入框左侧内容）、`suffix`（输入框右侧内容）。

组件方法（通过 ref 调用）：`focus()`（获取焦点）、`blur()`（失去焦点）、`clear()`（清空输入值）。

样式变量：`--vapor-input-bg`、`--vapor-input-bg-filled`、`--vapor-input-border-color`、`--vapor-input-border-underline`、`--vapor-input-color`、`--vapor-input-label-color`、`--vapor-input-prefix-color`、`--vapor-input-suffix-color`、`--vapor-input-placeholder-color`、`--vapor-input-clear-hover-bg`，以及深色模式对应的 `-dark` 版本。

> **清除按钮与前后缀图标**：叉号与前后缀图标都由 `vapor-icon` 渲染（`close` 字形），配色走图标的信息色（`--vapor-icon-info-color`），不再单独提供 `--vapor-input-clear-color` 变量。

> **基座依赖**：输入框基于内置 `input` 组件，App 端属 `uni-form` 模块。与 `vapor-tree` 的搜索框同理，App 端若提示「uni-form 模块不存在，请重新打自定义基座」，需要重新制作包含 `uni-form` 的自定义调试基座。
>
> **实现说明**：内置 `input` 没有 `readonly` 属性，组件以 `disabled` 实现只读，因此只读态下部分平台仍可能把文字显示为系统禁用色；`customClass` 等外部样式类在样式隔离 2.0 下才会作用于组件内部节点，页面里的普通 class 不生效。
>
> **外观样式**：常态保留 1px 描边框（`filled` 为透明边框 + 浅灰底，`underline` 只保留底线）。**聚焦时边框不换色**——边框颜色全程不变，因此既不存在「等原生 focus 事件才变色」的延迟（App 端该事件约 190ms 才派发），也不会在滑动页面时误亮闪烁；聚焦反馈由原生光标承担。常态边框色可用 `themeColor` 覆盖。
>
> **聚焦态时机**：聚焦态只由原生 `focus` / `blur` 事件驱动，与官方 `uni-easyinput-x` 完全一致，不做触摸预热。但由于聚焦不再改变边框颜色，App 端该事件约 190ms 的派发延迟不再影响视觉反馈，滑动页面、划过输入框也不会有任何边框变化。

```html
<!-- 基础用法 -->
<vapor-input v-model="value" placeholder="请输入内容" clearable></vapor-input>

<!-- 带标签与后缀 -->
<vapor-input v-model="value" label="用户名" label-width="64" suffix="元"></vapor-input>

<!-- 前后缀图标：图标名取 vapor-icon 的图标名 -->
<vapor-input v-model="value" prefix-icon="user" prefix="账号"></vapor-input>
<vapor-input v-model="value" suffix-icon="eye" clearable></vapor-input>
```

### vapor-icon

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | `string` | `''` | 图标名称，取值为图标映射表中的键名；名称不存在时不渲染图标 |
| `size` | `number \| string` | `16` | 图标尺寸，数字按 px 处理，纯数字字符串同样按 px 处理，带单位（如 `20px`、`2rem`、`30rpx`）的字符串原样透传给 CSS |
| `type` | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'default'` | 图标类型（配色） |
| `color` | `string` | `''` | 自定义图标颜色，优先级高于 `type` 配色 |
| `onBg` | `boolean` | `false` | 是否使用「压在色块上的前景色」：浅色模式白字、深色模式深底文字，用于实心按钮里的图标、复选框里的对勾这类压在品牌色块上的图标 |
| `customClass` | `string` | `''` | 根节点附加样式类 |

事件：`click`（`UniPointerEvent`）。

除 6 档 `type` 配色外，还有一个「压在品牌色块上」的前景色（浅色模式白字、深色模式深底文字），用于实心按钮里的图标、复选框里的对勾这类场景，通过 `on-bg` 属性开启：

```html
<!-- 压在品牌色块上的前景色 -->
<vapor-icon name="check" :size="12" on-bg></vapor-icon>
```

> 语义色由组件自己挂载 class（`vapor-icon--on-bg`），不通过外部样式类通道传入 —— 蒸汽模式样式隔离 2.0 下，父组件传入的 class 进不了子组件内部。

```html
<vapor-icon name="search"></vapor-icon>
<vapor-icon name="heart" type="danger" :size="24"></vapor-icon>
<vapor-icon name="close" color="#909399" @click="onClose"></vapor-icon>
```

尺寸写法与 `vapor-input` 的 `labelWidth` 一致，数字与纯数字字符串按 px 处理，带单位的字符串原样透传：

```html
<vapor-icon name="star" :size="24" />     <!-- 24px -->
<vapor-icon name="star" size="24" />       <!-- 24px -->
<vapor-icon name="star" size="24px" />     <!-- 24px -->
<vapor-icon name="star" size="40rpx" />    <!-- rpx -->
<vapor-icon name="star" size="1.5rem" />   <!-- rem -->
```

样式变量：`--vapor-icon-default-color`、`--vapor-icon-primary-color`、`--vapor-icon-success-color`、`--vapor-icon-warning-color`、`--vapor-icon-danger-color`、`--vapor-icon-info-color`，以及深色模式对应的 `-dark` 版本。

> **图标来源**：图标集来自 iconfont.cn 项目「vapor-ui」（projectId 5258894），共 599 个字形，字体族名 `vapor`。完整清单见 `components/vapor-icon/icons.ts`，名称取自 iconfont 的 `font_class`（官方为去重生成的唯一标识）。
>
> **实现说明**：蒸汽模式（App 平台）不支持伪元素，字体图标必须 unicode 直显，因此组件不沿用 iconfont 默认的 Font Class 写法（`.vapor-xxx::before { content }`），而是由 `icons.ts` 维护「名称 → 码点」映射后直接渲染进 `text` 节点。
>
> **字体加载**：App 三端使用插件自带的 `static/vapor-icons.ttf`（Android 不支持 woff/woff2），Web 使用 `static/vapor-icons.woff2`，小程序端因 `@font-face` 无法引用本地字体文件，改用 base64 内嵌 woff2（自包含，不依赖网络）。字体族名沿用字体二进制文件内的真实名称，App 平台按此名注册到系统，不宜随意改动。
>
> **更新图标集**：在 iconfont.cn 项目中增删图标后重新下载字体包，把 `iconfont.json` 与字体文件放到 `tools/icons/`，再执行 `node tools/build-icons.js` 重新生成映射表与字体声明。
>
> **行高**：App 原生 `text` 会按行高裁剪字形，组件在 App 端使用 `line-height: normal`，避免大尺寸图标顶部缺失。

## 属性传值约定

**数值型属性要用 `:` 绑定**。Vue 的静态属性传的是字符串，`hover-stay-time="100"` 传进去的是 `"100"`，与声明为 `number` 的属性类型不符，会触发 `Invalid prop: type check failed` 警告：

```html
<!-- 正确 -->
<vapor-input :label-width="64" :maxlength="20"></vapor-input>

<!-- 错误：字符串入参 -->
<vapor-input label-width="64" maxlength="20"></vapor-input>
```

`vapor-input` 的 `labelWidth` 已兼容数字字符串（内部统一转成数字），其余数值属性（`hoverStayTime` / `maxlength` / `indentWidth` / `rowHeight` / `defaultExpandLevel` 等）仍需按上面的方式用 `:` 绑定。

### 尺寸类属性与单位

`vapor-input` 的 `labelWidth` 支持带单位的写法，数字按像素处理、带单位的字符串原样透传给 CSS：

```html
<!-- 四种写法都可用 -->
<vapor-input label="用户名" :label-width="64" />    <!-- 64px -->
<vapor-input label="用户名" label-width="64px" />    <!-- 64px -->
<vapor-input label="用户名" label-width="30%" />      <!-- 百分比 -->
<vapor-input label="用户名" label-width="300rpx" />   <!-- rpx -->
```

单位支持取决于平台 CSS 实现。App 端实测：`px` / `%` / `rpx` 均生效（`300rpx` 在 360px 逻辑宽度的设备上等于 144px，符合「750rpx = 屏幕宽度」）；`em` / `rem` 等相对单位在 App 端未验证。百分比宽度相对输入框容器的可用宽度计算。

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

### 树形视图变量

| 变量 | 说明 |
| --- | --- |
| `--vapor-tree-row-bg` | 节点行背景色 |
| `--vapor-tree-selected-bg` | 单选选中行背景色 |
| `--vapor-tree-primary` | 主题色（复选框选中态等填充） |
| `--vapor-tree-primary-text` | 主题色文字档（命中高亮、清除按钮） |
| `--vapor-tree-label-color` | 节点文字颜色 |
| `--vapor-tree-label-disabled-color` | 禁用节点文字颜色 |
| `--vapor-tree-arrow-color` | 展开箭头颜色 |
| `--vapor-tree-check-border` / `-check-bg` | 复选框描边与底色 |
| `--vapor-tree-check-disabled-bg` / `-check-disabled-border` | 禁用 / 不可选复选框配色 |
| `--vapor-tree-search-bg` / `-search-input-bg` | 搜索栏与输入框底色 |
| `--vapor-tree-loading-track` / `-loading-text-color` | 加载指示器配色 |
| `--vapor-tree-empty-color` | 空态文字颜色 |
| `--vapor-tree-*-dark` | 上述变量的深色模式取值 |

### 图标变量

| 变量 | 说明 |
| --- | --- |
| `--vapor-icon-default-color` | 默认图标颜色 |
| `--vapor-icon-primary-color` | 主题色图标 |
| `--vapor-icon-success-color` | 成功色图标 |
| `--vapor-icon-warning-color` | 警告色图标 |
| `--vapor-icon-danger-color` | 危险色图标 |
| `--vapor-icon-info-color` | 信息色图标 |
| `--vapor-icon-on-bg-color` | 压在品牌色块上的前景色（实心按钮图标、复选框对勾），浅色模式为白色 |
| `--vapor-icon-*-color-dark` | 上述变量的深色模式取值 |

图标默认取各色板的「文字色档」，与页面底色对比度 ≥ 4.5:1（高于 WCAG 1.4.11 对图形内容 3:1 的要求）。

## 样式实现约定

- 每个组件目录下的 `index.scss` 存放全部样式，组件内通过 `<style lang="scss">@import './index.scss';</style>` 引入。
- 蒸汽模式仅支持 class 选择器，SCSS 嵌套产物统一为独立 class 或复合 class，不使用后代 / 子代选择器。
- 蒸汽模式样式不继承，文字样式全部落在 `<text>` 自身；App 平台 `text` 嵌套时子级不继承父级样式，因此内部 `text` 需独立携带字号与配色类。
- App 平台不支持 `:active` 伪类，点击态统一使用 `hover-class` 实现。
- 蒸汽模式不支持 `gap`，元素间距统一使用 `margin`。
- `max-width` 仅支持像素值，不支持百分比。
- App 平台不支持伪元素（含 `::before` / `::after`），字体图标一律 unicode 直显；`@font-face` 的 `src` 按平台条件编译区分（App 用本地 ttf、Web 用本地 woff2、小程序用 base64 内嵌）。
- **组件库内的图标统一走 `vapor-icon`**：输入框的清除叉号与前后缀图标、按钮图标、单元格的右箭头、树形视图的展开箭头与对勾，都由 `vapor-icon` 渲染，不再用 CSS 画线或字符拼图。跨组件使用 `vapor-icon` 时在 `<script setup>` 里显式 `import VaporIcon from '../vapor-icon/vapor-icon.uvue'`（页面里仍可依赖 easycom 直接用）。
  - 图标配色跟随宿主：`type` 取 6 档语义色；压在品牌色块上的图标（实心按钮图标、复选框对勾）用 `on-bg` 属性，浅色模式白字、深色模式深底文字，随深色模式自动切换。
  - **图标与文字并排时的光学对齐**：图标字体 ascent 0.875em / descent 0.125em，字形在 em 框内居中，而文字字形偏 em 框上方，两者差约 0.09em。App 端因此比文字低约 1px，组件库在按钮 / 输入框的图标包裹 view 上按平台做了上移修正（App 端 -1px，Web 端不修正）；自行在页面里放 `vapor-icon` 挨着文字时，App 端可自行加同样的 `transform: translateY(-1px)`。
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
