<!-- 00 Vue 是什么与搭建环境 —— 配套源代码

用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
· 每个完整示例都可以单独复制出来运行；
· 标了「错误示范」或「片段」的示例已注释掉，别整段运行；
· 终端命令不是 HTML/Vue 代码，也已注释掉。 -->

<!-- ===== 示例 1（HTML/template 片段，非本语言代码，已注释） ===== -->
<!-- （HTML/template 片段，非本语言代码，已注释）
<p id="count">0</p>
<button onclick="加()">+1</button>
<script>
    let 数 = 0;
    function 加() {
        数++;
        document.getElementById('count').textContent = 数;  // 手动找元素、手动更新
    }
</script>
-->

<!-- ===== 示例 2（HTML/template 片段，非本语言代码，已注释） ===== -->
<!-- （HTML/template 片段，非本语言代码，已注释）
<div id="app">
    <p>{{ 数 }}</p>
    <button @click="数++">+1</button>
</div>
-->

<!-- ===== 示例 3（纯文本/输出示例，非本语言代码，已注释） ===== -->
<!-- （纯文本/输出示例，非本语言代码，已注释）
npm create vue@latest
-->

<!-- ===== 示例 4（纯文本/输出示例，非本语言代码，已注释） ===== -->
<!-- （纯文本/输出示例，非本语言代码，已注释）
cd vue-learn
npm install
npm run dev
-->

<!-- ===== 示例 5（纯文本/输出示例，非本语言代码，已注释） ===== -->
<!-- （纯文本/输出示例，非本语言代码，已注释）
vue-learn/
├── index.html          # 页面的 HTML 外壳
├── src/
│   ├── main.js         # 应用入口
│   ├── App.vue         # 根组件（主页面）
│   └── components/     # 放子组件
└── package.json        # 项目配置和依赖
-->

<!-- ===== 示例 6 ===== -->
<template>
  <!-- HTML 模板：写页面结构 -->
</template>

<script setup>
// JavaScript 逻辑
</script>

<style scoped>
/* CSS 样式，scoped 表示只作用于本组件 */
</style>

<!-- ===== 示例 7 ===== -->
<template>
  <h1>你好，Vue！</h1>
  <p>这是我的第一个 Vue 页面。</p>
</template>
