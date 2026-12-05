# 属性传值约定

## 数值型属性要用 `:` 绑定

Vue 的静态属性传的是字符串，`hover-stay-time="100"` 传进去的是 `"100"`，与声明为 `number` 的属性类型不符，会触发 `Invalid prop: type check failed` 警告：

```html
<!-- 正确 -->
<vapor-input :label-width="64" :maxlength="20"></vapor-input>

<!-- 错误：字符串入参 -->
<vapor-input label-width="64" maxlength="20"></vapor-input>
```

`vapor-input` 的 `labelWidth` 已兼容数字字符串（内部统一转成数字），其余数值属性（`hoverStayTime` / `maxlength` / `indentWidth` / `rowHeight` / `defaultExpandLevel` 等）仍需用 `:` 绑定。

## 尺寸类属性与单位

支持带单位的写法，数字按像素处理、带单位的字符串原样透传给 CSS：

```html
<!-- 四种写法都可用 -->
<vapor-input label="用户名" :label-width="64" />    <!-- 64px -->
<vapor-input label="用户名" label-width="64px" />    <!-- 64px -->
<vapor-input label="用户名" label-width="30%" />      <!-- 百分比 -->
<vapor-input label="用户名" label-width="300rpx" />   <!-- rpx -->
```

单位支持取决于平台 CSS 实现。App 端实测：`px` / `%` / `rpx` 均生效（`300rpx` 在 360px 逻辑宽度的设备上等于 144px，符合「750rpx = 屏幕宽度」）；`em` / `rem` 等相对单位在 App 端未验证。百分比宽度相对容器可用宽度计算。
