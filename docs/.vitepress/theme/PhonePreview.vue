<script setup>
import { computed, ref, watch } from 'vue'
import { useData } from 'vitepress'

const props = defineProps({
  /** 组件名，对应 demo 的路由名，如 button */
  name: { type: String, required: true },
  /** 手机框顶部显示的标题 */
  title: { type: String, default: '' }
})

const { site } = useData()

// demo 部署在文档站同域下，用 hash 路由可直接定位到对应组件
const src = computed(() => `${site.value.base}demo/#/pages/component/${props.name}/${props.name}`)

const loading = ref(true)
const iframeRef = ref(null)

function onLoad() {
  loading.value = false
  enableScroll()
}

watch(
  () => props.name,
  () => {
    loading.value = true
  }
)

/*
 * uni-app x 的页面运行时给 .demo-page-host（flex:1）钉了 overflow:hidden，
 * 内容比手机屏高时会被直接裁掉、无法滚动（典型如 icon 网格 ~8000px）。
 * iframe 与文档站同域，这里在加载后放开裁剪，让 demo 内容恢复自然滚动。
 *
 * 注意：iframe 的 load 事件在壳文档就绪时触发，而 uni-app 是 hash 路由、
 * .demo-page-host 由前端异步渲染，晚于 load。所以这里轮询等元素出现再改，
 * 最多等 ~4s；每次 src 变化（切换组件）都会重新触发 onLoad。
 */
let scrollTimer = null
function enableScroll() {
  if (scrollTimer) {
    clearTimeout(scrollTimer)
    scrollTimer = null
  }
  let tries = 0
  const attempt = () => {
    tries++
    let hosts = null
    try {
      const doc = iframeRef.value?.contentDocument
      hosts = doc ? doc.querySelectorAll('.demo-page-host') : null
    } catch (e) {
      hosts = null
    }
    if (hosts && hosts.length) {
      hosts.forEach((el) => {
        el.style.overflowY = 'auto'
        el.style.overflowX = 'hidden'
        el.style.webkitOverflowScrolling = 'touch'
      })
      return
    }
    if (tries < 40) {
      scrollTimer = setTimeout(attempt, 100)
    }
  }
  attempt()
}
</script>

<template>
  <div class="phone-preview">
    <div class="phone-preview__frame">
      <div class="phone-preview__bar">
        <span class="phone-preview__title">{{ title || name }}</span>
        <a
          class="phone-preview__open"
          :href="src"
          target="_blank"
          rel="noopener noreferrer"
          title="新窗口打开"
          aria-label="新窗口打开"
        >
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M14 4h6v6" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M20 4l-9 9" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
      </div>
      <div class="phone-preview__screen">
        <div v-if="loading" class="phone-preview__loading">加载中…</div>
        <iframe
          class="phone-preview__iframe"
          ref="iframeRef"
          :src="src"
          :title="title || name"
          loading="lazy"
          @load="onLoad"
        ></iframe>
      </div>
    </div>
  </div>
</template>

<style scoped>
/*
 * 手机模拟器预览：仿 Wot UI 文档站最右侧的固定真机预览。
 * 桌面端（>=1440px）固定在视口右侧，正文区通过 custom.css 预留出等宽空间；
 * 窄屏降级为正文内联展示，避免把正文挤成一条窄缝。
 */
.phone-preview {
  display: flex;
  justify-content: center;
  width: 100%;
  margin: 24px 0;
}

.phone-preview__frame {
  display: flex;
  flex-direction: column;
  width: 100%;
  /* 375px 屏宽 + 左右各 1px 描边，贴近真机宽度 */
  max-width: 377px;
  height: 78vh;
  min-height: 560px;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 18px;
  background-color: var(--vp-c-bg);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
}

.phone-preview__bar {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: space-between;
  height: 40px;
  padding: 0 10px 0 14px;
  border-bottom: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
}

.phone-preview__title {
  overflow: hidden;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.phone-preview__open {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 6px;
  color: var(--vp-c-text-2);
  text-decoration: none;
  transition: color 0.25s, background-color 0.25s;
}

.phone-preview__open:hover {
  background-color: var(--vp-c-default-soft);
  color: var(--vp-c-brand-1);
}

.phone-preview__screen {
  position: relative;
  flex: 1;
  min-height: 0;
  background-color: var(--vp-c-bg-soft);
}

.phone-preview__iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}

.phone-preview__loading {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: var(--vp-c-text-3);
  pointer-events: none;
}

/* ============ 桌面端：固定在内容区右侧，不随滚动移动 ============ */
@media (min-width: 1440px) {
  .phone-preview {
    position: fixed;
    top: calc(var(--vp-nav-height) + 24px);
    /*
     * 锚定在「内容区右缘」外侧，而不是视口最右缘：
     * 视口右侧本就留有 (100vw - 布局最大宽度) / 2 的外边距，
     * 若直接贴视口右缘会压住页内目录。这里用与导航栏一致的 32px 内缩，
     * 让手机框右缘与导航栏右缘对齐，左侧再由内容区的 padding 让出 32px 间隙。
     */
    right: calc((100vw - var(--vp-layout-max-width)) / 2 + 32px);
    z-index: 20;
    width: 377px;
    height: calc(100vh - var(--vp-nav-height) - 48px);
    margin: 0;
  }

  .phone-preview__frame {
    max-width: none;
    height: 100%;
    min-height: 0;
  }
}
</style>
