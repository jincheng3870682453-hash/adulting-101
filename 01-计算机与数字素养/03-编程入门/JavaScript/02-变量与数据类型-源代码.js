// 02 变量与数据类型 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
console.log(typeof "你好");      // "string" 字符串
console.log(typeof 123);         // "number" 数字
console.log(typeof true);        // "boolean" 布尔值
console.log(typeof undefined);   // "undefined"
console.log(typeof null);        // "object" —— 注意！这是历史遗留的坑
console.log(typeof [1, 2]);      // "object"
console.log(typeof { name: "咖啡" }); // "object"
console.log(typeof Symbol("x")); // "symbol"
console.log(typeof 123n);        // "bigint"

// ===== 示例 2 =====
let price = 22;
let halfPrice = 11.5;

// ===== 示例 3 =====
console.log("abc" / 2);    // NaN
console.log(Number("abc")); // NaN

// ===== 示例 4 =====
let x = Number("123abc");
if (Number.isNaN(x)) {
  console.log("这个值不是有效数字");
}

// ===== 示例 5 =====
console.log(0.1 + 0.2);        // 0.30000000000000004！
console.log(0.1 + 0.2 === 0.3); // false！

// ===== 示例 6 =====
let total = Math.round(22.5 * 3 * 100) / 100; // 先转成分再乘，最后转回来
console.log(total); // 67.5，正确

// ===== 示例 7 =====
let shopName = "瑞幸咖啡";
let message = '买一杯 ' + shopName + ' 的拿铁';

// ===== 示例 8 =====
let s = "买咖啡";
s.toUpperCase(); // "买咖啡"，返回大写的结果，但 s 本身没变
console.log(s);  // 还是 "买咖啡"

// ===== 示例 9 =====
let isMember = true;
let hasCoupon = false;

// ===== 示例 10 =====
let a;                    // undefined，因为没赋值
let b = null;             // null，主动赋的
console.log(a === b);     // false，它们不是同一个东西
console.log(a == b);      // false（== 会把 null 转成 undefined 比较？不会，这里两者都不相等）

// ===== 示例 11 =====
let x = null;

if (x === null || x === undefined) { /* 这里处理空值 */ }
// 或者用真值判断（更简洁）：
if (!x) { /* null、undefined、0、""、false 都算"假" */ }

// ===== 示例 12 =====
const id = Symbol("user-id");
let user = {};
user[id] = 1001; // 用 Symbol 当属性名，保证不会和别人冲突

// ===== 示例 13 =====
let big = 123456789012345678901234567890123n; // 末尾加 n 就是 BigInt
console.log(big + 1n);

// ===== 示例 14 =====
console.log("2" + 3);        // "23" —— + 遇到字符串就变字符串拼接
console.log("2" - 3);        // -1 —— 减法时字符串变数字
console.log("2" * 3);        // 6
console.log(true + true);    // 2 —— true 转成 1
console.log("5" < "10");     // true —— 字符串比较是按字典序，不是按数字！
console.log(10 < "2");       // false —— 同理，"2" 比 "10" 小（字典序里 "2" < "10"？不，"10" < "2"，所以 10 < "2" 是 true！）

// ===== 示例 15 =====
let input = "10"; // 从输入框拿到的往往是字符串
if (Number(input) < 5) {
  console.log("太少了，再加一杯");
}
