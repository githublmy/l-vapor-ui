import App from './App.uvue'

import { createSSRApp } from 'vue'
import { createPinia } from 'pinia'
import { createPersistedState } from '@/uni_modules/vapor-ui/utils'

export function createApp() {
	const app = createSSRApp(App)
	const pinia = createPinia()
	// 注册 vapor-ui 的 Pinia 持久化插件
	pinia.use(createPersistedState())
	app.use(pinia)
	return {
		app
	}
}
