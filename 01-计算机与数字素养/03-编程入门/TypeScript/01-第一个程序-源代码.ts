// 01 第一个程序 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
const message: string = "你好，TypeScript";
console.log(message);

// ===== 示例 2（终端命令（bash），非本语言代码，已注释） =====
// tsc hello.ts
// node hello.js

// ===== 示例 3 =====
const message = "你好，TypeScript";  // TS 自动推断出是 string

// ===== 示例 4（错误示范，已注释，别直接运行） =====
// let n = 5;
// n = "字符串";  // ❌ 报错：n 被推断为 number，不能赋字符串

// ===== 示例 5 =====
function greet(name: string): string {   // 参数、返回值都要写
  return `你好，${name}`;
}

let price: number;   // 先声明
price = 25;          // 后赋值

// ===== 示例 6（错误示范，已注释，别直接运行） =====
// function 打折(price: number): number {
//   return price * 0.9;
// }
//
// 打折(25);     // ✅
// 打折("25");   // ❌ 编译时报错：Argument of type 'string' is not assignable to parameter of type 'number'

// ===== 示例 7（错误示范，已注释，别直接运行） =====
// let count = 1;
// count = 2;      // ✅
//
// const PI = 3.14;
// // PI = 3;      // ❌ 不能重新赋值

// ===== 示例 8 =====
// 单行注释
/* 多行注释 */

/** 
 * 文档注释：鼠标悬停时编辑器会显示
 * @param price 原价
 */
function 折后价(price: number): number {
  return price * 0.9;
}

// ===== 示例 9 =====
interface 咖啡 {
  name: string;
  price: number;
  iced: boolean;
}

function 打印订单(coffee: 咖啡): void {
  const 描述 = coffee.iced ? "冰" : "热";
  console.log(`${coffee.name}（${描述}）：${coffee.price}元`);
}

const 我的咖啡: 咖啡 = {
  name: "拿铁",
  price: 25,
  iced: true,
};

打印订单(我的咖啡);
