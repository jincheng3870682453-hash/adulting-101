<!-- 06-生命周期 —— 配套源代码 -->
<!-- 从同名 MD 章节提取，按出现顺序排列，每个示例可单独复制运行。 -->
<!-- 注意：标了 ❌ 或「错误示范」的片段故意展示坑，别直接运行。 -->
<!--  -->
<!-- ============================================== -->
<!-- 示例 1（原语言：text） -->
<!-- ============================================== -->
创建（setup）
  ↓
挂载前（onBeforeMount）
  ↓
挂载完成（onMounted）      ← 发请求、操作 DOM 常在这
  ↓
────────── 运行期 ──────────
  数据变了 → 更新前（onBeforeUpdate）→ 更新完成（onUpdated）
  ↓
卸载前（onBeforeUnmount）  ← 清理定时器、事件监听
  ↓
卸载完成（onUnmounted）

<!-- ============================================== -->
<!-- 示例 2（原语言：vue） -->
<!-- ============================================== -->
<script setup>
import { ref, onMounted } from 'vue'

const 咖啡单 = ref([])

onMounted(async () => {
  // 组件已显示在页面上，这时发请求拿数据
  const res = await fetch('/api/coffee')
  咖啡单.value = await res.json()
})
</script>

<!-- ============================================== -->
<!-- 示例 3（原语言：vue） -->
<!-- ============================================== -->
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const 时间 = ref(new Date())
let 定时器 = null

onMounted(() => {
  定时器 = setInterval(() => {
    时间.value = new Date()
  }, 1000)
})

onBeforeUnmount(() => {
  clearInterval(定时器)   // 组件没了，定时器必须清掉，否则内存泄漏
})
</script>

<!-- ============================================== -->
<!-- 示例 4（原语言：js） -->
<!-- ============================================== -->
import { onUpdated } from 'vue'
onUpdated(() => {
  console.log('页面更新了')
})

<!-- ============================================== -->
<!-- 示例 5（原语言：js） -->
<!-- ============================================== -->
import {
  onMounted, onBeforeMount, onUpdated,
  onBeforeUpdate, onBeforeUnmount, onUnmounted
} from 'vue'

<!-- ============================================== -->
<!-- 示例 6（原语言：js） -->
<!-- ============================================== -->
// Vue 2 选项式 API（老写法）
export default {
  mounted() { ... },
  beforeDestroy() { ... }
}

<!-- ============================================== -->
<!-- 示例 7（原语言：js） -->
<!-- ============================================== -->
// Vue 3 组合式 API（现在推荐）
onMounted(() => { ... })
onBeforeUnmount(() => { ... })

<!-- ============================================== -->
<!-- 示例 8（原语言：vue） -->
<!-- ============================================== -->
<template>
  <div>
    <p v-if="加载中">加载中...</p>
    <ul v-else>
      <li v-for="咖啡 in 咖啡单" :key="咖啡.id">{{ 咖啡.名 }} {{ 咖啡.价格 }}元</li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const 加载中 = ref(true)
const 咖啡单 = ref([])

onMounted(async () => {
  // 模拟发请求
  await new Promise(resolve => setTimeout(resolve, 1000))
  咖啡单.value = [
    { id: 1, 名: '美式', 价格: 25 },
    { id: 2, 名: '拿铁', 价格: 28 }
  ]
  加载中.value = false
})
</script>
