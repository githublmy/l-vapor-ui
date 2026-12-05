// VitePress 自定义主题入口：注册全局组件
import DefaultTheme from 'vitepress/theme'
import DemoPreview from './DemoPreview.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('DemoPreview', DemoPreview)
  }
}
