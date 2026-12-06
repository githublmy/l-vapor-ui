---
pageClass: has-phone-preview
---

# throttle 节流

`throttle(fn, wait = 300, options?)` 让函数在 `wait` 毫秒内最多执行一次，适合滚动、拖拽、连续点击等持续触发的事件。

## 引入

```ts
import { throttle } from '@/uni_modules/vapor-ui/utils'
```

<PhonePreview name="throttle" title="throttle 节流" path="pages/tool/throttle" />

## 参数

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `fn` | `Function` | - | 需要节流的原函数 |
| `wait` | `number` | `300` | 节流间隔（毫秒） |
| `options.leading` | `boolean` | `true` | 是否在周期开始时立即执行 |
| `options.trailing` | `boolean` | `true` | 是否在周期结束时补执行最后一次 |

默认首次立即执行、结束时补执行最后一次；可用 `leading` / `trailing` 关闭对应行为。只开 `trailing`（`leading: false`）时，每次执行都会延迟到窗口结束。

## 示例

```ts
const onScroll = throttle((event: any) => {
	// 处理滚动
}, 100)
```

## 返回值与方法

包装后的函数保留原函数的 `this` 与参数，调用时返回原函数最近一次执行的结果，并附带以下方法：

| 方法 | 说明 |
| --- | --- |
| `cancel()` | 取消等待中的调用 |
| `flush()` | 立即执行等待中的调用 |
| `pending()` | 是否有等待中的调用 |

```ts
onScroll.flush()   // 立即执行尚未执行的那次调用
onScroll.pending() // 是否有等待中的调用
onScroll.cancel()  // 取消等待中的调用
```

## 跨端说明

只使用 `setTimeout` / `clearTimeout`，不依赖 DOM API，Web 与 App 三端行为一致。
