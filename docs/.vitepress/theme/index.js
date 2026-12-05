// VitePress 自定义主题：注册全局组件
import DefaultTheme from 'vitepress/theme'
import PhonePreview from './PhonePreview.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('PhonePreview', PhonePreview)
  }
}
