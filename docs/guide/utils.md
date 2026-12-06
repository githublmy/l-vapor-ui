# 工具方法

`uni_modules/vapor-ui/utils` 提供时间工具、防抖、节流与随机 ID 等纯函数工具，不依赖组件上下文，页面和组件里都可以直接导入。

```ts
import { vaporDate, debounce, throttle, createId } from '@/uni_modules/vapor-ui/utils'
```

> `@` 指向项目根目录；也可以按相对路径导入，例如 `../../uni_modules/vapor-ui/utils`。

## 时间工具

时间工具采用链式调用，入口是 `vaporDate()`，**不传参数时取当前时间**：

```ts
vaporDate().format('YYYY-MM-DD')
vaporDate('2026-02-03').endOfMonth().format('YYYY-MM-DD')
```

`vaporDate(input?)` 的 `input` 支持毫秒时间戳、10 位秒级时间戳、日期字符串和 `Date`。日期字符串支持 `YYYY-MM-DD`、`YYYY/MM/DD`，日期与时间之间可用空格或 `T`，时间可带 `HH:mm[:ss[.SSS]]`；其他格式（如带时区的 ISO 8601）交给运行时解析。纯数字字符串只有长度不少于 10 位时才按时间戳处理，避免 `'2026'` 这类短串被误解析成 1970 年，过短的纯数字串视为非法。数字入参中，正数且小于 `1e10` 时按秒级时间戳处理，11 位及以上按毫秒处理；负数一律按毫秒处理。未传参数时取当前时间，显式传入 `null` 视为非法入参。非法入参不会抛异常，可通过 `isValid()` 判断。

### 格式化

```ts
vaporDate().format(pattern = 'YYYY-MM-DD HH:mm:ss'): string
```

| token | 含义 | 示例 |
| --- | --- | --- |
| `YYYY` | 四位年份 | `2026` |
| `YY` | 两位年份 | `26` |
| `MM` / `M` | 两位 / 一位月份 | `01` / `1` |
| `DD` / `D` | 两位 / 一位日期 | `02` / `2` |
| `HH` / `H` | 两位 / 一位小时（24 小时制） | `03` / `3` |
| `mm` / `m` | 两位 / 一位分钟 | `04` / `4` |
| `ss` / `s` | 两位 / 一位秒 | `05` / `5` |
| `SSS` | 三位毫秒 | `006` |

```ts
vaporDate().format('YYYY-MM-DD HH:mm:ss')
vaporDate('2026-12-06').format('YYYY年MM月DD日')
vaporDate(1764972000000).format('YY-M-D H:m')
vaporDate('2026-02-30').format() // ''，非法日期
```

模板中除 token 外的字符都会原样输出，因此可以自由组合年月、年月日时分和任意分隔符，日期与时间之间的分隔符也能随意替换：

```ts
vaporDate().format('YYYY年MM月')                 // 2026年12月
vaporDate().format('YYYY年MM月DD日_HH:mm')       // 2026年12月06日_08:30
vaporDate().format('YYYY.MM.DD | HH时mm分ss秒')  // 2026.12.06 | 08时30分00秒
vaporDate().format('YYYYMMDDHHmmss')             // 20261206083000
```

> 模板中的 `Y`、`M`、`D`、`H`、`m`、`s` 会被当作 token 替换；如果需要原样输出这些字母本身，请暂时改用其他分隔符。

### 时间边界与日期计算

边界方法返回新的 `VaporDate`，不会修改原对象，可以继续链式调用。`startOf` / `endOf` 支持 `day`、`month`、`year`，也提供了语义化的快捷方法。

| 方法 | 说明 |
| --- | --- |
| `startOf(unit)` / `endOf(unit)` | 指定单位（`day` / `month` / `year`）的开始 / 结束 |
| `startOfDay()` / `endOfDay()` | 当天开始 `00:00:00.000` / 结束 `23:59:59.999` |
| `startOfMonth()` / `endOfMonth()` | 当月第一天 / 最后一天 |
| `startOfYear()` / `endOfYear()` | 当年第一天 / 最后一天 |
| `daysInMonth()` | 当月天数（28–31） |
| `isLeapYear()` | 是否闰年 |
| `add(amount, unit)` | 增加时间，unit 支持 `year` / `month` / `day` / `hour` / `minute` / `second` |
| `subtract(amount, unit)` | 减少时间，unit 同上 |
| `toDate()` | 转为新的 `Date`，非法时间返回 `null` |
| `valueOf()` / `timestamp()` | 毫秒时间戳，非法时间返回 `NaN` |
| `isValid()` | 是否为合法时间 |

```ts
vaporDate().startOfMonth().format('YYYY-MM-DD')              // 当前月第一天
vaporDate().endOfMonth().format('YYYY-MM-DD')                // 当前月最后一天
vaporDate('2026-02-03').startOfMonth().format('YYYY-MM-DD')  // 2026-02-01
vaporDate('2026-02-03').endOfMonth().format('YYYY-MM-DD')    // 2026-02-28
vaporDate().endOfDay().format('YYYY-MM-DD HH:mm:ss.SSS')     // 当天 23:59:59.999
vaporDate('2024-02-01').daysInMonth()                        // 29
vaporDate('2024-01-01').isLeapYear()                         // true
```

所有计算均按设备本地时区进行。非法时间调用 `.format()` 返回空串，`.daysInMonth()` 返回 `0`，`.isLeapYear()` 返回 `false`，`.isValid()` 返回 `false`。传入未知单位（如 `week`）同样会得到非法实例，不会静默降级。

### 时间加减

`add(amount, unit)` / `subtract(amount, unit)` 支持年、月、日、时、分、秒，数量可以为负数。

```ts
vaporDate().add(7, 'day').format('YYYY-MM-DD')        // 7 天后
vaporDate().subtract(7, 'day').format('YYYY-MM-DD')   // 7 天前
vaporDate().add(-7, 'day').format('YYYY-MM-DD')       // 等价于 subtract(7, 'day')

vaporDate('2026-01-31').add(1, 'month').format('YYYY-MM-DD') // 2026-02-28，自动处理月末
vaporDate('2024-02-29').add(1, 'year').format('YYYY-MM-DD')  // 2025-02-28
vaporDate().add(2, 'hour').format('YYYY-MM-DD HH:mm')
vaporDate().subtract(90, 'minute').format('YYYY-MM-DD HH:mm')
vaporDate().add(3661, 'second').format('YYYY-MM-DD HH:mm:ss')
```

年和月会按目标月份的实际天数自动收敛，例如 1 月 31 日加 1 个月得到 2 月最后一天；日、时、分、秒按本地日历字段计算。

## 防抖与节流

```ts
debounce(fn, wait = 300, options?: { leading?: boolean; trailing?: boolean })
throttle(fn, wait = 300, options?: { leading?: boolean; trailing?: boolean })
```

- **防抖**：连续调用只在停止调用 `wait` 毫秒后执行一次。默认只在结束时执行（`trailing: true`），设置 `leading: true` 可让首次调用立即执行；只开 `leading` 时，等待窗口内的调用会被忽略，不会延长窗口。
- **节流**：`wait` 毫秒内最多执行一次。默认首次立即执行、结束时补执行最后一次；可用 `leading` / `trailing` 关闭对应行为。只开 `trailing`（`leading: false`）时，每次执行都会延迟到窗口结束。
- 两者都会保留原函数的 `this` 与参数，调用时返回原函数最近一次执行的结果；包装后的函数附带 `cancel()`、`flush()`、`pending()`。

```ts
const search = debounce((keyword: string) => {
	// 请求搜索接口
}, 300)

search('vapor')
search('vapor-ui')

// 组件卸载时清理
search.cancel()
```

```ts
const onScroll = throttle((event: any) => {
	// 处理滚动
}, 100)

onScroll.flush() // 立即执行尚未执行的那次调用
onScroll.pending() // 是否有等待中的调用
```

## 随机 ID

```ts
createId(prefix = '', length = 16, idCase = 'lower'): string
```

由「随机串 + 自增序号」组成，默认位数下同一毫秒内连续生成也不会重复。

- `length` 控制生成 ID 的位数（**不含前缀**），默认 16，取值 1–128
- `idCase` 控制生成部分的字母大小写：`'lower'` 全小写（默认）、`'upper'` 全大写；前缀保持传入时的大小写

```ts
createId()                          // 3f9k2j1a8c3d9e2b（16 位小写）
createId('user-', 12)               // user-3f9k2j1a8c3
createId('row-', 6)                 // row-3f9k2j
createId('user-', 12, 'upper')      // user-3F9K2J1A8C3
```

> 位数很短（≤4 位）时会退化为自增序号，在计数器回绕前不重复：4 位约 168 万次、3 位约 4.7 万次、2 位约 1296 次、1 位约 36 次调用后开始回绕。基于 `Math.random`，不是加密安全随机数，仅适合列表 `key`、临时节点 id 等场景。安全场景请使用后端或平台提供的加密随机 API。

## 跨端说明

工具只使用 `Date`、`Math`、`setTimeout`、`clearTimeout`，不使用 `Intl`、`toLocaleString`、`crypto` 或 DOM API，Web 与 App 三端行为一致。时间按设备本地时区格式化。
