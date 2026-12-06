/**
 * vapor-ui 工具方法统一出口
 *
 * 页面 / 组件按需导入：
 *   import { vaporDate, debounce, throttle, createId, vaporRequest } from '@/uni_modules/vapor-ui/utils'
 *
 * 请求模块也可单独导入：
 *   import { createVaporRequest } from '@/uni_modules/vapor-ui/utils/request'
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

// 请求模块：实现、类型与校验集中在 ./request 目录
export {
	vaporRequest,
	createVaporRequest,
	create,
	VaporRequestError,
	createAbortSource,
	isAbortError,
	toAbortError,
	createInterceptorManager,
	defaultValidateStatus,
	isAbsoluteURL,
	isBinaryData,
	isVaporRequestError,
	getRequestErrorText
} from './request'
export type {
	VaporMethod,
	VaporRequestHeaders,
	VaporRequestParams,
	VaporParamsSerializer,
	VaporValidateStatus,
	VaporTransformRequest,
	VaporTransformResponse,
	VaporRequestConfig,
	VaporTaskHolder,
	VaporResponse,
	VaporRequestPromise,
	VaporInterceptor,
	VaporInterceptorChainItem,
	VaporInterceptorManager,
	VaporAxiosInstance,
	VaporAbortToken,
	VaporAbortSource
} from './request'
