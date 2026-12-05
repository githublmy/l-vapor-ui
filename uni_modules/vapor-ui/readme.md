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

共 9 个组件：`vapor-button`、`vapor-text`、`vapor-tag`、`vapor-card`、`vapor-cell`、`vapor-tree`、`vapor-input`、`vapor-textarea`、`vapor-icon`。

各组件的属性、事件、插槽与主题变量速查见在线文档。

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

## 平台支持

| Web | 微信小程序 | Android | iOS | HarmonyOS |
| :- | :- | :- | :- | :- |
| 5.38 | 5.38 | 5.38 | 5.38 | 5.38 |

`vapor-text` 的 `lines`（最大行数，对应 `max-lines`）与 `userSelect`（文本可选，对应 `user-select`）直接透传给内置 `text` 组件，各平台表现以 `text` 组件官方文档为准：Web 平台开启 `userSelect` 会使文本节点显示为 inline-block，App 平台则弹出"复制"菜单。

## 许可

MIT
