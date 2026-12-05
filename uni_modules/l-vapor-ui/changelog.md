# 更新日志

## 1.3.0

- `vapor-input` 新增 `passwordToggle` 属性（默认 `true`）：密码框右侧显示眼睛图标，点击在密文与明文之间切换，图标同步在「睁眼 / 闭眼」之间变化；置为 `false` 可关闭该图标
- 眼睛图标用 `eye` / `eye-close` 字形，尺寸与清除叉号同档（mini 14 / small 15 / medium 18 / large 20）；点击热区 22×22，与清除按钮一致
- 明文切换图标仅在 `password` 为 `true` 且输入框非禁用 / 只读时展示
- 实测（App 端 MuMu）：输入 `abc123` 后点击眼睛，内容由掩码切换为明文，图标变为闭眼，再点一次恢复掩码；Web 端核对内层 `input` 的 `type` 在 `password` / `text` 之间切换

## 1.2.7

- 加大树形视图箭头与标签文字的间距：三角箭头旋转 90° 展开后墨迹宽 13px（收起态只有 8.8px），原来不留间距时展开态几乎顶到文字（实测仅 2~3px）。现在箭头热区右侧留 5px，展开态间距 9px、收起态 11px

## 1.2.6

- 恢复树形视图展开 / 收起的箭头旋转动画：1.2.0 统一改用字体图标时，箭头由「CSS 绘制的 chevron + rotate 过渡」换成了 `caret-right` / `caret-down` 两个字形直接切换，旋转过渡因此丢失。现在只用 `caret-right` 一个字形，把图标放进固定尺寸的容器，由容器整体旋转 90° 实现展开，手感与原来的 chevron 一致（180ms / ease-out）
- 旋转落在 view 容器上：App 端 text 节点上的 transform 几乎不改变字形的实际位置；图标 advance width 为整 em，19px 容器正好与图标盒子重合，旋转后仍居中

## 1.2.5

- 放大树形视图的图标：展开箭头原来用 12px 字体图标，字形墨迹只有 10 × 5px（`caret-down` 的墨迹只占 em 框的 0.69 × 0.41），比 14px 的节点文字（墨迹高约 13px）明显偏小；现在箭头改为 19px，三角形最长边 13.1px，与文字墨迹高齐平
- 复选框内的对勾 / 半选线由 12px 调到 13px，填满 18px 方框内 14px 的可用区
- 实测（Web，Chrome DPR 1）：收起态箭头墨迹 9 × 14px、展开态 14 × 7px，与节点文字墨迹高 13px 齐平；App 端（MuMu，DPR 3）表现一致

## 1.2.4

- 修复 Web 端 `vapor-input` 容器底色被原生输入框白底盖住：原生 `<input>` 自带白底（浏览器默认 appearance），此前只清了 `border-width` 没清背景，导致 `filled` 变体的浅灰底整块失效、`customClass` 设的底色只在右侧内边距露出一条竖带（App 端原生输入框背景本就是透明的，不受影响）。现在把内部原生输入框的背景显式设为 `transparent`，底色由容器透出
- 修复范围：`vapor-input` 的内部输入框；`vapor-tree-view` 的搜索框自带背景色，不受影响

## 1.2.3

- 调整按钮与输入框的图标默认尺寸：字体图标的字形只占 em 框的 0.78 左右，与文字同字号时图标墨迹只有文字的 0.86 倍，视觉上偏小；按钮图标默认改为文字字号的 1.23 倍左右（mini 14 / small 15 / medium 19 / large 22），输入框前后缀图标 13 / 14 / 17 / 20，清除叉号 14 / 15 / 18 / 20
- `vapor-button` 新增 `iconSize` 属性：留空跟随按钮字号档位，数字按 px 处理，纯数字字符串同样按 px，带单位的字符串原样透传
- 模拟器实测（MuMu，1080×1920，DPR 3）：按钮图标墨迹 15.0px vs 文字墨迹 13.7px（比值 1.10），垂直偏移 0.00px；输入框前后缀图标墨迹 13.3px、清除叉号 11.7px，与同级文字垂直偏移 ≤ 1 设备像素
- Web 端实测（Chrome，DPR 1）：按钮图标墨迹 14.8px vs 文字 14px（比值 1.07），垂直偏移 0.5px；输入框图标尺寸与 App 端一致

## 1.2.2

- 修复图标与文字并排时图标偏低（App 端）：图标字体 ascent 0.875em / descent 0.125em，字形在 em 框内居中，而文字字形偏 em 框上方，两者差约 0.09em；修正改为按平台处理 —— App 端把图标整体上移 1px，Web 端两者本身对齐不做修正
- 1.2.1 里加在 `vapor-icon` 上的全局上移会同时作用到 Web 端，导致 Web 端图标偏高，本次一并撤掉：修正改加在组件的包裹 view 上（App 端 text 节点上的 transform 几乎不改变字形位置，view 上才生效）

## 1.2.1

- 修复实心按钮里的图标颜色不对：此前靠外部样式类 `custom-class="vapor-icon--on-bg"` 传语义色，蒸汽模式样式隔离 2.0 下该通道未生效，图标回落成默认灰；改为由 `vapor-icon` 新增 `onBg` 属性自行挂载语义色类，并提高该规则的选择器权重

## 1.2.0

- 组件库内的图标统一改用 `vapor-icon` 渲染，不再用 CSS 画线或字符拼图：输入框的清除叉号、单元格的右箭头、树形视图的展开箭头与复选框对勾 / 半选线全部换成字体图标，各端字形一致
- `vapor-input` 新增 `prefixIcon` / `suffixIcon` 属性，支持在前后缀位置放置图标（图标名取 `vapor-icon` 的图标名）；清除叉号改用 `close` 字形，配色走图标信息色，`--vapor-input-clear-color` 变量随之移除
- `vapor-button` 新增 `icon` 属性，支持按钮前置图标；图标配色自动跟随变体：`plain` / `dashed` / `text` / `soft` 用类型色（与文字同色），`solid` 用「压在品牌色块上的前景色」；加载态下不显示图标
- `vapor-icon` 新增「压在品牌色块上的前景色」`vapor-icon--on-bg`（浅色模式白字、深色模式深底文字），供实心按钮图标、复选框对勾等场景使用，开放 `--vapor-icon-on-bg-color` 及其深色模式变量
- 跨组件使用 `vapor-icon` 时在 `<script setup>` 里显式 `import`（页面里仍可依赖 easycom 直接使用）
- `tools/contrast-check.js` 补充 on-bg 前景色的判定：这类图标没有自身底色，改为与各品牌填充色块逐一核对（按 WCAG 1.4.11 非文本对比度 3:1）
- 演示页补充输入框前后缀图标、按钮图标示例

## 1.1.0

- 新增 `vapor-icon` 图标组件：支持 `name` / `size` / `type` / `color` / `customClass`，派发 `click` 事件；图标集来自 iconfont.cn 项目「l-vapor-icon」（projectId 5258894），共 599 个字形
- 字体图标按蒸汽模式要求改为 unicode 直显：新增 `tools/build-icons.js`，从 `tools/icons/iconfont.json` 生成 `components/vapor-icon/icons.ts`（图标名 → unicode 码点映射 + 名称联合类型）与 `components/vapor-icon/fonts.scss`（`@font-face` 声明），不再使用 iconfont 默认的 Font Class 写法（App 平台不支持伪元素）
- 图标字体按平台分端加载：App 三端用插件自带的 `static/vapor-icons.ttf`（Android 不支持 woff/woff2），Web 用 `static/vapor-icons.woff2`，小程序端因 `@font-face` 无法引用本地字体文件而改用 base64 内嵌 woff2（自包含，不依赖网络）
- `vapor-icon` 配色接入 `theme.scss` 色板，默认取各色板的「文字色档」，浅色模式对比度 4.67~5.75:1、深色模式 6.78~12.65:1；开放 `--vapor-icon-*-color` 及其深色模式变量
- `vapor-icon` 的字号与自定义颜色走内联样式（蒸汽模式 `text` 的 `font-size` 与 `color` 不继承父级），类型配色走 class；App 端使用 `line-height: normal`，避免原生 `text` 按行高裁剪字形导致大尺寸图标顶部缺失
- `vapor-icon` 的 `size` 支持带单位写法：数字与纯数字字符串按 px 处理，`20px` / `2rem` / `30rpx` 等带单位的字符串原样透传给 CSS（与 `vapor-input` 的 `labelWidth` 约定一致）
- 组件库新增 `static/` 目录存放图标字体；图标源文件（`iconfont.json` 与字体文件）放在 `tools/icons/`，不随组件库分发
- 宿主工程新增 `pages/component/icon/icon` 演示页，覆盖基础用法、尺寸、类型配色、自定义颜色、外部样式类、点击事件与全部 599 个图标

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
- 修复 `vapor-button` 文字对比度：soft / plain / dashed / text 变体的功能色文字统一改用文字色档（白底 ≥ 4.87、浅色底 ≥ 4.51）；深色模式实心按钮改为「亮底 + 深字」（6.78~11.25:1）。CSS 变量名不变，使用者已有覆盖继续生效
- 修复 `max-width` 不支持百分比导致的编译报错，改用像素值
- 修复 `vapor-card` 模板引用未定义的 `titleClass` / `subtitleClass` / `bodyClass` 导致的运行时 `ReferenceError`，改为基于 `customTitleClass` / `customSubtitleClass` / `customBodyClass` 的计算属性
- `defineSlots` 返回类型由 `any` 改为 `void`，并为每个插槽与插槽 props 补充 `@description` 说明
- `vapor-button` / `vapor-card` / `vapor-cell` 新增 `hoverStayTime` 属性，点击态保留时间由原生默认 400ms 缩短，按压效果更快消失；其中 `vapor-button` 默认 `60`，`vapor-card` / `vapor-cell` 默认 `100`
- 重新设计统一主题色板：新增根级 `theme.scss` 作为唯一色源，`vapor-button` / `vapor-text` / `vapor-tag` / `vapor-card` / `vapor-cell` 全部改为 `@import '../../theme.scss';` 引入后派生配色，不再各自硬编码；修改 `theme.scss` 即全局联动。CSS 变量名保持不变，使用者已有覆盖继续生效
- 统一尺寸配置：`theme.scss` 新增公用尺寸 token（`$vapor-size-height` / `-font` / `-line-height` / `-radius` / `-padding-x-control` / `-padding-x-tag` / `-padding-y-tag`），以及标签专用的 `-font-tag` / `-line-height-tag` / `-radius-tag`；`vapor-button` / `vapor-text` / `vapor-tag` 的尺寸 map 全部改由这些 token 派生，同名档位（`medium` 等）的字号 / 行高 / 内边距跨组件一致；`vapor-tag` 尺寸档由 `small / medium / large` 补齐为 `mini / small / medium / large` 四档，与按钮、文本一致
- 深色模式改为由**宿主工程**按需开启，组件库不附带工程级主题文件：`theme.json`、`manifest.json` 的 `defaultAppTheme`、小程序端的 `darkmode` / `themeLocation` 都属于宿主工程职责（框架层的导航栏与页面背景不在组件库管辖范围内），配置说明见 readme 的「宿主工程的深色模式」一节
- 色板参考 uView Pro：功能色分为四档——品牌色 `$vapor-color-*`（对应 uView 的 `--u-type-*`：`primary #2979ff` / `success #19be6b` / `warning #ff9900` / `danger #fa3534` / `info #909399`）、浅色底 `$vapor-color-*-light`（`--u-type-*-light`）、按下态 `$vapor-color-*-active`（`--u-type-*-dark`）、禁用态 `$vapor-color-*-disabled`（`--u-type-*-disabled`），另加文字色 `$vapor-color-*-text`（uView 原色直接当文字偏浅，这里保持同色相加深到 ≥ 4.5:1：`#2563eb` / `#107a45` / `#c2410c` / `#d0271f` / `#6d7077`）。中性色沿用 uView Pro 灰阶（`#303133` / `#606266` / `#6d7077` / `#dcdfe6` / `#e4e7ed` / `#f3f4f6`）
- 修复 `vapor-button` success / warning 各变体对比度不足：solid / plain / dashed / text 四种变体此前均为 3.30 / 3.19:1。现功能色文字统一改用文字色档，白底文字提升到 5.08 / 4.88:1
- 修复 `vapor-button` 柔和变体文字对比度：此前 4.01~4.42:1，现文字改用文字色档、底色改用 uView 的浅色底档，提升到 4.51~4.83:1
- 修复 `vapor-tag` 朴素风格（`plain` 默认为 `true`）文字对比度不足：success / warning 此前为 2.89 / 2.81:1，现底色改用 uView 的 `--u-type-*-light`、描边用 `--u-type-*-disabled`、文字改用文字色档，对比度提升到 4.54 / 4.83:1
- 修复 `vapor-tag` 深色模式实心风格几乎不可见：此前深色模式用暗色亮色（`#4ade80` / `#fbbf24` 等）作底配白字，对比度仅 1.67~2.77:1。现改为「亮底 + 深字」（6.78~11.25:1），与 `vapor-button` 深色实心保持一致
- 修复 `vapor-cell` 右侧箭头对比度不足：默认色由 `$vapor-text-muted`（2.56:1）改为 `$vapor-text-secondary`（4.96:1），深色模式同步改用 `$vapor-text-secondary-dark`
- 演示页不再把页面 class 直接挂在组件标签上：间距统一由外层 `<view>` 承载，块级组件使用 `.demo-block` 包裹、行内组件使用 `.demo-item` 包裹。样式隔离策略 2.0 下父组件样式不作用于子组件（仅 Web 端根节点可能受影响），原写法会导致各端表现不一致
- `vapor-text` 演示页的最大行数示例改用内联 `style="max-width: 280px;"`，不再依赖页面样式作用于组件根节点；同步修正「仅 App 平台生效」的过时文案（`lines` / `userSelect` 由内置 `text` 组件提供，各平台以官方文档为准）
- 统一 `customClass` 的处理：各组件改用 `concat` 合并自定义类名，兼容个别平台以数组形态传入的情况（避免 `join` 时被逗号拼接成非法类名）；`vapor-cell` 由 `:class="[props.customClass]"` 改为与其他组件一致的计算属性
- 移除冗余代码：`vapor-button` / `vapor-card` 的 `hoverStayTime` 计算属性（直接取 props）、`vapor-text` 的 `prefixClass` / `suffixClass`（与 `innerClass` 完全相同，合并为一个）；根节点类名不再在模板静态 class 与计算属性中重复声明
- 组件基础样式改为引用 `theme.scss` 的尺寸 token（`vapor-button` / `vapor-tag` 的 medium 档高度、内边距、圆角、字号、行高），改 token 时基础规则与同名档位同步联动
- 插件元数据修正：`dcloudext.i18n` 与 `widescreen` 由 `√` 改为 `×`（组件库不含多语言机制，宽屏未验证），`repository` 填入仓库地址
- 类型色板与组件样式整体对齐 uView Pro（<https://gitee.com/anyup/uView-Pro>）：朴素标签改为 uView 的 light 模式（浅色底 + 禁用色描边 + 文字色），柔和变体底色改用 uView 浅色底档，实心按钮按下时切到 `--u-type-*-dark` 色；按钮尺寸对齐 uView 的 rpx 体系（`mini` 25px / `small` 30px / `medium` 40px / `large` 50px），标签字号收到 10~12px、圆角 3px；`vapor-text` / `vapor-cell` / `vapor-card` 的中性色同步换成 uView 灰阶
- 实心按钮 / 实心标签上的白字在 success `#19be6b`（2.44:1）、warning `#ff9900`（2.14:1）上低于 3:1，作为与 uView Pro 一致的已知例外登记在 `tools/contrast-check.js` 的 `FILL_TEXT_EXCEPTIONS` 中（输出中标为「⚠️ 例外」并打印原因），除此之外任何填充色低于 3:1 仍然阻断；其余所有文字场景严格满足 AA 4.5:1
- 新增 `vapor-tree-view` 树形视图组件（由独立的 `tree-view` 插件并入组件库）：支持展开 / 收起、单选高亮、复选框多选与半选态、搜索定位、节点禁用、`selectableType="leaf"` 只选叶子、加载态与空态，基于 `list-view` 虚拟列表实现，大数据量下只渲染可见行
- `vapor-tree-view` 按组件库规范重整：组件名 `VaporTreeView`，样式类由 `tree_*` 改为 `vapor-tree-view__*`；样式抽到组件目录下的 `index.scss`，配色改由 `theme.scss` 色板与 CSS 变量驱动并补齐深色模式；外部样式类统一为 `customClass` / `customNodeClass` / `customLabelClass` / `customSearchClass`；`themeColor` 留空时改用组件库主题色（填充用品牌色、文字用同色相加深档以保证对比度）
- `tools/contrast-check.js` 新增「失效控件文字」判定类别：`--disabled` / `--placeholder` / `--muted` 修饰类的文字按 WCAG 1.4.3「失效用户界面组件的文字没有对比度要求」仅作提示、不阻断
- 宿主工程首页的组件导航补上 `vapor-tree-view` 演示页入口（树形视图的完整用法在独立演示页呈现）
- 补充 `vapor-tree-view` 的基座依赖说明：搜索框（`searchable`）使用内置 `input` 组件，App 端属 `uni-form` 模块，需使用包含该模块的基座（自定义调试基座需重新制作）；不开启 `searchable` 时组件不渲染 `input`，不依赖该模块
- 新增 `vapor-input` 输入框组件：支持 `v-model` 双向绑定、左侧标签（`label` / `labelWidth`）、前后缀（`prefix` / `suffix` 插槽）、清除按钮（`clearable`）、禁用与只读、聚焦态主题色（`themeColor`）、三种外观（`variant`：描边 / 浅灰底 / 下划线）与四档尺寸（`size`），并提供 `focus()` / `blur()` / `clear()` 三个 ref 方法
- `vapor-input` 样式接入 `theme.scss` 色板与尺寸 token，开放 12 个 CSS 变量（含深色模式版本）；清除按钮的叉号用 CSS 绘制，不依赖图标字体与图片资源；内置 `input` 无 `readonly` 属性，只读态以 `disabled` 实现，并在文档中标注该平台差异
- `theme.scss` 新增输入框专用的水平内边距 token `$vapor-size-padding-x-input`（mini 6px / small 8px / medium 10px / large 12px，对齐 uView Pro 的 `u-input`）：`vapor-input` 原先沿用按钮档的 20px 内边距，文字离边框过远，改用独立档位后各尺寸同步收紧
- 修复 `vapor-input` 下划线变体（`variant="underline"`）底边呈弧形：尺寸档的 `border-radius` 与下划线变体同为单类选择器、权重相同，圆角未被稳定覆盖。现改用复合选择器 `.vapor-input.vapor-input--underline`（权重更高）并显式置 `border-radius: 0px`，边框改为「三边透明 + 底边实色」，底边为直线且与其它变体保持同样的 1px 边框盒模型
- 修复 `vapor-input` 点击后聚焦边框延迟出现：App 端内置 `input` 的 `focus` 事件要等输入法就绪后才派发（实测手指按下 → focus 事件到达约 190ms），此前聚焦态完全依赖该事件，导致边框在键盘上屏后才变色。现改为「触摸预热」——容器 `touchstart` 时先点亮聚焦态（实测状态翻转在手指按下后 3ms 完成、21ms 出帧），原生 `focus` 事件到达后接管；若一直等不到 `focus`（点到的是容器留白而非输入框），500ms 后自动还原；触摸事件绑在包裹 `view` 上而非原生 `input`，各平台均支持
- 修复 `vapor-input` 的 `labelWidth` 传入数字字符串时触发 `Invalid prop: type check failed` 警告：属性类型改为 `number | string`，内部统一归一化为数字（`parseInt` 后取正数，非法值按 0 处理）；同时在组件库文档新增「属性传值约定」一节，说明数值型属性需用 `:` 绑定
- `vapor-input` 聚焦时不再改变边框颜色，常态 1px 描边框保留：此前聚焦态会把描边（及下划线底边）换成主题色，而 App 端原生 `focus` 事件约 190ms 才派发，导致「边框变色偏晚、跟手差」；为消除延迟改用触摸预热，又引入了滑动时误亮的闪烁。最终方案是聚焦不换色——边框颜色全程不变，既无延迟也无闪烁，聚焦反馈由原生光标承担。CSS 变量 `--vapor-input-border-focus-color` 随之移除（`--vapor-input-border-color` 保留），`themeColor` 属性语义改为常态边框色
- `vapor-input` 的边框过渡时长由官方的 200ms 收短到 100ms：App 端原生 `focus` 事件本身约 190ms 才派发，再叠 200ms 过渡会让聚焦反馈明显迟钝；100ms 是 Material 状态切换动画的通用时长，既保留颜色渐变又不拖沓
- `vapor-input` 的聚焦态改为完全对齐官方 `uni-easyinput-x`：只由原生 `focus` / `blur` 事件驱动，移除原先的「触摸预热」机制。好处是滑动页面、手指划过输入框时不会再误亮聚焦色（此前预热会被划过输入框的触摸触发，而滑动时原生 focus 并未发生，实测 focus 事件 0 次）；代价是 App 端聚焦变色要等原生 focus 事件到达（实测约 190ms），与官方组件行为一致
- `vapor-input` 的边框实现对齐官方 `uni-easyinput-x`：边框画在容器上（恒为 1px），聚焦态只切换 `border-color`、不改变边框宽度（无布局跳动），颜色变化带 0.2s 过渡
- `vapor-input` 演示页新增「密码输入（password）」示例：纯密码框与「标签 + 清除按钮」的密码框各一组，两者独立绑定；密码用布尔属性 `password` 控制（uni-app x 内置 `input` 的 `type` 合法值不含 `password`），实测 App 端掩码渲染正常
- `vapor-input` 的 `labelWidth` 支持带单位：数字按 px 处理（`64` → `64px`），纯数字字符串同样按 px 处理，带单位的字符串（`"64px"` / `"50%"` / `"300rpx"` / `"2rem"`）原样透传给 CSS；实测 App 端 `:label-width="64"` 与 `label-width="64px"` 渲染位置完全一致，`label-width="30%"` 百分比生效，`label-width="300rpx"` 在 360px 逻辑宽度设备上等于 144px（符合「750rpx = 屏幕宽度」）
