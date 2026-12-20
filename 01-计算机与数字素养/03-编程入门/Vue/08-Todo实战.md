# 08 Todo 实战：把学过的串起来

这一章做一个完整的 Todo（待办事项）应用。它小到能一口气写完，又覆盖了 Vue 的核心：响应式、计算属性、组件、事件、列表渲染、生命周期、本地存储。做一遍，前面的知识就串成一条线了。

## 功能清单

- 添加待办
- 勾选完成 / 取消完成
- 删除待办
- 筛选（全部 / 进行中 / 已完成）
- 显示剩余数量
- 刷新后数据还在（localStorage 持久化）

## 第一步：数据结构

每个待办是个对象：`{ id, 文本, 已完成 }`。用 ref 包数组存所有待办。

## 第二步：完整代码

建 `src/App.vue`，全敲进去：

```vue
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
```

跑起来（`npm run dev`），你能添加任务、勾选完成、删除、筛选、看剩余数量，刷新页面数据还在。一个能用的 Todo 应用就成了。

## 逐个部件回顾

**输入与添加**：`v-model="新任务"` 收集输入，`@keyup.enter="添加"` 按回车也能加。添加函数里 `trim()` 去空格，空的不加，用 `Date.now()` 当唯一 id。

**列表渲染**：`v-for` 遍历 `可见任务`，`:key="任务.id"` 用唯一 id。checkbox 用 `v-model="任务.已完成"` 双向绑定——勾选状态直接改到数据上（这里改的是数组元素内部属性，是响应式的，可以）。

**动态 class**：`:class="{ 已完成: 任务.已完成 }"`——对象语法，键是类名，值是条件。任务完成时加上「已完成」class，触发删除线样式。筛选按钮的 `.选中` 高亮同理。

**计算属性**：`剩余数量` 和 `可见任务` 都是 computed，任务数据一变自动重算。这就是 computed 的典型用法——从数据派生出显示需要的值。

**筛选**：点按钮改 `当前筛选`，`可见任务` 跟着重新计算，列表自动过滤。

**持久化**：watch 深度监听任务列表，变了就存 localStorage；onMounted 里读回来。`{ deep: true }` 不能少——因为要监听数组内部对象的属性变化（勾选完成），不加深度监听捕获不到。

**样式**：scoped 限定作用域，`.已完成 span` 给完成的任务加删除线。

## 还能加什么

这个小应用可以继续扩展，练手的好方向：

1. **编辑功能**：双击任务文本变成输入框，改完保存。
2. **全选/全不选**：一个 checkbox 控制所有任务的完成状态。
3. **清除已完成**：一键删掉所有完成的任务。
4. **优先级**：给任务加高/中/低优先级，按优先级排序显示。
5. **拆组件**：把任务项拆成 `TodoItem.vue`，用 emit 通知父组件删除。

做一遍这些，你对 Vue 的掌握就扎实了。

## 常见坑

- checkbox 的 v-model 绑到 prop 上（如果拆了组件）——不能直接改 prop，要用 emit 通知父组件。
- watch 忘了 `{ deep: true }`，勾选完成状态变化没存到本地。
- localStorage 存的是字符串，读出来要 `JSON.parse` 转回对象。
- 添加空任务没拦截，`trim()` 判空很重要。
- id 用数组下标——删除后下标变了会 key 冲突，用 `Date.now()` 这种唯一值。

## 小结

- 这个项目串起了：ref/reactive、computed、watch、v-model、v-for、v-if、动态 class、事件、onMounted、localStorage。
- 数据驱动：所有界面变化都来自数据变化，你极少手动操作 DOM。
- 持久化套路：watch 存 + onMounted 读。
- 继续扩展是巩固 Vue 的最好方式。

## 练习题

1. 照着敲出这个 Todo 应用，跑起来，测试所有功能。
2. 加"清除已完成"按钮，一键删除所有完成的任务。
3. 拆出 TodoItem.vue 组件，删除操作用 emit 通知父组件。
4. 加优先级字段和高亮显示，按优先级排序。
5. 思考题：这个应用里哪些地方用了 computed，哪些用了 watch？为什么各选它们？（提示：一个是"算显示值"，一个是"数据变了做动作"。）
