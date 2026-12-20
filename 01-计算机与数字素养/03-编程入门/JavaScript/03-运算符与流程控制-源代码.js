// 03 运算符与流程控制 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
console.log(5 + 3);   // 8
console.log(5 - 3);   // 2
console.log(5 * 3);   // 15
console.log(5 / 3);   // 1.6666666666666667 —— 除法永远返回小数
console.log(5 % 3);   // 2，取余
console.log(2 ** 3);  // 8，幂运算（ES2016）

// ===== 示例 2 =====
let n = 5;
n++;    // n 变成 6
n--;    // 变回 5
++n;    // 前缀和后缀单独用没区别

// ===== 示例 3 =====
console.log(5 == "5");    // true  —— 值相等，类型不同也算
console.log(5 === "5");   // false —— 全等，类型也要一样

// ===== 示例 4 =====
console.log(0 == false);    // true
console.log(0 === false);   // false
console.log("" == 0);       // true
console.log("" === 0);      // false

// ===== 示例 5 =====
let 有会员 = true;
let 满100 = false;

console.log(有会员 && 满100);  // false，&& 是「且」
console.log(有会员 || 满100);  // true，|| 是「或」
console.log(!有会员);           // false，! 是「非」

// ===== 示例 6 =====
console.log("咖啡" && 22);   // 22
console.log(0 || "默认");    // "默认"
console.log(null || "拿铁"); // "拿铁"

// ===== 示例 7 =====
let 数量 = 输入 || 1;   // 输入是 0/空串/null 时，用 1 兜底

// ===== 示例 8 =====
let 数量 = 输入 ?? 1;   // 只有 输入 是 null/undefined 才用 1，0 会保留

// ===== 示例 9 =====
let score = 85;

if (score >= 90) {
  console.log("优秀");
} else if (score >= 60) {
  console.log("及格");
} else {
  console.log("不及格");
}

// ===== 示例 10 =====
let name = "";
if (name) {
  console.log("有名字");
} else {
  console.log("没名字");  // 空串是假，走这里
}

// ===== 示例 11 =====
let day = 3;
switch (day) {
  case 1:
    console.log("周一");
    break;
  case 2:
    console.log("周二");
    break;
  case 3:
    console.log("周三");
    break;
  default:
    console.log("其他");
}

// ===== 示例 12 =====
for (let i = 0; i < 5; i++) {
  console.log("第 " + i + " 杯");
}

// ===== 示例 13 =====
const coffees = ["美式", "拿铁", "摩卡"];
for (let i = 0; i < coffees.length; i++) {
  console.log(coffees[i]);
}
// 或者更简洁的 for...of（推荐）
for (const coffee of coffees) {
  console.log(coffee);
}

// ===== 示例 14 =====
let cups = 0;
while (cups < 3) {       // 先判断，条件假一次都不执行
  cups++;
}
console.log(cups);  // 3

let n = 0;
do {                     // 先执行一次，再判断
  n++;
} while (n < 0);
console.log(n);  // 1 —— 即使条件一开始就是假，也执行了一次

// ===== 示例 15 =====
for (let i = 1; i <= 10; i++) {
  if (i === 5) break;      // 到 5 就整个循环结束
  if (i % 2 === 0) continue; // 偶数跳过，进入下一轮
  console.log(i);
}
// 输出 1 3（5 之后循环结束）

// ===== 示例 16 =====
for (let i = 0; i < 3; i++) {
  if (i === 1) continue;
  console.log(i);
}
