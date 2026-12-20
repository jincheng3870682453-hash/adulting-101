// 01 第一个程序 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
console.log("你好，世界");

// ===== 示例 2（终端命令（bash），非本语言代码，已注释） =====
// node hello.js

// ===== 示例 3（纯文本/输出示例，非本语言代码，已注释） =====
// 你好，世界

// ===== 示例 4 =====
console.log("今天点了咖啡");
console.log("美式，少冰");
console.log("一共 15 块");

// ===== 示例 5 =====
// 用变量存下咖啡的信息
let coffeeName = "拿铁";
let price = 22;
let isIced = true;

console.log("我点了一杯", coffeeName);
console.log("价格是", price, "元");
console.log("要冰的吗？", isIced);

// ===== 示例 6（纯文本/输出示例，非本语言代码，已注释） =====
// 我点了一杯 拿铁
// 价格是 22 元
// 要冰的吗？ true

// ===== 示例 7 =====
let isIced = true;
isIced = false; // 改成不冰了，没问题
console.log(isIced); // false

// ===== 示例 8（错误示范，已注释，别直接运行） =====
// const PRICE = 22; // 全部大写是约定俗成的写法，表示"这个值不该变"
// PRICE = 20; // 这一行会报错！

// ===== 示例 9 =====
const order = ["美式", "少冰"];
order.push("加糖"); // 可以，往数组里加东西没问题
order = ["拿铁"];   // 不行，整个变量不能重新赋值

// ===== 示例 10 =====
// 这是单行注释，从 // 到行尾都是注释
/* 这是多行注释，
   中间可以写好几行 */

// ===== 示例 11 =====
// 这里用 setTimeout 模拟等外卖送达，正式项目里会换成真的接口
console.log("订单已下单");

// ===== 示例 12 =====
// browser-demo.html 里试试这个
// （用上一章装的 Live Server 打开，或者直接在 Console 里粘贴）
let name = prompt("请输入你的姓名：");
console.log("你好，" + name + "！");

// ===== 示例 13 =====
let needDelivery = confirm("需要送到公司吗？");
if (needDelivery === true) {
  console.log("好的，配送到公司");
} else {
  console.log("那就到店自取");
}

// ===== 示例 14 =====
// readline-demo.js
// 运行：node readline-demo.js
// 这个文件要用 ES 模块语法 import（下一章细讲），先按下面的方式跑

import readline from "node:readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("请输入你的姓名：", (name) => {
  console.log(`你好，${name}！今天想喝点什么？`);
  rl.close();
});

// ===== 示例 15 =====
let name = "小明";
console.log("你好，" + name);   // 老写法，加号拼字符串
console.log(`你好，${name}！`);  // 模板字符串，反引号，推荐
console.log("你好，" + name + "！"); // 多个变量拼接
