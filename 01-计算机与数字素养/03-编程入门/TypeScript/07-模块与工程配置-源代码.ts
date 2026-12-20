// 07-模块与工程配置 —— 配套源代码
// 从同名 MD 章节提取，按出现顺序排列，每个示例可单独复制运行。
// 注意：标了 ❌ 或「错误示范」的片段故意展示坑，别直接运行。
// 
// ==============================================
// 示例 1（原语言：ts）
// ==============================================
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

// ==============================================
// 示例 2（原语言：ts）
// ==============================================
// main.ts
import 菜单, { 咖啡, 做咖啡 } from "./coffee";

const 拿铁: 咖啡 = 做咖啡("拿铁");
console.log(菜单, 拿铁);

// ==============================================
// 示例 3（原语言：json）
// ==============================================
{
  "compilerOptions": {
    "target": "ES2020",           // 输出的 JS 版本
    "module": "ESNext",           // 模块系统（配合打包工具用 ESNext）
    "moduleResolution": "bundler",// 模块解析策略
    "lib": ["ES2020", "DOM"],     // 可用的类型库（DOM 是浏览器 API）
    "strict": true,               // 严格模式总开关，必开
    "esModuleInterop": true,      // 兼容 CommonJS 模块
    "outDir": "./dist",           // 输出目录
    "rootDir": "./src",           // 源文件目录
    "skipLibCheck": true,         // 跳过 .d.ts 检查，加快编译
    "noEmitOnError": true         // 有错不输出
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}

// ==============================================
// 示例 4（原语言：bash）
// ==============================================
npm install -D @types/lodash
npm install -D @types/node     # Node.js API 的类型

// ==============================================
// 示例 5（原语言：ts）
// ==============================================
// global.d.ts
declare const 全局配置: { 环境: string };

// ==============================================
// 示例 6（原语言：bash）
// ==============================================
npm create vite@latest my-app -- --template vanilla-ts
cd my-app
npm install
npm run dev      # 启动开发服务器，改代码自动刷新
