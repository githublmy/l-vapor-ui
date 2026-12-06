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
	<vapor-button>按钮</vapor-button>
	<vapor-text type="success">文本</vapor-text>
	<vapor-tag type="success">已完成</vapor-tag>
	<vapor-card title="标题">
		自定义内容
	</vapor-card>
	<vapor-cell title="单元格" value="内容值" is-link></vapor-cell>
	<vapor-input v-model="value" placeholder="请输入内容" clearable></vapor-input>
</template>
```

## 组件清单

共 14 个组件：`vapor-button`、`vapor-text`、`vapor-tag`、`vapor-card`、`vapor-cell`、`vapor-tree`、`vapor-input`、`vapor-textarea`、`vapor-checkbox`、`vapor-radio`、`vapor-switch`、`vapor-icon`、`vapor-form`、`vapor-form-item`（另有 `vapor-checkbox-group`、`vapor-radio-group` 两个组组件，与单项配套使用）。

各组件的属性、事件、插槽与主题变量速查见在线文档。

## 工具方法

```ts
import { vaporDate, debounce, throttle, createId, createPersistedState } from '@/uni_modules/vapor-ui/utils'
```

| 方法 | 说明 |
| --- | --- |
| `vaporDate()` | 链式日期：格式化、时间边界、日期加减 |
| `debounce()` / `throttle()` | 防抖 / 节流，支持 `leading` / `trailing` 与 `cancel()` / `flush()` / `pending()` |
| `createId()` | 随机 ID：支持前缀、长度与大小写 |
| `createPersistedState()` | Pinia 状态持久化插件：`pinia.use(createPersistedState())` 注册，store 中通过 `persist` 选项声明 |

## 属性传值约定

**数值型属性要用 `:` 绑定**。Vue 的静态属性传的是字符串，`hover-stay-time="100"` 传进去的是 `"100"`，与声明为 `number` 的属性类型不符，会触发 `Invalid prop: type check failed` 警告：

```html
<!-- 正确 -->
<vapor-input :label-width="64" :maxlength="20"></vapor-input>

<!-- 错误：字符串入参 -->
<vapor-input label-width="64" maxlength="20"></vapor-input>
```

`vapor-input` 的 `labelWidth` 已兼容数字字符串（内部统一转成数字），其余数值属性（`hoverStayTime` / `maxlength` / `indentWidth` / `rowHeight` / `defaultExpandLevel` 等）仍需按上面的方式用 `:` 绑定。

**布尔属性为 `true` 时用简写**：`clearable` 而不是 `clearable="true"` / `:clearable="true"`；需要显式 `false` 时用 `:plain="false"`。组件的默认值无需重复传（例如 `type` 默认 `primary`、`size` 默认 `medium`、`variant` 默认 `solid` / `outlined`、`border` 默认开启）。

**枚举值有代码提示**：`type` / `size` / `variant` / `direction` / `selectableType` 等固定取值属性声明为字面量联合类型，在 HBuilderX 中输入属性值时可直接选择可选值。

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

## 许可

MIT
