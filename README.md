# vapor-ui

面向 uni-app x **蒸汽（Vapor）模式**的组件库。仓库包含两部分：

- **宿主工程**（根目录）：可直接用 HBuilderX 打开运行，演示各组件的全部用法。
- **插件包**（`uni_modules/vapor-ui/`）：可独立发布的 uni_modules 组件库。

📖 **在线文档**：<https://githublmy.github.io/vapor-ui/>

| 组件 | 说明 |
| --- | --- |
| `vapor-button` | 按钮：`type` / `variant` / `size` / `round` / `block` / `disabled` / `loading` |
| `vapor-text` | 文本：`type` / `size` / `bold` / `decoration` / `color` / `lines` / `userSelect` |
| `vapor-tag` | 标签：`type` / `plain` / `round` / `size` |
| `vapor-card` | 卡片：`title` / `subtitle` / `border` / `shadow` / `hover` |
| `vapor-cell` | 单元格：`title` / `value` / `label` / `isLink` / `hover` |
| `vapor-tree` | 树形视图：展开收起 / 单选 / 复选多选与半选 / 搜索 / 禁用 / 加载态 |
| `vapor-input` | 输入框：`v-model` / `label` / `prefix` / `suffix` / `clearable` / `disabled` / `readonly` / `variant` / `size` |

完整 API、主题变量与样式约定见 [`uni_modules/vapor-ui/readme.md`](uni_modules/vapor-ui/readme.md)。

## 环境要求

- HBuilderX 5.38+
- uni-app x 蒸汽模式（`manifest.json` 中 `uni-app-x.vapor = true`）

## 目录结构

```
.
├── App.uvue                 # 应用入口
├── main.ts
├── manifest.json            # 蒸汽模式 / 样式隔离 2.0 配置
├── pages.json               # 页面路由
├── pages/                   # 演示页（index + 每组件一页）
├── tools/
│   └── contrast-check.js    # 对比度回归检查
└── uni_modules/vapor-ui/  # 组件库本体
    ├── components/          # vapor-button / text / tag / card / cell / tree / input
    ├── theme.scss           # 唯一色源与尺寸 token
    ├── readme.md            # 组件 API 文档
    └── changelog.md           # 当前组件清单
```

## 运行

1. 用 HBuilderX 打开本目录。
2. 「运行 → 运行到浏览器」可在 Web 端快速预览；「运行到手机或模拟器」可验证 App 端（蒸汽模式下需 5.38+）。
3. 首页可进入各组件的演示页。
4. `vapor-tree` 的搜索示例用到内置 `input`（App 端属 `uni-form` 模块）。App 端若报「uni-form 模块不存在，请重新打自定义基座」，需重新制作包含该模块的自定义调试基座；基座不含 `uni-form` 时可临时关闭演示页该示例的 `searchable`，树形视图其余功能不受影响。
5. **在 PC 的 Android 模拟器上调试**：`manifest.json` 的 `abiFilters` 必须包含 `x86_64`。uni-app x 标准基座只含 `arm64-v8a`，x86_64 模拟器只能靠 native bridge 转译 arm64 原生库，基座会在启动阶段因 `libcronet` 崩溃并被系统反复拉起（HBuilderX 报「手机无响应」）。改完需重新云端打包自定义基座，并在设备选择窗口选「自定义基座-本地基座」运行；标准基座在 x86_64 模拟器上跑不了 uni-app x。arm64 真机不受此限制。

## 作为插件使用

将 `uni_modules/vapor-ui` 目录复制到项目的 `uni_modules/` 下即可，组件按 easycom 规则自动引入，无需 import 与注册：

```html
<vapor-button type="primary">按钮</vapor-button>
<vapor-tag type="success">已完成</vapor-tag>
<vapor-card title="标题" :border="true">内容</vapor-card>
```

## 深色模式

组件已内置 `@media (prefers-color-scheme: dark)` 样式。

**本仓库作为宿主工程已在 `manifest.json` 里开启 `app.defaultAppTheme: "auto"`**，App 端跟随系统主题，深色模式会随系统夜间模式切换生效；Web 端由浏览器系统主题决定。使用组件库到自己的工程时，`theme.json`、`defaultAppTheme` 这些仍属于**宿主工程**的职责（框架层的导航栏、页面背景不在组件库的管辖范围内），需要在自己的工程里按需开启。具体配置见
[`uni_modules/vapor-ui/readme.md`](uni_modules/vapor-ui/readme.md) 的「宿主工程的深色模式」一节。

## 对比度回归检查

主题色板改动后，运行下列命令自动校验所有文字与功能性图形的对比度是否仍满足 WCAG AA：

```bash
node tools/contrast-check.js
```

脚本会编译各组件 `index.scss`，解析产物 CSS，按「同一组件 + 同一组修饰类」自动配对前景色与背景色，并按 WCAG 2.x 相对亮度公式计算：

- **文字**（`color`）：阈值 4.5:1，不达标则退出码为 1（可用于 CI 阻断）
- **品牌填充上的白字**（实心按钮 / 实心标签）：阈值 3:1（WCAG 1.4.11 非文本对比度），不达标则退出码为 1
- **功能性图形**（`loading` 组件描边）：阈值 3:1，不达标则退出码为 1
- **失效控件文字**（`--disabled` / `--placeholder` / `--muted`）、**品牌填充与页面底色**、**装饰性描边**：仅作提示，不阻断（WCAG 1.4.3 规定失效组件的文字没有对比度要求）

色板中与 uView Pro 同款的 success `#19be6b` / warning `#ff9900`，其填充上的白字低于 3:1，已在脚本的 `FILL_TEXT_EXCEPTIONS` 中登记为**显式例外**（输出中标为「⚠️ 例外」并打印原因），其余任何填充色低于 3:1 仍然阻断。

依赖 `sass`（通过 `npx` 自动获取，无需本地 `node_modules`），因此需要 Node.js 环境。

## 许可

[MIT](LICENSE)
