/**
 * 请求模块统一出口
 *
 *   import { vaporRequest, createVaporRequest } from '@/uni_modules/vapor-ui/utils/request'
 *   // 也可从 utils 统一入口导入
 *   import { vaporRequest } from '@/uni_modules/vapor-ui/utils'
 */

export { createVaporRequest, create, vaporRequest } from './request'
export { default } from './request'
export { VaporRequestError } from './error'
export { createAbortSource, isAbortError, toAbortError } from './abort'
export { createInterceptorManager } from './interceptors'
export {
	defaultValidateStatus,
	isAbsoluteURL,
	isBinaryData,
	isVaporRequestError
} from './validate'
export {
	getStatusText,
	getRequestErrorText,
	joinURL,
	getHeader,
	setHeader,
	mergeHeaders,
	mergeConfig,
	serializeParams,
	serializeFormData,
	isContentType,
	buildURL,
	defaultTransformRequest,
	normalizeHeaderValues
} from './utils'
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
} from './types'
