# 07 路由 Vue Router：做多页面应用

前面的组件都在一个页面里。真实网站有多个页面（首页、菜单、关于、下单），点导航切换内容，网址也跟着变——这靠**路由**实现。Vue 官方路由库叫 Vue Router。

## 为什么需要路由

不用路由也行——用 v-if 切换组件：

```html
<Home v-if="页面 === 'home'">
<Menu v-else-if="页面 === 'menu'">
```

但这样有几个问题：网址不变（没法收藏、分享某个页面）、浏览器前进后退失效、刷新回到首页。路由就是专门解决"页面切换 + 网址对应"的。

Vue Router 让每个组件对应一个网址路径：`/home` 显示首页、`/menu` 显示菜单。点导航网址变了，页面跟着切，前进后退、刷新都正常。

## 安装和配置

如果用 Vite 建项目时选了 Router，已经装好了。没有的话手动装：

```
npm install vue-router@4
```

**第 00 章建项目时建议全选 No，所以这里讲手动配置。**

建 `src/router/index.js`：

```js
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
```

拆解：

- `routes` 是路由表：每个 `{ path, component }` 把一个网址路径对应到一个组件。
- `/` 是首页路径。
- 第三个用了**懒加载**（`() => import(...)`）：只有访问 `/about` 时才加载那个组件，首页不用加载它，首屏更快。
- `createWebHistory()` 用 HTML5 history 模式，网址干净（`/menu` 而不是 `/#/menu`）。

在 `src/main.js` 里装到应用上：

```js
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')
```

## router-view 和 router-link

配置好路由后，在 `App.vue` 里放两个东西：

```vue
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
```

- `<router-link to="/menu">`：生成链接，点击后切换到对应路由。它渲染成 `<a>` 标签，但不会整页刷新（是客户端切换，快）。
- `<router-view />`：路由出口，当前匹配的组件会渲染在这里。点不同链接，这个位置显示不同组件。

这两个是路由的核心——link 负责导航，view 负责显示。

## 带参数的路由

比如商品详情，每个商品一个网址 `/coffee/1`、`/coffee/2`：

```js
{ path: '/coffee/:id', component: CoffeeDetail }
```

`:id` 是动态参数。在组件里拿到它：

```vue
<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
console.log(route.params.id)   // 网址里的 id
</script>
```

`useRoute()` 拿到当前路由信息，`route.params.id` 就是参数值。`/coffee/1` 时是 '1'。

## 编程式导航：用代码跳转

除了 router-link，也能在代码里跳转：

```js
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
```

`useRouter()`（注意是 router，不是 route）拿到路由器实例，`push` 跳转、`back` 后退。按钮点击后跳转就用这个。

## 嵌套路由

页面里有子页面（比如 /user 下有 /user/profile、/user/orders）：

```js
{
  path: '/user',
  component: User,
  children: [
    { path: 'profile', component: Profile },
    { path: 'orders', component: Orders }
  ]
}
```

子路由的 path 不写斜杠开头（写 'profile' 不是 '/profile'），完整路径自动拼成 `/user/profile`。父组件里也要放一个 `<router-view />` 显示子页面。初学先用简单路由，嵌套了解即可。

## 路由守卫：控制访问

有些页面要登录才能看（比如订单页）。路由守卫能在跳转前拦一下：

```js
router.beforeEach((to, from) => {
  const 已登录 = localStorage.getItem('token')
  if (to.path === '/orders' && !已登录) {
    return '/login'   // 没登录，重定向到登录页
  }
})
```

`beforeEach` 在每次跳转前执行，返回路径就重定向。这是实现"登录拦截"的标准做法。了解即可，做登录功能时用得上。

## 一个完整的项目结构

```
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
```

`views` 文件夹专门放路由对应的"页面级组件"，跟 `components`（普通小组件）分开——这是约定俗成的组织方式。

## 常见坑

- 忘了在 main.js 里 `.use(router)`，路由不生效。
- App.vue 里忘了 `<router-view />`，点链接网址变了但页面没内容。
- 用 `<a href="/menu">` 而不是 `<router-link>`，导致整页刷新（慢，且丢失应用状态）。
- 嵌套路由子 path 写了开头斜杠 `/profile`，导致路径拼接错误。
- `createWebHistory` 模式下，部署到服务器要配置"所有路径回退到 index.html"，否则刷新子页面 404。开发时没问题，上线时要注意（或改用 `createWebHashHistory`，网址带 # 但不需服务器配置）。

## 小结

- 路由让组件对应网址，支持前进后退、刷新、收藏。
- 配置：定义 routes 表 → createRouter → main.js 里 use。
- `<router-link>` 导航，`<router-view>` 显示当前组件。
- `:id` 动态参数，用 `useRoute().params` 取。
- `useRouter().push()` 代码跳转。
- 页面级组件放 views，小组件放 components。

## 练习题

1. 建三个页面组件（首页、菜单、关于），配置路由，用 router-link 切换。
2. 做带参数的路由 `/coffee/:id`，页面显示"当前咖啡编号：X"。
3. 用一个按钮，点击后 `router.push('/menu')` 跳转。
4. 做登录拦截：访问 /orders 时没登录就跳到 /login（用 localStorage 模拟登录状态）。
5. 思考题：router-link 和普通 `<a>` 标签有什么区别？为什么要用 router-link？（提示：想想整页刷新和应用内切换的区别。）
