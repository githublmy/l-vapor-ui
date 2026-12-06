---
pageClass: has-phone-preview
---

# debounce 防抖

`debounce(fn, wait = 300, options?)` 让连续调用只在停止调用 `wait` 毫秒后执行一次，适合搜索输入、窗口尺寸变化等高频场景。

## 引入

```ts
import { debounce } from '@/uni_modules/vapor-ui/utils'
```

<PhonePreview name="debounce" title="debounce 防抖" path="pages/tool/debounce" />

## 参数

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `fn` | `Function` | - | 需要防抖的原函数 |
| `wait` | `number` | `300` | 等待时间（毫秒） |
| `options.leading` | `boolean` | `false` | 是否在首次调用时立即执行 |
| `options.trailing` | `boolean` | `true` | 是否在停止调用后执行最后一次 |

默认只在结束时执行（`trailing: true`）。设置 `leading: true` 可让首次调用立即执行；只开 `leading` 时，等待窗口内的调用会被忽略，不会延长窗口。

## 示例

```ts
const search = debounce((keyword: string) => {
	// 请求搜索接口
}, 300)

search('vapor')
search('vapor-ui')
```

## 返回值与方法

包装后的函数保留原函数的 `this` 与参数，调用时返回原函数最近一次执行的结果，并附带以下方法：

| 方法 | 说明 |
| --- | --- |
| `cancel()` | 取消等待中的调用 |
| `flush()` | 立即执行等待中的调用 |
| `pending()` | 是否有等待中的调用 |

```ts
// 组件卸载时清理
search.cancel()

// 立即执行尚未执行的那次调用
search.flush()

// 查询是否有等待中的调用
search.pending()
```

## 跨端说明

只使用 `setTimeout` / `clearTimeout`，不依赖 DOM API，Web 与 App 三端行为一致。
