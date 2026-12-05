---
pageClass: has-phone-preview
---

# Text 文本

文本，5 档语义色 × 4 档字号，支持加粗、装饰线、自定义颜色、超行省略、文本选择，以及前缀 / 后缀文本。

<PhonePreview name="text" title="Text 文本" />

## 基础用法

```html
<vapor-text>默认文本</vapor-text>
<vapor-text type="primary">主要文本</vapor-text>
<vapor-text type="success">成功文本</vapor-text>
<vapor-text type="warning">警告文本</vapor-text>
<vapor-text type="error">错误文本</vapor-text>
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `text` | `string` | `''` | 文本内容；未传入默认插槽内容时生效 |
| `type` | `'default' \| 'primary' \| 'success' \| 'warning' \| 'error'` | `'default'` | 文本类型（配色） |
| `size` | `'mini' \| 'small' \| 'medium' \| 'large'` | `'medium'` | 字号 |
| `bold` | `boolean` | `false` | 是否加粗 |
| `decoration` | `'none' \| 'underline' \| 'line-through'` | `'none'` | 文字装饰线 |
| `color` | `string` | `''` | 自定义文字颜色，优先级高于 `type` 配色 |
| `lines` | `number` | `-1` | 最大显示行数（对应 `max-lines`），超出部分省略 |
| `userSelect` | `boolean` | `false` | 是否可选中文本；Web 平台会使文本节点显示为 inline-block，App 平台弹出「复制」菜单 |
| `prefix` | `string` | `''` | 前缀文本 |
| `suffix` | `string` | `''` | 后缀文本 |
| `customClass` | `string` | `''` | 根节点附加样式类 |

## 插槽

`default`（文本内容），作用域 props：`text` / `type` / `size`。

## 平台支持

| Web | 微信小程序 | Android | iOS | HarmonyOS |
| :- | :- | :- | :- | :- |
| √ | √ | √ | √ | √ |
