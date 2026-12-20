// 10 模块化与工具 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
// 命名导出
export const 价格 = 22;
export function 做咖啡(类型) {
  return `${类型}做好了`;
}

// 或先定义，最后统一导出
const 菜单 = ["美式", "拿铁"];
export { 菜单 };

// ===== 示例 2 =====
import { 价格, 做咖啡, 菜单 } from "./coffee.js";

console.log(价格);           // 22
console.log(做咖啡("拿铁")); // 拿铁做好了

// ===== 示例 3 =====
// coffee.js
export default function 做咖啡(类型) {
  return `${类型}做好了`;
}

// main.js
import 制作 from "./coffee.js";
console.log(制作("美式"));

// ===== 示例 4（HTML/template 片段，非本语言代码，已注释） =====
// <script type="module" src="main.js"></script>

// ===== 示例 5 =====
// 对象解构
const 咖啡 = { 名称: "拿铁", 价格: 25 };
const { 名称, 价格 } = 咖啡;
console.log(名称, 价格);  // 拿铁 25

// 数组解构
const [a, b, c] = [1, 2, 3];
console.log(a, b, c);  // 1 2 3

// 跳过某些元素
const [首, , 第三] = [1, 2, 3];
console.log(首, 第三);  // 1 3

// 函数参数解构（第 07 章的订单例子）
function 打印({ 名, 价 }) {
  console.log(`${名}：${价}元`);
}

// ===== 示例 6 =====
// 复制数组
const 原 = [1, 2];
const 副本 = [...原];

// 合并数组
const 合并 = [...原, 3, 4];  // [1, 2, 3, 4]

// 复制/合并对象（第 07 章的浅拷贝）
const a = { 价: 22 };
const b = { ...a, 冰: true };  // { 价: 22, 冰: true }

// 函数剩余参数（第 04 章）
function 求和(...数) { /* 数是数组 */ }

// ===== 示例 7（终端命令（bash），非本语言代码，已注释） =====
// npm init -y          # 初始化项目，生成 package.json
// npm install lodash   # 安装一个库

// ===== 示例 8（JSON 数据，非本语言代码，已注释） =====
// {
//   "name": "coffee-shop",
//   "scripts": {
//     "start": "node main.js"
//   },
//   "dependencies": {
//     "lodash": "^4.17.21"
//   }
// }

// ===== 示例 9 =====
import _ from "lodash";
