// 00 环境搭建 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
// JS：写的时候没问题，跑起来才报错
function 打折(price) {
  return price.toFixed(2);  // 如果传进来的是字符串，运行时才崩
}
打折("25");  // TypeError: price.toFixed is not a function

// ===== 示例 2（错误示范，已注释，别直接运行） =====
// // TS：写完还没运行，编辑器/编译器就标红
// function 打折(price: number): string {
//   return price.toFixed(2);
// }
// 打折("25");  // ❌ 编译时报错：字符串不能传给 number 参数

// ===== 示例 3（终端命令（bash），非本语言代码，已注释） =====
// node -v    # 如 v20.11.0
// npm -v     # 如 10.2.4

// ===== 示例 4（终端命令（bash），非本语言代码，已注释） =====
// npm install -g typescript

// ===== 示例 5（终端命令（bash），非本语言代码，已注释） =====
// tsc -v    # 如 Version 5.3.3

// ===== 示例 6 =====
const message: string = "你好，TypeScript";
console.log(message);

// ===== 示例 7（终端命令（bash），非本语言代码，已注释） =====
// tsc hello.ts

// ===== 示例 8 =====
var message = "你好，TypeScript";
console.log(message);

// ===== 示例 9（终端命令（bash），非本语言代码，已注释） =====
// node hello.js

// ===== 示例 10（终端命令（bash），非本语言代码，已注释） =====
// tsc --init

// ===== 示例 11（JSON 数据，非本语言代码，已注释） =====
// {
//   "compilerOptions": {
//     "target": "ES2020",      // 编译成哪个版本的 JS
//     "module": "ESNext",      // 模块规范
//     "outDir": "./dist",      // 编译输出目录
//     "strict": true,          // 严格模式，强烈建议开启
//     "noEmitOnError": true    // 有错误时不生成 JS
//   },
//   "include": ["src"]         // 编译哪些文件
// }

// ===== 示例 12（终端命令（bash），非本语言代码，已注释） =====
// # 一旦配好 tsconfig.json
// code .              # 用 VS Code 打开当前目录
// # 写代码时看编辑器提示，改完终端运行
// tsc                 # 编译
// node dist/hello.js  # 运行
