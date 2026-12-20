<!-- 07-路由VueRouter —— 配套源代码 -->
<!-- 从同名 MD 章节提取，按出现顺序排列，每个示例可单独复制运行。 -->
<!-- 注意：标了 ❌ 或「错误示范」的片段故意展示坑，别直接运行。 -->
<!--  -->
<!-- ============================================== -->
<!-- 示例 1（原语言：html） -->
<!-- ============================================== -->
<Home v-if="页面 === 'home'">
<Menu v-else-if="页面 === 'menu'">

<!-- ============================================== -->
<!-- 示例 2（原语言：text） -->
<!-- ============================================== -->
npm install vue-router@4

<!-- ============================================== -->
<!-- 示例 3（原语言：js） -->
<!-- ============================================== -->
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Menu from '../views/Menu.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/menu', component: Menu },
  { path: '/about', component: () => import('../views/About.vue') }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

<!-- ============================================== -->
<!-- 示例 4（原语言：js） -->
<!-- ============================================== -->
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')

<!-- ============================================== -->
<!-- 示例 5（原语言：vue） -->
<!-- ============================================== -->
<template>
  <div>
    <nav>
      <router-link to="/">首页</router-link>
      <router-link to="/menu">菜单</router-link>
      <router-link to="/about">关于</router-link>
    </nav>

    <router-view />
  </div>
</template>

<!-- ============================================== -->
<!-- 示例 6（原语言：js） -->
<!-- ============================================== -->
{ path: '/coffee/:id', component: CoffeeDetail }

<!-- ============================================== -->
<!-- 示例 7（原语言：vue） -->
<!-- ============================================== -->
<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
console.log(route.params.id)   // 网址里的 id
</script>

<!-- ============================================== -->
<!-- 示例 8（原语言：js） -->
<!-- ============================================== -->
import { useRouter } from 'vue-router'
const router = useRouter()

function 去菜单() {
  router.push('/menu')       // 跳到 /menu
}

function 去详情(id) {
  router.push(`/coffee/${id}`)
}

function 返回() {
  router.back()              // 后退一步
}

<!-- ============================================== -->
<!-- 示例 9（原语言：js） -->
<!-- ============================================== -->
{
  path: '/user',
  component: User,
  children: [
    { path: 'profile', component: Profile },
    { path: 'orders', component: Orders }
  ]
}

<!-- ============================================== -->
<!-- 示例 10（原语言：js） -->
<!-- ============================================== -->
router.beforeEach((to, from) => {
  const 已登录 = localStorage.getItem('token')
  if (to.path === '/orders' && !已登录) {
    return '/login'   // 没登录，重定向到登录页
  }
})

<!-- ============================================== -->
<!-- 示例 11（原语言：text） -->
<!-- ============================================== -->
src/
├── main.js
├── App.vue              # nav + router-view
├── router/
│   └── index.js         # 路由表
└── views/
    ├── Home.vue
    ├── Menu.vue
    ├── About.vue
    └── CoffeeDetail.vue
