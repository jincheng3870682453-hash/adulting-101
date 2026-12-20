# 06 CSS 基础：给网页化妆

到现在的网页都是"素颜"——黑字白底，标题大小是浏览器默认的。CSS（Cascading Style Sheets，层叠样式表）就是给网页化妆的：颜色、字号、间距、布局，全靠它。

## CSS 长什么样

一条 CSS 规则由三部分组成：

```css
选择器 {
    属性: 值;
    属性: 值;
}
```

具体点：

```css
h1 {
    color: red;
    font-size: 36px;
}
```

意思是「把所有 h1 的颜色设成红色、字号设成 36 像素」。

- `h1` 是**选择器**，选中要装饰的元素。
- 花括号里是一条条**声明**，格式是 `属性: 值;`，末尾分号。
- `color`、`font-size` 是属性，红和 36px 是值。

## 三种引入方式

**1. 行内样式**（写在标签里）：

```html
<h1 style="color: red;">红色标题</h1>
```

用 `style` 属性直接写。简单，但只对这一个元素生效，写多了维护性差。**初学演示用，正式项目少用。**

**2. 内部样式表**（写在 head 里）：

```html
<head>
    <style>
        h1 { color: red; }
        p  { font-size: 16px; }
    </style>
</head>
```

用 `<style>` 标签包起来，对整个页面生效。单页面练习很方便，这一章都用这种。

**3. 外部样式表**（推荐）：

```html
<head>
    <link rel="stylesheet" href="style.css">
</head>
```

样式写在单独的 `style.css` 文件里，HTML 用 link 引入。**正式项目都这么做**——结构和样式分离，多个页面能共用一份样式，改一处全站生效。

初学阶段建议先用内部样式表，边写边看效果，熟练后改用外部文件。

## 常用选择器

**元素选择器**：直接写标签名，选中所有该元素。

```css
p { color: blue; }   /* 所有段落变蓝 */
```

**类选择器**：前面加 `.`，选中 `class="xxx"` 的元素。

```css
.highlight { background-color: yellow; }
```

```html
<p class="highlight">这段有黄色背景</p>
```

类可以复用——多个元素用同一个 class，都套用这套样式。**最常用。**

**id 选择器**：前面加 `#`，选中 `id="xxx"` 的元素。

```css
#title { color: red; }
```

```html
<h1 id="title">红标题</h1>
```

id 在一个页面里必须唯一，所以 id 选择器只针对一个元素。样式一般少用 id（类更灵活），id 更多用于锚点和 JavaScript 定位。

**后代选择器**：空格隔开，选某个元素里面的元素。

```css
article p { color: gray; }   /* article 里面的所有 p */
```

**伪类**：选中元素的某种状态，比如鼠标悬停。

```css
a:hover { color: red; }      /* 鼠标移到链接上变红 */
button:hover { cursor: pointer; }
```

`:hover` 是最常用的伪类，做交互效果必备。

## 颜色和背景

```css
p {
    color: #ff0000;              /* 文字颜色，十六进制 */
    background-color: #f0f0f0;   /* 背景色 */
}
```

颜色几种写法：

- 颜色名：`red`、`blue`、`gray`
- 十六进制：`#ff0000`（红）、`#333`（深灰，三位是六位的简写）
- RGB：`rgb(255, 0, 0)`

初学用颜色名或十六进制都行。设计稿里给的一般是十六进制，复制过来用。

## 文字样式

```css
p {
    font-size: 16px;          /* 字号 */
    font-weight: bold;        /* 粗细：bold / normal / 100~900 */
    font-style: italic;       /* 斜体 */
    color: #333;              /* 颜色 */
    text-align: center;       /* 对齐：left/center/right */
    line-height: 1.6;         /* 行高，1.6 倍，正文常用 */
    font-family: "Microsoft YaHei", sans-serif;  /* 字体 */
}
```

`line-height` 用倍数（不带单位）是常见做法，正文设 1.5~1.8 读起来舒服。

`font-family` 可以列多个字体，浏览器从左到右找能用的。末尾加 `sans-serif` 兜底。中文字体写 `"Microsoft YaHei"`（微软雅黑）或 `"PingFang SC"`（苹方）。

## 层叠：谁说了算

CSS 的全名里有"层叠"（Cascading）——多条规则可能同时作用到一个元素，冲突时有个优先级规则：

1. **行内 > 内部/外部**（写在标签 style 里的最优先）；
2. **id 选择器 > 类选择器 > 元素选择器**；
3. **同样优先级，后写的覆盖先写的**。

```css
p       { color: black; }   /* 元素选择器，优先级低 */
.special{ color: blue; }    /* 类，高于元素 */
#unique { color: red; }     /* id，最高 */
```

一个 p 同时有这三条规则匹配时，颜色取优先级最高的。

这个规则叫"特异性"（specificity）。初学记住"id > class > 标签，同级后写覆盖前者"就够用了。写样式冲突了，先想想是不是优先级问题。

## 一个实际的例子

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>CSS 示例</title>
    <style>
        body {
            font-family: "Microsoft YaHei", sans-serif;
            line-height: 1.6;
            color: #333;
        }
        h1 {
            color: #c0392b;
            text-align: center;
        }
        .menu-item {
            background-color: #f9f9f9;
            padding: 10px;
        }
        .price {
            color: #e67e22;
            font-weight: bold;
        }
        a:hover {
            color: #c0392b;
        }
    </style>
</head>
<body>
    <h1>小明咖啡馆</h1>
    <p class="menu-item">美式 <span class="price">25元</span></p>
    <p class="menu-item">拿铁 <span class="price">28元</span></p>
    <a href="#">回到顶部</a>
</body>
</html>
```

这个页面有了颜色、居中标题、灰色背景的菜单项、橙色加粗价格、悬停变红的链接。素颜网页瞬间精神了。

## 常见坑

- CSS 声明忘了写分号，后面一条样式失效。
- 颜色值少写 `#`：`color: ff0000` 不生效，要 `#ff0000`。
- class 选择器忘了点：`.special`，不是 `special`。
- id 和 class 搞混：CSS 里 `#` 对 id、`.` 对 class。
- 样式没生效，先看选择器写对没、有没有更优先的规则覆盖、有没有拼写错误。浏览器 F12 打开开发者工具，选中元素能看到生效的样式，调试神器。

## 小结

- CSS 规则：`选择器 { 属性: 值; }`。
- 三种引入：行内（style 属性）、内部（style 标签）、外部（link，推荐）。
- 选择器：元素、类（.）、id（#）、后代、伪类（:hover）。
- 常用属性：color、background、font-size、text-align、line-height。
- 优先级：行内 > id > class > 元素，同级后写覆盖前写。

## 练习题

1. 做一个网页，用内部样式表把所有 h1 设为红色居中、段落设为灰色 16px。
2. 用类选择器做两个 class：`.highlight`（黄背景）和 `.warning`（红字），应用到不同段落。
3. 给链接加 `:hover` 效果，鼠标移上去变绿色。
4. 演示优先级：同一段文字用元素选择器和类选择器都设颜色，看哪个生效，再调整顺序验证。
5. 思考题：为什么正式项目推荐用外部样式表，而不是行内样式？（提示：想想十个页面都要改同一个标题颜色。）
