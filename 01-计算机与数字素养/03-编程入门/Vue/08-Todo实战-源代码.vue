<!-- 08-Todo实战 —— 配套源代码 -->
<!-- 从同名 MD 章节提取，按出现顺序排列，每个示例可单独复制运行。 -->
<!-- 注意：标了 ❌ 或「错误示范」的片段故意展示坑，别直接运行。 -->
<!--  -->
<!-- ============================================== -->
<!-- 示例 1（原语言：vue） -->
<!-- ============================================== -->
<template>
  <div class="todo">
    <h1>我的待办清单</h1>

    <!-- 输入区 -->
    <div class="输入区">
      <input
        v-model="新任务"
        @keyup.enter="添加"
        placeholder="输入任务，回车添加"
      >
      <button @click="添加">添加</button>
    </div>

    <!-- 筛选区 -->
    <div class="筛选区">
      <button
        v-for="选项 in 筛选选项"
        :key="选项.值"
        :class="{ 选中: 当前筛选 === 选项.值 }"
        @click="当前筛选 = 选项.值"
      >
        {{ 选项.名 }}
      </button>
    </div>

    <!-- 列表区 -->
    <ul>
      <li
        v-for="任务 in 可见任务"
        :key="任务.id"
        :class="{ 已完成: 任务.已完成 }"
      >
        <input type="checkbox" v-model="任务.已完成">
        <span>{{ 任务.文本 }}</span>
        <button @click="删除(任务.id)">删除</button>
      </li>
    </ul>

    <p v-if="任务列表.length === 0">还没有任务，添加一个吧</p>
    <p>还剩 {{ 剩余数量 }} 项未完成</p>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'

// 数据
const 任务列表 = ref([])
const 新任务 = ref('')
const 当前筛选 = ref('全部')
const 筛选选项 = [
  { 名: '全部', 值: '全部' },
  { 名: '进行中', 值: '进行中' },
  { 名: '已完成', 值: '已完成' }
]

const 剩余数量 = computed(() =>
  任务列表.value.filter(任 => !任.已完成).length
)

const 可见任务 = computed(() => {
  if (当前筛选.value === '进行中') return 任务列表.value.filter(任 => !任.已完成)
  if (当前筛选.value === '已完成') return 任务列表.value.filter(任 => 任.已完成)
  return 任务列表.value
})

// 方法
function 添加() {
  const 文本 = 新任务.value.trim()
  if (!文本) return
  任务列表.value.push({
    id: Date.now(),
    文本,
    已完成: false
  })
  新任务.value = ''
}

function 删除(id) {
  任务列表.value = 任务列表.value.filter(任 => 任.id !== id)
}

// 持久化：数据变化时存到本地
watch(任务列表, (新列表) => {
  localStorage.setItem('todos', JSON.stringify(新列表))
}, { deep: true })

// 启动时读本地数据
onMounted(() => {
  const 存的 = localStorage.getItem('todos')
  if (存的) {
    任务列表.value = JSON.parse(存的)
  }
})
</script>

<style scoped>
.todo { max-width: 500px; margin: 40px auto; font-family: sans-serif; }
.输入区 input { padding: 8px; width: 300px; }
.输入区 button { padding: 8px 16px; }
.筛选区 { margin: 16px 0; }
.筛选区 button { margin-right: 8px; }
.筛选区 .选中 { background: #333; color: white; }
ul { list-style: none; padding: 0; }
li { display: flex; align-items: center; gap: 10px; padding: 8px 0; }
li.已完成 span { text-decoration: line-through; color: #999; }
</style>
