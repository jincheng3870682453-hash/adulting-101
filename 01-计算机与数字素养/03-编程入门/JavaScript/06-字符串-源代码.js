// 06 字符串 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1（错误示范，已注释，别直接运行） =====
// let s = "拿铁";
// s[0] = "美";        // ❌ 静默失败，字符串不能按字符改
// console.log(s);     // 还是 "拿铁"
//
// s = s + "，加冰";   // ✅ 这是创建了一个新字符串再赋值给 s
// console.log(s);     // 拿铁，加冰

// ===== 示例 2 =====
const 文本 = "咖啡";
console.log(文本.length);  // 2
console.log(文本[0]);      // 咖
console.log(文本.charAt(1)); // 啡

// ===== 示例 3 =====
console.log("😊".length);  // 2，一个 emoji 占两个代码单元

// ===== 示例 4 =====
const 文本 = "美式拿铁摩卡";
console.log(文本.indexOf("拿铁"));   // 2，起始下标
console.log(文本.indexOf("奶茶"));   // -1，没找到
console.log(文本.includes("拿铁"));  // true
console.log(文本.startsWith("美式")); // true
console.log(文本.endsWith("摩卡"));   // true

// ===== 示例 5 =====
const 文本 = "美式拿铁摩卡";
console.log(文本.slice(2, 4));       // 拿铁，从 2 到 4（不含 4）
console.log(文本.slice(2));          // 拿铁摩卡，从 2 到末尾
console.log(文本.slice(-2));         // 摩卡，负数从末尾算

// ===== 示例 6 =====
const 文本 = "¥22.50";
const 数字 = 文本.replace("¥", "");  // "22.50"
console.log(Number(数字));            // 22.5

// ===== 示例 7 =====
const 文本 = "美式,拿铁,摩卡";
console.log(文本.replace(",", "|"));       // 美式|拿铁,摩卡，只换第一个
console.log(文本.replace(/,/g, "|"));      // 美式|拿铁|摩卡，全局替换

// ===== 示例 8 =====
const 文本 = "美式,拿铁,摩卡";
const 数组 = 文本.split(",");        // ["美式", "拿铁", "摩卡"]
console.log(数组.join(" | "));       // 美式 | 拿铁 | 摩卡

// ===== 示例 9 =====
console.log("咖啡".split(""));  // ["咖", "啡"]

// ===== 示例 10 =====
const 名 = "小明";
const 杯数 = 3;
const 消息 = `你好，${名}，你点了 ${杯数} 杯咖啡`;
console.log(消息);  // 你好，小明，你点了 3 杯咖啡

// ===== 示例 11 =====
const 消息 = "你好，" + 名 + "，你点了 " + 杯数 + " 杯咖啡";

// ===== 示例 12 =====
const 多 = `第一行
第二行`;

// ===== 示例 13 =====
console.log("Hello".toLowerCase());  // hello
console.log("hello".toUpperCase());  // HELLO
console.log("  拿铁  ".trim());      // 拿铁，去掉首尾空格

// ===== 示例 14 =====
const 名 = "小明", 价 = 25;
console.log("顾客" + 名 + "应付" + 价 + "元");
