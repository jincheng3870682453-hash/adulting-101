<!-- 02 计算属性与侦听器 —— 配套源代码

用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
· 每个完整示例都可以单独复制出来运行；
· 标了「错误示范」或「片段」的示例已注释掉，别整段运行；
· 终端命令不是 HTML/Vue 代码，也已注释掉。 -->

<!-- ===== 示例 1（HTML/template 片段，非本语言代码，已注释） ===== -->
<!-- （HTML/template 片段，非本语言代码，已注释）
<p>总价：{{ 单价 * 数量 }}</p>
-->

<!-- ===== 示例 2 ===== -->
<template>
  <div>
    <p>单价：{{ 单价 }}，数量：{{ 数量 }}</p>
    <p>总价：{{ 总价 }}</p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const 单价 = ref(25)
const 数量 = ref(3)

const 总价 = computed(() => 单价.value * 数量.value)
</script>

<!-- ===== 示例 3（JavaScript 片段（非完整文件），非本语言代码，已注释） ===== -->
<!-- （JavaScript 片段（非完整文件），非本语言代码，已注释）
function 总价() { return 单价.value * 数量.value }
-->

<!-- ===== 示例 4（JavaScript 片段（非完整文件），非本语言代码，已注释） ===== -->
<!-- （JavaScript 片段（非完整文件），非本语言代码，已注释）
const 总价 = computed(() => 单价.value * 数量.value)
-->

<!-- ===== 示例 5（JavaScript 片段（非完整文件），非本语言代码，已注释） ===== -->
<!-- （JavaScript 片段（非完整文件），非本语言代码，已注释）
const 全名 = computed({
  get() { return 姓.value + 名.value },
  set(值) {
    const [s, m] = 值.split(' ')
    姓.value = s
    名.value = m
  }
})
-->

<!-- ===== 示例 6 ===== -->
<template>
  <div>
    <input v-model="关键词" placeholder="搜索">
    <p>当前搜索：{{ 关键词 }}</p>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const 关键词 = ref('')

watch(关键词, (新值, 旧值) => {
  console.log('从', 旧值, '变成', 新值)
  // 这里可以发搜索请求
})
</script>

<!-- ===== 示例 7（JavaScript 片段（非完整文件），非本语言代码，已注释） ===== -->
<!-- （JavaScript 片段（非完整文件），非本语言代码，已注释）
const 订单 = reactive({ 顾客: '小明', 信息: { 杯数: 2 } })

watch(订单, (新值) => {
  console.log('订单变了', 新值)
}, { deep: true })   // 深度监听，嵌套属性变化也能捕获
-->

<!-- ===== 示例 8（JavaScript 片段（非完整文件），非本语言代码，已注释） ===== -->
<!-- （JavaScript 片段（非完整文件），非本语言代码，已注释）
watch(() => 订单.顾客, (新值) => {
  console.log('顾客变成', 新值)
})
-->

<!-- ===== 示例 9（JavaScript 片段（非完整文件），非本语言代码，已注释） ===== -->
<!-- （JavaScript 片段（非完整文件），非本语言代码，已注释）
import { watchEffect } from 'vue'

watchEffect(() => {
  console.log('数量是', 数量.value)
  // 用到 数量，数量变了就自动重新执行
})
-->

<!-- ===== 示例 10 ===== -->
<template>
  <div>
    <h2>购物车</h2>
    <div v-for="商品 in 商品列表" :key="商品.名">
      <input type="number" v-model.number="商品.数量" min="0">
      {{ 商品.名 }} × {{ 商品.数量 }} = {{ 商品.单价 * 商品.数量 }}元
    </div>

    <p>小计：{{ 小计 }}元</p>
    <p>运费：{{ 运费 }}元</p>
    <p><strong>合计：{{ 合计 }}元</strong></p>
    <p v-if="合计 >= 100">🎉 已免运费</p>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const 商品列表 = ref([
  { 名: '美式', 单价: 25, 数量: 1 },
  { 名: '拿铁', 单价: 28, 数量: 1 }
])

// 计算属性：自动跟着数量变
const 小计 = computed(() =>
  商品列表.value.reduce((总, 商) => 总 + 商.单价 * 商.数量, 0)
)
const 运费 = computed(() => 小计.value >= 100 ? 0 : 10)
const 合计 = computed(() => 小计.value + 运费.value)

// 侦听器：合计变化时记录日志（实际项目里可能存到本地或发请求）
watch(合计, (新值) => {
  console.log('订单合计更新为', 新值)
})
</script>
