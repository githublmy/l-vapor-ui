import { ref } from 'vue'
import { defineStore } from 'pinia'

/** 示例 storage key，页面读取快照时复用 */
export const PERSIST_DEMO_STORAGE_KEY = 'vapor_demo_persist'

/**
 * 演示项目没有扩展 Pinia 的 persist 类型，用 any 跳过未知选项检查；
 * 实际项目可在 .d.ts 中扩展 DefineStoreOptionsBase，获得完整类型提示。
 */
const persistOptions : any = {
	persist: {
		paths: ['nickname', 'count'],
		key: PERSIST_DEMO_STORAGE_KEY
	}
}

/** 持久化示例 store：昵称与计数写入 storage，重启后自动恢复 */
export const usePersistDemoStore = defineStore('persistDemo', () => {
	const nickname = ref('vapor')
	const count = ref(0)
	return { nickname, count }
}, persistOptions)
