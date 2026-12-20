<!-- 07 路由 Vue Router：做多页面应用 —— 配套源代码

用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
· 每个完整示例都可以单独复制出来运行；
· 标了「错误示范」或「片段」的示例已注释掉，别整段运行；
· 终端命令不是 HTML/Vue 代码，也已注释掉。 -->

<!-- ===== 示例 1（HTML/template 片段，非本语言代码，已注释） ===== -->
<!-- （HTML/template 片段，非本语言代码，已注释）
<Home v-if="页面 === 'home'">
<Menu v-else-if="页面 === 'menu'">
-->

<!-- ===== 示例 2（纯文本/输出示例，非本语言代码，已注释） ===== -->
<!-- （纯文本/输出示例，非本语言代码，已注释）
npm install vue-router@4
-->

<!-- ===== 示例 3（JavaScript 片段（非完整文件），非本语言代码，已注释） ===== -->
<!-- （JavaScript 片段（非完整文件），非本语言代码，已注释）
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
-->

<!-- ===== 示例 4（JavaScript 片段（非完整文件），非本语言代码，已注释） ===== -->
<!-- （JavaScript 片段（非完整文件），非本语言代码，已注释）
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')
-->

<!-- ===== 示例 5 ===== -->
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

<!-- ===== 示例 6（JavaScript 片段（非完整文件），非本语言代码，已注释） ===== -->
<!-- （JavaScript 片段（非完整文件），非本语言代码，已注释）
{ path: '/coffee/:id', component: CoffeeDetail }
-->

<!-- ===== 示例 7 ===== -->
<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
console.log(route.params.id)   // 网址里的 id
</script>

<!-- ===== 示例 8（JavaScript 片段（非完整文件），非本语言代码，已注释） ===== -->
<!-- （JavaScript 片段（非完整文件），非本语言代码，已注释）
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
-->

<!-- ===== 示例 9（JavaScript 片段（非完整文件），非本语言代码，已注释） ===== -->
<!-- （JavaScript 片段（非完整文件），非本语言代码，已注释）
{
  path: '/user',
  component: User,
  children: [
    { path: 'profile', component: Profile },
    { path: 'orders', component: Orders }
  ]
}
-->

<!-- ===== 示例 10（JavaScript 片段（非完整文件），非本语言代码，已注释） ===== -->
<!-- （JavaScript 片段（非完整文件），非本语言代码，已注释）
router.beforeEach((to, from) => {
  const 已登录 = localStorage.getItem('token')
  if (to.path === '/orders' && !已登录) {
    return '/login'   // 没登录，重定向到登录页
  }
})
-->

<!-- ===== 示例 11（纯文本/输出示例，非本语言代码，已注释） ===== -->
<!-- （纯文本/输出示例，非本语言代码，已注释）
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
-->
