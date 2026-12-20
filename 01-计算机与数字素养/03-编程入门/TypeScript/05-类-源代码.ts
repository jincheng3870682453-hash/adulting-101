// 05 类 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
class 咖啡 {
  name: string;
  price: number;

  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }

  介绍(): string {
    return `${this.name}：${this.price}元`;
  }
}

const 拿铁 = new 咖啡("拿铁", 25);
console.log(拿铁.介绍());

// ===== 示例 2（错误示范，已注释，别直接运行） =====
// class 订单 {
//   public id: string;         // 公开，默认就是 public
//   private 密码: string;      // 私有，只有类内部能用
//   protected 创建时间: Date;  // 受保护，类和子类能用
//
//   constructor(id: string) {
//     this.id = id;
//     this.密码 = "secret";
//     this.创建时间 = new Date();
//   }
// }
//
// const o = new 订单("A001");
// console.log(o.id);     // ✅
// // console.log(o.密码); // ❌ 报错，private 外部访问不到

// ===== 示例 3（错误示范，已注释，别直接运行） =====
// class 咖啡 {
//   readonly id: string;   // 只能在声明或构造函数里赋值
//   price: number;
//
//   constructor(id: string, price: number) {
//     this.id = id;         // ✅ 构造函数里能赋值
//     this.price = price;
//   }
//
//   改价(p: number): void {
//     this.price = p;
//     // this.id = "新";    // ❌ 报错，id 只读
//   }
// }

// ===== 示例 4 =====
class 咖啡 {
  constructor(
    public name: string,
    public price: number,
    private 成本: number,
  ) {}

  利润(): number {
    return this.price - this.成本;
  }
}

// ===== 示例 5 =====
class 咖啡 {
  name: string;
  price: number;
  private 成本: number;
  constructor(name: string, price: number, 成本: number) {
    this.name = name;
    this.price = price;
    this.成本 = 成本;
  }
  // ...
}

// ===== 示例 6 =====
class 饮品 {
  constructor(public name: string) {}

  介绍(): string {
    return `一杯${this.name}`;
  }
}

class 咖啡 extends 饮品 {
  constructor(name: string, public 温度: string) {
    super(name);   // 调用父类构造函数
  }

  override 介绍(): string {   // override 明确表示覆盖父类方法
    return `${super.介绍()}（${this.温度}）`;
  }
}

// ===== 示例 7（错误示范，已注释，别直接运行） =====
// abstract class 饮品 {
//   constructor(public name: string) {}
//
//   abstract 制作(): string;   // 抽象方法：只有签名，子类必须实现
//
//   介绍(): string {
//     return `一杯${this.name}`;
//   }
// }
//
// class 咖啡 extends 饮品 {
//   制作(): string {
//     return "萃取浓缩";
//   }
// }
//
// // const d = new 饮品("x");  // ❌ 报错，抽象类不能实例化
// const c = new 咖啡("美式");

// ===== 示例 8 =====
interface 可打印 {
  打印(): string;
}

class 订单 implements 可打印 {
  constructor(public id: string) {}
  打印(): string {
    return `订单${this.id}`;
  }
}
