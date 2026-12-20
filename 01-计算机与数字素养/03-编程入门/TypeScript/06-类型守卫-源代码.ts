// 06-类型守卫 —— 配套源代码
// 从同名 MD 章节提取，按出现顺序排列，每个示例可单独复制运行。
// 注意：标了 ❌ 或「错误示范」的片段故意展示坑，别直接运行。
// 
// ==============================================
// 示例 1（原语言：ts）
// ==============================================
let id: string | number;
id = "A123";   // ✅
id = 123;      // ✅
// id = true;  // ❌ 只能是 string 或 number

// ==============================================
// 示例 2（原语言：ts）
// ==============================================
function 打印(id: string | number): void {
  console.log(id.toUpperCase());  // ❌ 报错：number 没有 toUpperCase
}

// ==============================================
// 示例 3（原语言：ts）
// ==============================================
function 打印(id: string | number): void {
  if (typeof id === "string") {
    console.log(id.toUpperCase());  // ✅ 这里 TS 知道 id 是 string
  } else {
    console.log(id.toFixed(0));     // ✅ 这里 TS 知道 id 是 number
  }
}

// ==============================================
// 示例 4（原语言：ts）
// ==============================================
function 打印(name: string | undefined): void {
  if (name) {
    console.log(name.toUpperCase());  // ✅ name 非空，是 string
  }
  console.log(name?.toUpperCase());   // ✅ 可选链，name 为空时不执行
}

// ==============================================
// 示例 5（原语言：ts）
// ==============================================
const 显示名 = name ?? "匿名";   // name 为 null/undefined 时用"匿名"

// ==============================================
// 示例 6（原语言：ts）
// ==============================================
interface 咖啡 { name: string; price: number; }
interface 优惠券 { code: string; 折扣: number; }

function 处理(x: 咖啡 | 优惠券): void {
  if ("price" in x) {
    console.log(x.price);   // ✅ TS 知道 x 是 咖啡
  } else {
    console.log(x.折扣);    // ✅ TS 知道 x 是 优惠券
  }
}

// ==============================================
// 示例 7（原语言：ts）
// ==============================================
class 美式 { 萃取() { console.log("浓缩"); } }
class 拿铁 { 加奶() { console.log("奶泡"); } }

function 制作(c: 美式 | 拿铁): void {
  if (c instanceof 美式) {
    c.萃取();   // ✅
  } else {
    c.加奶();   // ✅
  }
}

// ==============================================
// 示例 8（原语言：ts）
// ==============================================
function 是咖啡(x: unknown): x is { name: string; price: number } {
  return typeof x === "object" && x !== null && "price" in x;
}

function 处理(x: unknown): void {
  if (是咖啡(x)) {
    console.log(x.price);  // ✅ TS 接受 x 是那个形状
  }
}

// ==============================================
// 示例 9（原语言：ts）
// ==============================================
interface 圆形 {
  类型: "圆";       // 字面量类型，不是 string
  半径: number;
}
interface 方形 {
  类型: "方";
  边长: number;
}
type 图形 = 圆形 | 方形;

function 面积(s: 图形): number {
  switch (s.类型) {
    case "圆":
      return Math.PI * s.半径 ** 2;  // ✅ TS 知道 s 是圆形
    case "方":
      return s.边长 ** 2;            // ✅ TS 知道 s 是方形
  }
}

// ==============================================
// 示例 10（原语言：ts）
// ==============================================
function 完整检查(s: never): never {
  throw new Error("漏掉了情况：" + s);
}
// 在 switch 的 default 里调用，如果所有情况都处理了，default 里的 s 是 never

// ==============================================
// 示例 11（原语言：ts）
// ==============================================
function 面积(s: 图形): number {
  switch (s.类型) {
    case "圆": return Math.PI * s.半径 ** 2;
    case "方": return s.边长 ** 2;
    default: {
      const 穷尽: never = s;  // ✅ 如果所有情况都覆盖了，s 是 never
      return 穷尽;
    }
  }
}
