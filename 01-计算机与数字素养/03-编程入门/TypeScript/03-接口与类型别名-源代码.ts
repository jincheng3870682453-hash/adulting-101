// 03 接口与类型别名 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
interface 咖啡 {
  name: string;
  price: number;
  iced: boolean;
}

const 拿铁: 咖啡 = {
  name: "拿铁",
  price: 25,
  iced: true,
};

// ===== 示例 2（错误示范，已注释，别直接运行） =====
// const 错的: 咖啡 = {
//   name: "美式",
//   price: "22",  // ❌ 应该是 number
//   // 少了 iced  // ❌ 缺字段
// };

// ===== 示例 3 =====
interface 咖啡 {
  name: string;
  price: number;
  备注?: string;          // 可选
}

const a: 咖啡 = { name: "美式", price: 22 };  // ✅ 不写备注也行

// ===== 示例 4（错误示范，已注释，别直接运行） =====
// interface 订单 {
//   readonly id: string;    // 只读
//   amount: number;
// }
//
// const o: 订单 = { id: "A123", amount: 25 };
// // o.id = "B456";  // ❌ 报错，id 只读
// o.amount = 30;     // ✅

// ===== 示例 5 =====
interface 价格表 {
  [name: string]: number;   // 任意字符串键，值都是 number
}

const 菜单: 价格表 = {
  美式: 22,
  拿铁: 25,
};

// ===== 示例 6 =====
type 咖啡 = {
  name: string;
  price: number;
};

// ===== 示例 7 =====
interface 咖啡 {
  name: string;
  price: number;
}

// 联合：A 或 B
type 状态 = "待接单" | "制作中" | "已完成";

// 交叉：A 且 B（把两个类型的字段合并）
type 具名咖啡 = 咖啡 & { 编号: number };

// ===== 示例 8 =====
interface 咖啡 {
  name: string;
}
interface 咖啡 {
  price: number;
}
// 等价于 { name: string; price: number; }

// ===== 示例 9 =====
interface 商品 {
  name: string;
  price: number;
  标签?: string;
}

interface 订单 {
  readonly id: string;
  商品列表: 商品[];
  总额: number;
}

function 打印订单(order: 订单): void {
  console.log(`订单 ${order.id}`);
  order.商品列表.forEach(item => {
    console.log(`  ${item.name}：${item.price}元`);
  });
  console.log(`合计：${order.总额}元`);
}

const 我的订单: 订单 = {
  id: "A001",
  商品列表: [
    { name: "美式", price: 22 },
    { name: "拿铁", price: 25, 标签: "热门" },
  ],
  总额: 47,
};

打印订单(我的订单);
