<!-- 03 条件与列表渲染 —— 配套源代码

用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
· 每个完整示例都可以单独复制出来运行；
· 标了「错误示范」或「片段」的示例已注释掉，别整段运行；
· 终端命令不是 HTML/Vue 代码，也已注释掉。 -->

<!-- ===== 示例 1 ===== -->
<template>
  <div>
    <p v-if="是否会员">会员专享 9 折</p>
    <p v-else>普通价格</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const 是否会员 = ref(true)
</script>

<!-- ===== 示例 2（HTML/template 片段，非本语言代码，已注释） ===== -->
<!-- （HTML/template 片段，非本语言代码，已注释）
<p v-if="分数 >= 90">优秀</p>
<p v-else-if="分数 >= 60">及格</p>
<p v-else>不及格</p>
-->

<!-- ===== 示例 3（HTML/template 片段，非本语言代码，已注释） ===== -->
<!-- （HTML/template 片段，非本语言代码，已注释）
<p v-show="是否显示">这段文字</p>
-->

<!-- ===== 示例 4 ===== -->
<template>
  <ul>
    <li v-for="咖啡 in 咖啡单" :key="咖啡">{{ 咖啡 }}</li>
  </ul>
</template>

<script setup>
import { ref } from 'vue'
const 咖啡单 = ref(['美式', '拿铁', '摩卡'])
</script>

<!-- ===== 示例 5（HTML/template 片段，非本语言代码，已注释） ===== -->
<!-- （HTML/template 片段，非本语言代码，已注释）
<li v-for="(咖啡, 下标) in 咖啡单" :key="咖啡">
  {{ 下标 + 1 }}. {{ 咖啡 }}
</li>
-->

<!-- ===== 示例 6（HTML/template 片段，非本语言代码，已注释） ===== -->
<!-- （HTML/template 片段，非本语言代码，已注释）
<li v-for="(值, 键, 下标) in 订单" :key="键">
  {{ 键 }}: {{ 值 }}
</li>
-->

<!-- ===== 示例 7（HTML/template 片段，非本语言代码，已注释） ===== -->
<!-- （HTML/template 片段，非本语言代码，已注释）
<span v-for="n in 5" :key="n">{{ n }}</span>
-->

<!-- 示例 8（HTML/template 片段，非本语言代码，已注释）：内容里含 --> 无法用注释包裹，见同名 .md 章节 -->

<!-- 示例 9（HTML/template 片段，非本语言代码，已注释）：内容里含 --> 无法用注释包裹，见同名 .md 章节 -->

<!-- ===== 示例 10（JavaScript 片段（非完整文件），非本语言代码，已注释） ===== -->
<!-- （JavaScript 片段（非完整文件），非本语言代码，已注释）
const 有货商品 = computed(() => 列表.value.filter(商 => 商.有货))
-->

<!-- ===== 示例 11（HTML/template 片段，非本语言代码，已注释） ===== -->
<!-- （HTML/template 片段，非本语言代码，已注释）
<li v-for="商品 in 有货商品" :key="商品.id">
-->

<!-- ===== 示例 12（HTML/template 片段，非本语言代码，已注释） ===== -->
<!-- （HTML/template 片段，非本语言代码，已注释）
<template v-for="商品 in 列表" :key="商品.id">
  <li v-if="商品.有货">{{ 商品.名 }}</li>
</template>
-->

<!-- ===== 示例 13（JavaScript 片段（非完整文件），非本语言代码，已注释） ===== -->
<!-- （JavaScript 片段（非完整文件），非本语言代码，已注释）
const 列表 = ref([])
列表.value.push('美式')       // ✅
列表.value[0] = '拿铁'        // ✅
列表.value = [...列表.value, '摩卡']  // ✅ 替换新数组也行
-->

<!-- ===== 示例 14 ===== -->
<template>
  <div>
    <button @click="筛选 = '全部'">全部</button>
    <button @click="筛选 = '已付款'">已付款</button>
    <button @click="筛选 = '未付款'">未付款</button>

    <p v-if="可见订单.length === 0">没有符合条件的订单</p>
    <table v-else>
      <tr v-for="单 in 可见订单" :key="单.id">
        <td>{{ 单.顾客 }}</td>
        <td>{{ 单.金额 }}元</td>
        <td>
          <span v-if="单.已付款">✅ 已付款</span>
          <span v-else>⏳ 未付款</span>
        </td>
        <td><button @click="标记付款(单)">标记付款</button></td>
      </tr>
    </table>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const 筛选 = ref('全部')
const 订单 = ref([
  { id: 1, 顾客: '小明', 金额: 50, 已付款: true },
  { id: 2, 顾客: '小红', 金额: 28, 已付款: false },
  { id: 3, 顾客: '小刚', 金额: 75, 已付款: false }
])

const 可见订单 = computed(() => {
  if (筛选.value === '全部') return 订单.value
  if (筛选.value === '已付款') return 订单.value.filter(单 => 单.已付款)
  return 订单.value.filter(单 => !单.已付款)
})

function 标记付款(单) {
  单.已付款 = true   // 直接改对象属性，响应式生效
}
</script>
