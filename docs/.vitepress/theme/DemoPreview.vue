<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  /** 组件名，对应 demo 的路由名，如 button */
  name: { type: String, required: true },
  /** 演示区高度（px），默认按组件内容自适应范围给出 */
  height: { type: Number, default: 360 },
  /** iframe 内演示页的标题 */
  title: { type: String, default: '组件演示' }
})

const src = computed(() => `/vapor-ui/demo/#/pages/component/${props.name}/${props.name}`)

const loading = ref(true)
const frame = ref(null)
const realHeight = ref(props.height)

// 演示页加载完成后，读取其内容高度做自适应（同源，可直接访问）
function syncHeight() {
  const el = frame.value
  if (!el) return
  try {
    const doc = el.contentDocument
    const h = doc?.documentElement?.scrollHeight
    if (h && h > 120) realHeight.value = Math.min(Math.max(h + 16, 200), 900)
  } catch {
    /* 跨域或尚未就绪时保持 prop 高度 */
  }
}

function onLoad() {
  loading.value = false
  syncHeight()
}

watch(
  () => props.name,
  () => {
    loading.value = true
    realHeight.value = props.height
  }
)
</script>

<template>
  <div class="demo-preview">
    <div class="demo-preview__bar">
      <span class="demo-preview__dot demo-preview__dot--r"></span>
      <span class="demo-preview__dot demo-preview__dot--y"></span>
      <span class="demo-preview__dot demo-preview__dot--g"></span>
      <span class="demo-preview__label">实时预览</span>
      <a
        class="demo-preview__open"
        :href="src"
        target="_blank"
        rel="noopener noreferrer"
        >新窗口打开 ↗</a
      >
    </div>
    <div class="demo-preview__stage" :style="{ height: realHeight + 'px' }">
      <div v-if="loading" class="demo-preview__loading">加载中…</div>
      <iframe
        ref="frame"
        class="demo-preview__frame"
        :src="src"
        :title="title"
        loading="lazy"
        @load="onLoad"
      ></iframe>
    </div>
  </div>
</template>

<style scoped>
.demo-preview {
  margin: 16px 0 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  overflow: hidden;
  background: var(--vp-c-bg);
}
.demo-preview__bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  background: var(--vp-c-bg-soft);
  border-bottom: 1px solid var(--vp-c-divider);
}
.demo-preview__dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  display: inline-block;
}
.demo-preview__dot--r {
  background: #ff5f57;
}
.demo-preview__dot--y {
  background: #febc2e;
}
.demo-preview__dot--g {
  background: #28c840;
}
.demo-preview__label {
  margin-left: 8px;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.demo-preview__open {
  margin-left: auto;
  font-size: 12px;
  text-decoration: none;
}
.demo-preview__stage {
  position: relative;
  width: 100%;
}
.demo-preview__frame {
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
}
.demo-preview__loading {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--vp-c-text-3);
  font-size: 13px;
  pointer-events: none;
}
</style>
