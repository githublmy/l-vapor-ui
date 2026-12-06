/**
 * vapor-ui Pinia 状态持久化插件（uni-app x / uni-app 适配）
 *
 * 基于 uni.getStorageSync / uni.setStorageSync 实现状态持久化。
 * 通过 defineStore 的 persist 选项声明持久化配置，插件按配置决定是否持久化及持久化哪些字段。
 * 未声明 persist 的 store 不会被持久化。
 *
 * 用法（main.ts / main.js）：
 *   import { createPinia } from 'pinia'
 *   import { createPersistedState } from '@/uni_modules/vapor-ui/utils'
 *
 *   const pinia = createPinia()
 *   pinia.use(createPersistedState())
 *   app.use(pinia)
 *
 * 用法（store 文件）：
 *   // 整个 state 持久化
 *   defineStore('config', () => {
 *     const theme = ref('light')
 *     return { theme }
 *   }, { persist: true })
 *
 *   // 只持久化指定字段
 *   defineStore('user', () => {
 *     const token = ref('')
 *     const name = ref('')
 *     return { token, name }
 *   }, { persist: { paths: ['token'] } })
 */

/** store 级别持久化配置 */
export type PersistOptions = {
	/** 指定持久化的字段路径，不传则持久化整个 state */
	paths? : string[]
	/** 当前 store 的 storage key 前缀，覆盖全局 prefix */
	prefix? : string
	/** 当前 store 的完整 storage key，指定后不再拼接 prefix 和 store id */
	key? : string
	/** 当前 store 的写入防抖毫秒数，0 表示立即写入 */
	debounce? : number
}

/** defineStore 中的 persist 配置 */
export type PersistConfig = boolean | PersistOptions

/** 全局插件配置 */
export type GlobalPersistOptions = {
	/** 全局 storage key 前缀，默认 'pinia' */
	prefix? : string
	/** 全局写入防抖毫秒数，默认 0 */
	debounce? : number
}

/** 插件读取到的 store 能力（只声明持久化用到的部分，不依赖 pinia 类型） */
type PersistStore = {
	$id : string
	$state : Record<string, any>
	$patch : (state : Record<string, any>) => void
	$subscribe : (callback : () => void, options? : Record<string, any>) => void
}

/** Pinia 插件上下文 */
export type PersistPluginContext = {
	store : PersistStore
	/** defineStore 的选项；兼容 Pinia 的泛型选项类型，插件只读取 persist */
	options : { persist? : PersistConfig } & Record<string, any>
}

/** Pinia 插件 */
export type PersistPlugin = (context : PersistPluginContext) => void

/** 反序列化 storage 中的值，非法内容返回 null */
function deserialize(raw : any) : Record<string, any> | null {
	if (raw == null) return null
	// 个别平台可能直接返回对象，兼容一下
	if (typeof raw != 'string') {
		return typeof raw == 'object' ? raw : null
	}
	if (raw == '') return null
	try {
		const parsed = JSON.parse(raw)
		return parsed != null && typeof parsed == 'object' ? parsed : null
	} catch (e) {
		return null
	}
}

/**
 * 创建 Pinia 持久化插件
 *
 * @param globalOptions 全局默认配置
 * @returns Pinia 插件，注册方式：pinia.use(createPersistedState())
 */
export function createPersistedState(globalOptions : GlobalPersistOptions = {}) : PersistPlugin {
	const globalPrefix = globalOptions.prefix != null ? globalOptions.prefix : 'pinia'
	const globalDebounce = globalOptions.debounce != null ? globalOptions.debounce : 0

	return function persistedStatePlugin(context : PersistPluginContext) {
		const store = context.store
		// 读取 store 级别配置，未声明 persist 的 store 不处理
		const persistOpt = context.options != null ? context.options.persist : null
		if (!persistOpt) return

		const config : PersistOptions = typeof persistOpt == 'object' ? persistOpt : {}
		const paths = config.paths != null && config.paths.length > 0 ? config.paths : null
		const debounce = config.debounce != null ? config.debounce : globalDebounce
		const wait = debounce > 0 ? debounce : 0
		// key 优先：指定了完整 key 直接用，否则用 prefix_storeId
		const keyPrefix = config.prefix != null && config.prefix != '' ? config.prefix : globalPrefix
		const storageKey = config.key != null && config.key != '' ? config.key : keyPrefix + '_' + store.$id

		let timer : number | null = null

		/** 按 paths 从对象中取需要持久化的字段 */
		function pick(source : Record<string, any>) : Record<string, any> {
			if (paths == null) return source
			const picked : Record<string, any> = {}
			for (let i = 0; i < paths.length; i++) {
				const key = paths[i]
				// 用 typeof 判断，允许持久化显式的 null
				if (typeof source[key] != 'undefined') {
					picked[key] = source[key]
				}
			}
			return picked
		}

		/** 从 storage 恢复状态 */
		function restore() : void {
			try {
				const saved = deserialize(uni.getStorageSync(storageKey))
				if (saved == null) return
				// 只恢复当前配置的字段，避免旧数据带上已移除的字段
				store.$patch(pick(saved))
			} catch (e) {
				console.error('[vapor-ui/persist] 恢复失败:', store.$id, e)
			}
		}

		/** 写入 state 到 storage */
		function save() : void {
			try {
				uni.setStorageSync(storageKey, JSON.stringify(pick(store.$state)))
			} catch (e) {
				console.error('[vapor-ui/persist] 保存失败:', store.$id, e)
			}
		}

		/** 按防抖配置安排写入 */
		function scheduleSave() : void {
			if (wait <= 0) {
				save()
				return
			}
			if (timer != null) {
				clearTimeout(timer)
			}
			timer = setTimeout(() => {
				timer = null
				save()
			}, wait)
		}

		// 先恢复再订阅，避免恢复动作触发一次写回
		restore()

		store.$subscribe(
			() => {
				scheduleSave()
			},
			{ detached: true, deep: true, flush: 'post' }
		)
	}
}

export default createPersistedState
