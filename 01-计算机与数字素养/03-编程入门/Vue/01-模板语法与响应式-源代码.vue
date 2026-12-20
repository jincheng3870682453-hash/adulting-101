<!-- 01-模板语法与响应式 —— 配套源代码 -->
<!-- 从同名 MD 章节提取，按出现顺序排列，每个示例可单独复制运行。 -->
<!-- 注意：标了 ❌ 或「错误示范」的片段故意展示坑，别直接运行。 -->
<!--  -->
<!-- ============================================== -->
<!-- 示例 1（原语言：vue） -->
<!-- ============================================== -->
<template>
  <div>
    <h1>{{ 店名 }}</h1>
    <p>今天卖了 {{ 杯数 }} 杯咖啡</p>
    <button @click="杯数++">卖出一杯</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const 店名 = '小明咖啡馆'
const 杯数 = ref(0)
</script>

<!-- ============================================== -->
<!-- 示例 2（原语言：vue） -->
<!-- ============================================== -->
<script setup>
import { ref } from 'vue'

const 杯数 = ref(0)

console.log(杯数.value)   // 0，JS 里要 .value
杯数.value++             // JS 里改要 .value
</script>

<template>
  <!-- 模板里不用 .value，Vue 自动解包 -->
  <p>{{ 杯数 }}</p>
  <button @click="杯数++">+1</button>
</template>

<!-- ============================================== -->
<!-- 示例 3（原语言：vue） -->
<!-- ============================================== -->
<template>
  <div>
    <p>{{ 订单.顾客 }} 点了 {{ 订单.杯数 }} 杯</p>
    <button @click="订单.杯数++">加一杯</button>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const 订单 = reactive({
  顾客: '小明',
  杯数: 2
})
</script>

<!-- ============================================== -->
<!-- 示例 4（原语言：vue） -->
<!-- ============================================== -->
<template>
  <div>
    <p>余额：{{ 余额 }}</p>
    <button @click="买咖啡(25)">买美式</button>
    <button @click="买咖啡(28)">买拿铁</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const 余额 = ref(100)

function 买咖啡(价格) {
  if (余额.value >= 价格) {
    余额.value -= 价格
  } else {
    alert('余额不足')
  }
}
</script>

<!-- ============================================== -->
<!-- 示例 5（原语言：html） -->
<!-- ============================================== -->
<button @click="处理($event)">点我</button>

<!-- ============================================== -->
<!-- 示例 6（原语言：html） -->
<!-- ============================================== -->
<!-- 阻止默认行为（比如链接跳转、表单提交） -->
<form @submit.prevent="提交">

<!-- 阻止事件冒泡 -->
<button @click.stop="处理">

<!-- 只触发一次 -->
<button @click.once="处理">

<!-- 键盘回车触发 -->
<input @keyup.enter="搜索">

<!-- ============================================== -->
<!-- 示例 7（原语言：html） -->
<!-- ============================================== -->
<input :value="名字" @input="名字 = $event.target.value">

<!-- ============================================== -->
<!-- 示例 8（原语言：vue） -->
<!-- ============================================== -->
<template>
  <div>
    <input v-model="名字" placeholder="输入名字">
    <p>你好，{{ 名字 }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const 名字 = ref('')
</script>

<!-- ============================================== -->
<!-- 示例 9（原语言：html） -->
<!-- ============================================== -->
<textarea v-model="备注"></textarea>
<select v-model="选中饮品">
  <option>美式</option>
  <option>拿铁</option>
</select>
<input type="checkbox" v-model="同意">

<!-- ============================================== -->
<!-- 示例 10（原语言：vue） -->
<!-- ============================================== -->
<template>
  <div>
    <h2>点单系统</h2>
    <input v-model="顾客名" placeholder="顾客名字">
    <select v-model="选中饮品">
      <option value="美式">美式</option>
      <option value="拿铁">拿铁</option>
    </select>
    <button @click="下单">下单</button>

    <p v-if="订单列表.length === 0">还没有订单</p>
    <ul v-else>
      <li v-for="(单, i) in 订单列表" :key="i">
        {{ 单.顾客 }} - {{ 单.饮品 }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const 顾客名 = ref('')
const 选中饮品 = ref('美式')
const 订单列表 = ref([])

function 下单() {
  订单列表.value.push({
    顾客: 顾客名.value || '匿名',
    饮品: 选中饮品.value
  })
  顾客名.value = ''
}
</script>
