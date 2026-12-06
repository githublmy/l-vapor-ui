/**
 * vapor-ui 工具方法统一出口
 *
 * 页面 / 组件按需导入：
 *   import { vaporDate, debounce, throttle, createId } from '@/uni_modules/vapor-ui/utils'
 *
 * Pinia 持久化插件在 main.ts / main.js 中注册：
 *   import { createPersistedState } from '@/uni_modules/vapor-ui/utils'
 *   const pinia = createPinia()
 *   pinia.use(createPersistedState())
 */

export { vaporDate } from './date'
export type { VaporDate, DateInput, DateUnit, DateAddUnit } from './date'
export { debounce, throttle } from './function'
export type { AnyFunction, ControlledFunction, DebounceOptions, ThrottleOptions } from './function'
export { createId } from './id'
export type { IdCase } from './id'
export { createPersistedState } from './persist'
export type { PersistOptions, PersistConfig, GlobalPersistOptions, PersistPlugin, PersistPluginContext } from './persist'
