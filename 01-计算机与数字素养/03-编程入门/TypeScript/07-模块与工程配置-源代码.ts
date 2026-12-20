// 07 模块与工程配置 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
// coffee.ts
export interface 咖啡 {
  name: string;
  price: number;
}

export function 做咖啡(name: string): 咖啡 {
  return { name, price: 22 };
}

const 默认菜单 = ["美式", "拿铁"];
export default 默认菜单;

// ===== 示例 2 =====
// main.ts（需要同目录下有上一段写的 coffee.ts）
import 菜单, { 咖啡, 做咖啡 } from "./coffee";

const 拿铁: 咖啡 = 做咖啡("拿铁");
console.log(菜单, 拿铁);

// ===== 示例 3（JSON 数据，非本语言代码，已注释） =====
// {
//   "compilerOptions": {
//     "target": "ES2020",           // 输出的 JS 版本
//     "module": "ESNext",           // 模块系统（配合打包工具用 ESNext）
//     "moduleResolution": "bundler",// 模块解析策略
//     "lib": ["ES2020", "DOM"],     // 可用的类型库（DOM 是浏览器 API）
//     "strict": true,               // 严格模式总开关，必开
//     "esModuleInterop": true,      // 兼容 CommonJS 模块
//     "outDir": "./dist",           // 输出目录
//     "rootDir": "./src",           // 源文件目录
//     "skipLibCheck": true,         // 跳过 .d.ts 检查，加快编译
//     "noEmitOnError": true         // 有错不输出
//   },
//   "include": ["src/**/*"],
//   "exclude": ["node_modules", "dist"]
// }

// ===== 示例 4（终端命令（bash），非本语言代码，已注释） =====
// npm install -D @types/lodash
// npm install -D @types/node     # Node.js API 的类型

// ===== 示例 5 =====
// global.d.ts
declare const 全局配置: { 环境: string };

// ===== 示例 6（终端命令（bash），非本语言代码，已注释） =====
// npm create vite@latest my-app -- --template vanilla-ts
// cd my-app
// npm install
// npm run dev      # 启动开发服务器，改代码自动刷新
