// 08-DOM与事件 —— 配套源代码
// 从同名 MD 章节提取，按出现顺序排列，每个示例可单独复制运行。
// 注意：标了 ❌ 或「错误示范」的片段故意展示坑，别直接运行。
// 
// ==============================================
// 示例 1（原语言：html）
// ==============================================
<!DOCTYPE html>
<html>
<head><title>咖啡屋</title></head>
<body>
  <h1 id="标题">欢迎光临</h1>
  <p class="菜单">美式 22 元</p>
  <button id="按钮">点单</button>
</body>
</html>

// ==============================================
// 示例 2（原语言：js）
// ==============================================
const 标题 = document.getElementById("标题");        // 按 id，返回一个元素
const 菜单项 = document.getElementsByClassName("菜单"); // 按 class，返回集合
const 按钮 = document.querySelector("#按钮");         // CSS 选择器，返回第一个
const 所有段落 = document.querySelectorAll("p");       // 返回所有匹配的

// ==============================================
// 示例 3（原语言：js）
// ==============================================
const 标题 = document.querySelector("#标题");

标题.textContent = "欢迎，新顾客";   // 改纯文本
标题.innerHTML = "<em>欢迎</em>";    // 改 HTML（能插入标签，但有安全风险）
标题.style.color = "red";            // 改样式
标题.classList.add("高亮");          // 加 CSS 类
标题.setAttribute("title", "提示");  // 改属性

// ==============================================
// 示例 4（原语言：js）
// ==============================================
const 新项 = document.createElement("li");  // 创建 <li>
新项.textContent = "拿铁 25 元";            // 设置内容

const 列表 = document.querySelector("#菜单列表");
列表.appendChild(新项);                     // 追加到列表末尾

// ==============================================
// 示例 5（原语言：js）
// ==============================================
const 按钮 = document.querySelector("#按钮");

按钮.addEventListener("click", function () {
  console.log("按钮被点了");
});

// ==============================================
// 示例 6（原语言：js）
// ==============================================
const 输入框 = document.querySelector("#名字");

输入框.addEventListener("input", (e) => {
  console.log("输入了：" + e.target.value);  // e.target 是触发事件的元素
});

// ==============================================
// 示例 7（原语言：js）
// ==============================================
按钮.addEventListener("click", function (e) {
  this.textContent = "已点单";   // this 就是按钮
  console.log(e.type);           // "click"
});

// ==============================================
// 示例 8（原语言：html）
// ==============================================
<h1 id="标题">咖啡屋</h1>
<ul id="菜单列表">
  <li>美式 22 元</li>
</ul>
<input id="新咖啡" placeholder="输入咖啡名">
<button id="添加按钮">添加</button>
<p id="提示"></p>

// ==============================================
// 示例 9（原语言：js）
// ==============================================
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

// ==============================================
// 示例 10（原语言：js）
// ==============================================
const p = document.querySelector(".菜单");
p.textContent = "<b>特价</b>";  // 想显示加粗的"特价"
