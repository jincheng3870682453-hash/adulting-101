// 02 基础类型 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
let productName: string = "拿铁"; // 字符串
let price: number = 25;          // 数字，TS 不区分 int/float
let iced: boolean = true;        // 布尔
let nothing: undefined = undefined;
let empty: null = null;

// ===== 示例 2 =====
let prices: number[] = [22, 25, 30];        // 推荐
let names: Array<string> = ["美式", "拿铁"]; // 泛型写法，等价

// ===== 示例 3（错误示范，已注释，别直接运行） =====
// prices.push("22");  // ❌ 字符串不能放进 number[]

// ===== 示例 4（错误示范，已注释，别直接运行） =====
// let 订单: [string, number, boolean] = ["美式", 22, true];
//
// console.log(订单[0]);  // 美式，TS 知道这里是 string
// 订单[1] = 25;          // ✅ 第二位是 number
// // 订单[1] = "25";     // ❌ 报错
// // 订单.push(30);      // ❌ 报错，元组长度固定

// ===== 示例 5 =====
enum 订单状态 {
  待接单,      // 默认从 0 开始
  制作中,      // 1
  已完成,      // 2
  已取消,      // 3
}

let 状态 = 订单状态.制作中;
console.log(状态);  // 1

// ===== 示例 6 =====
enum 状态 {
  成功 = "SUCCESS",
  失败 = "FAIL",
}
console.log(状态.成功);  // "SUCCESS"

// ===== 示例 7 =====
let x: any = 5;
x = "字符串";        // ✅ 不报错
x.随便.调用();        // ✅ 也不报错，运行时可能崩

// ===== 示例 8（错误示范，已注释，别直接运行） =====
// let x: unknown = "hello";
//
// // x.toUpperCase();  // ❌ 报错：不知道 x 是什么类型，不能随便调用方法
//
// if (typeof x === "string") {
//   console.log(x.toUpperCase());  // ✅ 检查过类型，这里 x 被收窄为 string
// }

// ===== 示例 9 =====
function 打印(msg: string): void {
  console.log(msg);
  // 没有 return
}

// ===== 示例 10 =====
function 抛错(msg: string): never {
  throw new Error(msg);
}

// ===== 示例 11 =====
let obj: object = { name: "拿铁" };

// ===== 示例 12 =====
const 元素 = document.querySelector("#name") as HTMLInputElement;
console.log(元素.value);  // 断言后 TS 知道它是输入框，有 value 属性

// ===== 示例 13 =====
let anything: any = 123;
anything.不存在的属性.方法();  // 编译不报错，运行崩
