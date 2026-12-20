# 08 DOM 与事件

前面的代码都在控制台打印。从这一章开始，我们让代码真正「动」网页——改标题、改文字、响应点击。浏览器把网页解析成一棵树（DOM），JS 通过它读写页面；事件机制则让页面能对用户的操作做出反应。

## DOM 是什么

DOM（Document Object Model，文档对象模型）是浏览器把 HTML 解析成的一组对象。每个标签、每段文字都是树上的「节点」。JS 通过 `document` 这个全局对象访问它。

看一段 HTML：

```html
<!DOCTYPE html>
<html>
<head><title>咖啡屋</title></head>
<body>
  <h1 id="标题">欢迎光临</h1>
  <p class="菜单">美式 22 元</p>
  <button id="按钮">点单</button>
</body>
</html>
```

浏览器把它解析成树：`html` 下有 `head` 和 `body`，`body` 下有 `h1`、`p`、`button`。

## 查找元素

操作元素前得先找到它：

```js
const 标题 = document.getElementById("标题");        // 按 id，返回一个元素
const 菜单项 = document.getElementsByClassName("菜单"); // 按 class，返回集合
const 按钮 = document.querySelector("#按钮");         // CSS 选择器，返回第一个
const 所有段落 = document.querySelectorAll("p");       // 返回所有匹配的
```

现代 JS 最常用 `querySelector` / `querySelectorAll`——参数就是 CSS 选择器（`#id`、`.class`、标签名），灵活统一。

找不到时 `getElementById`/`querySelector` 返回 `null`，操作前最好判空，否则会报「 Cannot read property of null」。

## 修改内容与属性

```js
const 标题 = document.querySelector("#标题");

标题.textContent = "欢迎，新顾客";   // 改纯文本
标题.innerHTML = "<em>欢迎</em>";    // 改 HTML（能插入标签，但有安全风险）
标题.style.color = "red";            // 改样式
标题.classList.add("高亮");          // 加 CSS 类
标题.setAttribute("title", "提示");  // 改属性
```

`textContent` 和 `innerHTML` 的区别：前者把内容当纯文本，后者会当 HTML 解析。**永远优先用 `textContent`**——`innerHTML` 插入用户输入时可能导致 XSS 攻击（注入恶意脚本）。

修改样式最常用的是操作 `classList`（增删 CSS 类），把样式定义在 CSS 里，JS 只管切换类，职责清晰。

## 创建与插入元素

```js
const 新项 = document.createElement("li");  // 创建 <li>
新项.textContent = "拿铁 25 元";            // 设置内容

const 列表 = document.querySelector("#菜单列表");
列表.appendChild(新项);                     // 追加到列表末尾
```

流程：创建元素 → 设置内容 → 插入到页面。删除元素用 `元素.remove()`。

## 事件：响应用户操作

事件是「用户做了某事」的信号：点击、输入、鼠标移动、键盘按下。用 `addEventListener` 监听：

```js
const 按钮 = document.querySelector("#按钮");

按钮.addEventListener("click", function () {
  console.log("按钮被点了");
});
```

第一个参数是事件名（`"click"`、`"input"`、`"submit"` 等），第二个是回调函数——事件发生时执行。

常见事件：

| 事件 | 触发时机 |
|------|----------|
| `click` | 点击元素 |
| `input` | 输入框内容变化 |
| `change` | 输入框失焦且内容变了 |
| `submit` | 表单提交 |
| `mouseover` | 鼠标移入 |
| `keydown` | 按下键盘 |

## 事件对象与 this

回调会收到一个「事件对象」参数，包含事件信息：

```js
const 输入框 = document.querySelector("#名字");

输入框.addEventListener("input", (e) => {
  console.log("输入了：" + e.target.value);  // e.target 是触发事件的元素
});
```

在回调里，`this`（普通函数写法）指向绑定监听的元素：

```js
按钮.addEventListener("click", function (e) {
  this.textContent = "已点单";   // this 就是按钮
  console.log(e.type);           // "click"
});
```

若用箭头函数，`this` 不适用（第 07 章：箭头函数借外层 this），这时用 `e.currentTarget` 拿到绑定监听的元素。

## 一个完整例子：点单小应用

```html
<h1 id="标题">咖啡屋</h1>
<ul id="菜单列表">
  <li>美式 22 元</li>
</ul>
<input id="新咖啡" placeholder="输入咖啡名">
<button id="添加按钮">添加</button>
<p id="提示"></p>
```

```js
const 输入框 = document.querySelector("#新咖啡");
const 按钮 = document.querySelector("#添加按钮");
const 列表 = document.querySelector("#菜单列表");
const 提示 = document.querySelector("#提示");

按钮.addEventListener("click", () => {
  const 名字 = 输入框.value.trim();       // trim 去空格（第 06 章）
  if (!名字) {
    提示.textContent = "请先输入咖啡名";
    return;                               // 提前返回，不加空项
  }
  const 新项 = document.createElement("li");
  新项.textContent = 名字;
  列表.appendChild(新项);
  提示.textContent = `已添加：${名字}`;   // 模板字符串（第 06 章）
  输入框.value = "";                      // 清空输入框
});
```

这个例子把前几章的知识全用上了：`trim`、模板字符串、`if`、DOM 操作、事件监听。这就是前端开发的基本套路。

## 小结

- DOM 是网页的对象树，通过 `document` 访问
- 查找：`getElementById`、`querySelector`、`querySelectorAll`
- 改内容：优先 `textContent`（别用 `innerHTML` 插用户输入，有 XSS 风险）
- 改样式：`元素.style.xxx`、`classList.add/remove`
- 创建插入：`createElement` + `appendChild`，删除用 `.remove()`
- 事件：`addEventListener("事件名", 回调)`，回调里 `e.target` 是触发元素
- 常见事件：`click`、`input`、`submit`、`keydown`

## 练习题

1. 写一个页面：一个按钮，点击后把 `<h1>` 的文字改成「下单成功」。

2. 写一个输入框和按钮，点击按钮把输入的内容作为新 `<li>` 加到列表里（参考上面的完整例子，自己敲一遍）。

3. 给按钮绑定 `mouseover` 事件，鼠标移入时把按钮背景色改成黄色，移出（mouseout）改回来。

4. 下面代码有什么问题？

```js
const p = document.querySelector(".菜单");
p.textContent = "<b>特价</b>";  // 想显示加粗的"特价"
```

（提示：`textContent` 会把标签当文字显示成 `<b>特价</b>`。想显示加粗要用 `innerHTML`，但插入固定内容时可以用；插入用户输入时绝不能用，会有 XSS 风险。）

5.（思考题）第 5 节例子里为什么用 `输入框.value.trim()` 而不是直接 `输入框.value`？如果用户输入了几个空格，不 `trim` 会发生什么？（提示：空格是非空字符串，不 trim 的话 `if (!名字)` 判断不出来，会添加一个空项。）
