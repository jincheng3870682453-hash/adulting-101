# 00 Vue 是什么与搭建环境

前面你学过 HTML、CSS、JavaScript。用它们能做网页，但有个痛点：数据一多，手动操作 DOM 特别烦——改个数字，得自己找到那个元素、改它的文字、再更新相关的三四个地方。

Vue 就是来解决这个的：**你只管改数据，页面自动跟着变。** 这叫「数据驱动视图」，是 Vue 最核心的价值。

## Vue 解决了什么问题

举个例子。不用框架时，你要显示一个计数器：

```html
<p id="count">0</p>
<button onclick="加()">+1</button>
<script>
    let 数 = 0;
    function 加() {
        数++;
        document.getElementById('count').textContent = 数;  // 手动找元素、手动更新
    }
</script>
```

逻辑不复杂，但每处要显示这个数的地方，你都得手动更新。数据一多、页面一复杂，这种「找元素 → 改内容」的代码会泛滥。

用 Vue：

```html
<div id="app">
    <p>{{ 数 }}</p>
    <button @click="数++">+1</button>
</div>
```

你只管写 `数++`，页面上的 `{{ 数 }}` 自动更新。**不用碰 DOM。** 这就是 Vue 帮你干的事——把数据和页面绑定起来，数据变，页面自动变。

## Vue 的版本

Vue 有 2 和 3 两个大版本。现在新项目都用 **Vue 3**（2020 年发布），这一系列讲 Vue 3。它比 Vue 2 更快、写法更灵活（组合式 API）。

网上老教程里常见的 `data() { return {...} }` 是 Vue 2 写法（选项式 API），Vue 3 也兼容，但新代码推荐组合式 API（`<script setup>`）。这一系列用新写法，但两种你都要认得，维护老项目时会遇到。

## 需要准备什么

- **Node.js**：Vue 的工具链跑在 Node 上。去 `nodejs.org` 下载 LTS 版安装。验证：`node -v` 和 `npm -v` 能显示版本号就行。
- **VS Code** + **Volar 插件**：Vue 3 的官方插件（装的时候别装成 Vue 2 的 Vetur，会冲突）。它提供代码高亮、提示、错误检查。
- **浏览器**：装个 Vue Devtools 插件（可选），调试时能看到组件的数据状态，很好用。

如果你 JS 基础还不牢（变量、函数、数组、对象），建议先补一下——Vue 里到处是这些。这一系列会讲细，但不会从 JS 的 `let` 是什么讲起。

## 用 Vite 创建项目

Vue 官方推荐用 Vite（读 "vite"，法语"快"的意思）搭项目，启动快、配置少。在终端里：

```
npm create vue@latest
```

它会问你一堆问题（要不要 TypeScript、要不要路由、要不要测试……）。初学全选 `No`，项目名称填 `vue-learn`。只有「Add Vue Router」后面章节要用，现在也可以先 No，需要时再加。

然后：

```
cd vue-learn
npm install
npm run dev
```

`npm install` 下载依赖（第一次要等一会儿）。`npm run dev` 启动开发服务器，终端会显示一个地址（通常是 `http://localhost:5173`），浏览器打开它，就看到 Vue 的默认页面了。

这个开发服务器有个神器特性：**热更新**——你改代码保存，页面自动刷新显示新效果，不用手动刷新。开发体验拉满。

## 认识项目结构

打开项目文件夹，重要的几个地方：

```
vue-learn/
├── index.html          # 页面的 HTML 外壳
├── src/
│   ├── main.js         # 应用入口
│   ├── App.vue         # 根组件（主页面）
│   └── components/     # 放子组件
└── package.json        # 项目配置和依赖
```

**`.vue` 文件是 Vue 特有的**，一个文件包含三部分：

```vue
<template>
  <!-- HTML 模板：写页面结构 -->
</template>

<script setup>
// JavaScript 逻辑
</script>

<style scoped>
/* CSS 样式，scoped 表示只作用于本组件 */
</style>
```

一个组件的 HTML、JS、CSS 写在一起，管理起来很方便。后面章节你会大量写这种文件。

## 第一个改动

打开 `src/App.vue`，把 template 里的内容删掉，换成：

```vue
<template>
  <h1>你好，Vue！</h1>
  <p>这是我的第一个 Vue 页面。</p>
</template>
```

保存，浏览器里立刻显示新内容（热更新生效）。你的 Vue 之旅开始了。

## 常见坑

- 装了 Vetur 又装 Volar，两个插件冲突。Vue 3 只用 Volar。
- `npm install` 慢或失败——国内可以配淘宝镜像：`npm config set registry https://registry.npmmirror.com`。
- 终端里 `npm create` 卡住不动——可能是网络，配镜像后重试。
- 改了代码页面没变——看看终端的开发服务器是不是还在跑，或者浏览器有没有缓存。
- 端口被占用：Vite 会自动换端口，看终端显示的实际地址。

## 小结

- Vue 核心：数据驱动视图，改数据页面自动变，不用手动操作 DOM。
- 用 Vue 3，组合式 API（`<script setup>`）是新项目主流。
- 环境：Node.js + VS Code + Volar 插件。
- Vite 建项目：`npm create vue@latest` → `npm install` → `npm run dev`。
- `.vue` 文件三段：template（HTML）、script（JS）、style（CSS）。

## 练习题

1. 装好 Node.js，用 `node -v` 和 `npm -v` 验证。
2. 配好国内 npm 镜像，避免下载慢。
3. 用 Vite 创建 `vue-learn` 项目，启动开发服务器，浏览器打开看到默认页面。
4. 改 `App.vue` 的 template，显示你自己的内容，确认热更新生效。
5. 思考题：Vue 的"数据驱动"和直接用 JS 操作 DOM 相比，在项目变大时有什么优势？（提示：想想要手动更新多少个地方。）
