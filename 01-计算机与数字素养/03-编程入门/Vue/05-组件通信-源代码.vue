<!-- 05-组件通信 —— 配套源代码 -->
<!-- 从同名 MD 章节提取，按出现顺序排列，每个示例可单独复制运行。 -->
<!-- 注意：标了 ❌ 或「错误示范」的片段故意展示坑，别直接运行。 -->
<!--  -->
<!-- ============================================== -->
<!-- 示例 1（原语言：vue） -->
<!-- ============================================== -->
<!-- 父组件 App.vue -->
<CoffeeCard 名字="美式" :价格="25" />

<!-- ============================================== -->
<!-- 示例 2（原语言：vue） -->
<!-- ============================================== -->
<!-- 子组件 CoffeeCard.vue -->
<script setup>
const props = defineProps({
  名字: String,
  价格: Number
})
</script>

<template>
  <p>{{ 名字 }} {{ 价格 }}元</p>
</template>

<!-- ============================================== -->
<!-- 示例 3（原语言：js） -->
<!-- ============================================== -->
defineProps({
  名字: { type: String, required: true },
  价格: { type: Number, default: 0 }
})

<!-- ============================================== -->
<!-- 示例 4（原语言：vue） -->
<!-- ============================================== -->
<!-- 子组件 Counter.vue -->
<template>
  <button @click="加">+1（当前 {{ 数 }}）</button>
</template>

<script setup>
import { ref } from 'vue'

const 数 = ref(0)
const emit = defineEmits(['加了'])

function 加() {
  数.value++
  emit('加了', 数.value)   // 发出事件，带上数据
}
</script>

<!-- ============================================== -->
<!-- 示例 5（原语言：vue） -->
<!-- ============================================== -->
<!-- 父组件 App.vue -->
<template>
  <Counter @加了="处理" />
  <p>子组件报告：{{ 收到的数 }}</p>
</template>

<script setup>
import { ref } from 'vue'
import Counter from './components/Counter.vue'

const 收到的数 = ref(0)
function 处理(n) {
  收到的数.value = n
}
</script>

<!-- ============================================== -->
<!-- 示例 6（原语言：vue） -->
<!-- ============================================== -->
<!-- 子组件 MyInput.vue -->
<template>
  <input :value="modelValue" @input="$emit('update:modelValue', $event.target.value)">
</template>

<script setup>
defineProps(['modelValue'])
defineEmits(['update:modelValue'])
</script>

<!-- ============================================== -->
<!-- 示例 7（原语言：vue） -->
<!-- ============================================== -->
<!-- 父组件 -->
<MyInput v-model="名字" />

<!-- ============================================== -->
<!-- 示例 8（原语言：vue） -->
<!-- ============================================== -->
<!-- 祖先组件 -->
<script setup>
import { provide, ref } from 'vue'
const 主题 = ref('dark')
provide('主题', 主题)
</script>

<!-- ============================================== -->
<!-- 示例 9（原语言：vue） -->
<!-- ============================================== -->
<!-- 任意后代组件 -->
<script setup>
import { inject } from 'vue'
const 主题 = inject('主题')
</script>

<template>
  <p>当前主题：{{ 主题 }}</p>
</template>

<!-- ============================================== -->
<!-- 示例 10（原语言：vue） -->
<!-- ============================================== -->
<!-- 子组件 CartItem.vue -->
<template>
  <div>
    <span>{{ 商品.名 }} × {{ 商品.数量 }}</span>
    <button @click="减">-</button>
    <button @click="加">+</button>
    <button @click="$emit('删除', 商品.id)">删除</button>
  </div>
</template>

<script setup>
defineProps({ 商品: Object })
const emit = defineEmits(['加', '减', '删除'])

function 加() { emit('加', 商品.id) }
function 减() { emit('减', 商品.id) }
</script>

<!-- ============================================== -->
<!-- 示例 11（原语言：vue） -->
<!-- ============================================== -->
<script setup>
const props = defineProps({ 商品: Object })
const emit = defineEmits(['加', '减', '删除'])

function 加() { emit('加', props.商品.id) }
function 减() { emit('减', props.商品.id) }
</script>

<template>
  <div>
    <span>{{ 商品.名 }} × {{ 商品.数量 }}</span>
    <button @click="加">+</button>
    <button @click="减">-</button>
    <button @click="emit('删除', 商品.id)">删除</button>
  </div>
</template>

<!-- ============================================== -->
<!-- 示例 12（原语言：vue） -->
<!-- ============================================== -->
<template>
  <div>
    <CartItem
      v-for="商品 in 购物车"
      :key="商品.id"
      :商品="商品"
      @加="增加(商品.id)"
      @减="减少(商品.id)"
      @删除="删除(商品.id)"
    />
    <p>共 {{ 总件数 }} 件</p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import CartItem from './components/CartItem.vue'

const 购物车 = ref([
  { id: 1, 名: '美式', 数量: 1 },
  { id: 2, 名: '拿铁', 数量: 2 }
])

const 总件数 = computed(() => 购物车.value.reduce((总, 商) => 总 + 商.数量, 0))

function 增加(id) {
  const 商品 = 购物车.value.find(商 => 商.id === id)
  if (商品) 商品.数量++
}
function 减少(id) {
  const 商品 = 购物车.value.find(商 => 商.id === id)
  if (商品 && 商品.数量 > 1) 商品.数量--
}
function 删除(id) {
  购物车.value = 购物车.value.filter(商 => 商.id !== id)
}
</script>
