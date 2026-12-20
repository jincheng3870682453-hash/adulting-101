<!-- 04-组件基础 —— 配套源代码 -->
<!-- 从同名 MD 章节提取，按出现顺序排列，每个示例可单独复制运行。 -->
<!-- 注意：标了 ❌ 或「错误示范」的片段故意展示坑，别直接运行。 -->
<!--  -->
<!-- ============================================== -->
<!-- 示例 1（原语言：vue） -->
<!-- ============================================== -->
<template>
  <div class="card">
    <h3>{{ 名字 }}</h3>
    <p>{{ 描述 }}</p>
    <span class="price">{{ 价格 }} 元</span>
  </div>
</template>

<script setup>
// 接收外部传进来的数据（下一章细讲 props，这里先用着）
defineProps({
  名字: String,
  描述: String,
  价格: Number
})
</script>

<style scoped>
.card {
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 20px;
  width: 220px;
  text-align: center;
}
.price { color: #e67e22; font-weight: bold; }
</style>

<!-- ============================================== -->
<!-- 示例 2（原语言：vue） -->
<!-- ============================================== -->
<template>
  <div>
    <h1>今日菜单</h1>
    <CoffeeCard 名字="美式" 描述="清爽纯粹" :价格="25" />
    <CoffeeCard 名字="拿铁" 描述="香醇顺滑" :价格="28" />
  </div>
</template>

<script setup>
import CoffeeCard from './components/CoffeeCard.vue'
</script>

<!-- ============================================== -->
<!-- 示例 3（原语言：vue） -->
<!-- ============================================== -->
<template>
  <div class="cards">
    <CoffeeCard
      v-for="咖啡 in 咖啡单"
      :key="咖啡.id"
      :名字="咖啡.名"
      :描述="咖啡.描述"
      :价格="咖啡.价格"
    />
  </div>
</template>

<script setup>
import CoffeeCard from './components/CoffeeCard.vue'

const 咖啡单 = [
  { id: 1, 名: '美式', 描述: '清爽纯粹', 价格: 25 },
  { id: 2, 名: '拿铁', 描述: '香醇顺滑', 价格: 28 },
  { id: 3, 名: '摩卡', 描述: '甜而不腻', 价格: 30 }
]
</script>

<!-- ============================================== -->
<!-- 示例 4（原语言：vue） -->
<!-- ============================================== -->
<template>
  <!-- 组件的 HTML，必须有且只有一个根元素 -->
</template>

<script setup>
// 组件的 JavaScript
</script>

<style scoped>
/* 组件的 CSS，scoped 限定作用域 */
</style>

<!-- ============================================== -->
<!-- 示例 5（原语言：vue） -->
<!-- ============================================== -->
<!-- Counter.vue -->
<template>
  <button @click="数++">点了 {{ 数 }} 次</button>
</template>

<script setup>
import { ref } from 'vue'
const 数 = ref(0)
</script>

<!-- ============================================== -->
<!-- 示例 6（原语言：vue） -->
<!-- ============================================== -->
<!-- App.vue 用两次 -->
<Counter />
<Counter />

<!-- ============================================== -->
<!-- 示例 7（原语言：text） -->
<!-- ============================================== -->
src/
├── App.vue              # 组装页面
└── components/
    ├── SiteHeader.vue   # 顶部导航
    ├── CoffeeCard.vue   # 咖啡卡片
    └── SiteFooter.vue   # 页脚

<!-- ============================================== -->
<!-- 示例 8（原语言：vue） -->
<!-- ============================================== -->
<template>
  <header>
    <h1>☕ {{ 店名 }}</h1>
    <nav><a href="#menu">菜单</a> | <a href="#about">关于</a></nav>
  </header>
</template>

<script setup>
defineProps({ 店名: String })
</script>

<style scoped>
header { background: #2c3e50; color: white; padding: 20px 40px; display: flex; justify-content: space-between; }
nav a { color: white; margin-left: 16px; }
</style>

<!-- ============================================== -->
<!-- 示例 9（原语言：vue） -->
<!-- ============================================== -->
<template>
  <SiteHeader 店名="小明咖啡馆" />
  <main>
    <h2>今日推荐</h2>
    <CoffeeCard v-for="c in 咖啡单" :key="c.id" :名字="c.名" :描述="c.描述" :价格="c.价格" />
  </main>
  <SiteFooter />
</template>

<script setup>
import SiteHeader from './components/SiteHeader.vue'
import CoffeeCard from './components/CoffeeCard.vue'
import SiteFooter from './components/SiteFooter.vue'

const 咖啡单 = [
  { id: 1, 名: '美式', 描述: '清爽纯粹', 价格: 25 },
  { id: 2, 名: '拿铁', 描述: '香醇顺滑', 价格: 28 }
]
</script>
