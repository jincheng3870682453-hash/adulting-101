// 04 函数与泛型 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
function 打折(price: number): number {
  return price * 0.9;
}

const 加 = (a: number, b: number): number => a + b;

// ===== 示例 2 =====
function 点单(name: string, count?: number): void {
  console.log(`${name} × ${count ?? 1}`);
}

点单("美式");      // ✅ count 不传
点单("拿铁", 2);   // ✅

// ===== 示例 3 =====
function 点单(name: string, count: number = 1): void {
  console.log(`${name} × ${count}`);
}

// ===== 示例 4 =====
function 求和(...nums: number[]): number {
  return nums.reduce((a, b) => a + b, 0);
}
求和(1, 2, 3);  // 6

// ===== 示例 5 =====
// 定义一个函数类型
type 计算器 = (a: number, b: number) => number;

const 加: 计算器 = (a, b) => a + b;   // 参数类型自动从 计算器 推断

function 应用(a: number, b: number, fn: 计算器): number {
  return fn(a, b);
}
应用(3, 5, 加);  // 8

// ===== 示例 6 =====
function 处理数组(arr: number[], fn: (n: number) => number): number[] {
  return arr.map(fn);
}

// ===== 示例 7 =====
function 第一个(arr: number[]): number {  // 只能处理 number[]
  return arr[0];
}

// ===== 示例 8 =====
function 第一个<T>(arr: T[]): T {
  return arr[0];
}

const a = 第一个([1, 2, 3]);        // T 推断为 number，返回 number
const b = 第一个(["美式", "拿铁"]); // T 推断为 string，返回 string

// ===== 示例 9（错误示范，已注释，别直接运行） =====
// interface 有长度 { length: number; }
//
// function 打印长度<T extends 有长度>(x: T): void {
//   console.log(x.length);   // ✅ 因为约束了 T 有 length
// }
//
// 打印长度("咖啡");        // ✅ 字符串有 length
// 打印长度([1, 2, 3]);     // ✅ 数组有 length
// // 打印长度(123);        // ❌ 数字没有 length

// ===== 示例 10 =====
// 泛型接口
interface 盒子<T> {
  内容: T;
  取出(): T;
}

const 数字盒: 盒子<number> = {
  内容: 42,
  取出() { return this.内容; },
};

// 泛型类
class 栈<T> {
  private 元素: T[] = [];
  压入(x: T): void { this.元素.push(x); }
  弹出(): T | undefined { return this.元素.pop(); }
}

const 字符串栈 = new 栈<string>();
字符串栈.压入("美式");

// ===== 示例 11 =====
interface 咖啡 { name: string; price: number; }

type 只读咖啡 = Readonly<咖啡>;       // 所有字段变只读
type 部分咖啡 = Partial<咖啡>;         // 所有字段变可选
type 只要名字 = Pick<咖啡, "name">;    // 只取 name 字段
