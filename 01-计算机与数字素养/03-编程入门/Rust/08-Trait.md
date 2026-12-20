# 08 Trait（特征）

这一章讲 trait：**给类型定义「能做什么」的契约**。实现 trait 的类型必须提供对应行为，编译器负责检查。这是 Rust 抽象能力的核心，也是「鸭子类型」的安全版。

## 声明 trait

```rust
trait 可冲煮 {
    fn 冲煮(&self) -> String;
}

struct 意式机;
struct 手冲壶;

impl 可冲煮 for 意式机 {
    fn 冲煮(&self) -> String {
        String::from("高压萃取，浓缩咖啡一杯")
    }
}

impl 可冲煮 for 手冲壶 {
    fn 冲煮(&self) -> String {
        String::from("手冲慢滤，风味咖啡一杯")
    }
}

fn main() {
    let 机器 = 意式机;
    println!("{}", 机器.冲煮());   // 高压萃取，浓缩咖啡一杯
}
```

trait 只声明方法签名（`fn 名字(参数) -> 返回`），实现写在 `impl trait for 类型` 里。

## 多个类型实现同一个 trait

```rust
trait 可冲煮 {
    fn 冲煮(&self) -> String;
}

struct 意式机;
struct 手冲壶;
struct 胶囊机;

impl 可冲煮 for 意式机 {
    fn 冲煮(&self) -> String { String::from("浓缩咖啡") }
}

impl 可冲煮 for 手冲壶 {
    fn 冲煮(&self) -> String { String::from("手冲咖啡") }
}

impl 可冲煮 for 胶囊机 {
    fn 冲煮(&self) -> String { String::from("胶囊咖啡") }
}

fn 做一杯(机器: &impl 可冲煮) {
    println!("{}", 机器.冲煮());
}

fn main() {
    做一杯(&意式机);   // 浓缩咖啡
    做一杯(&手冲壶);   // 手冲咖啡
    做一杯(&胶囊机);   // 胶囊咖啡
}
```

`impl trait` 是「泛型参数约束」：只要类型实现了 trait，就能传进来。

## 默认实现

trait 可以给方法提供默认实现，实现者可以覆盖：

```rust
trait 会员权益 {
    fn 折扣(&self) -> f64 {
        0.95   // 默认 95 折
    }

    fn 等级描述(&self) -> String {
        String::from("普通会员")
    }
}

struct 普通会员;

impl 会员权益 for 普通会员 {
    // 只覆盖折扣，等级描述用默认
    fn 折扣(&self) -> f64 { 0.8 }
}

fn main() {
    let m = 普通会员;
    println!("折扣：{}，{}", m.折扣(), m.等级描述());
}
```

## trait 可以作为类型：动态分发

```rust
trait 可冲煮 {
    fn 冲煮(&self) -> String;
}

struct 意式机;

impl 可冲煮 for 意式机 {
    fn 冲煮(&self) -> String { String::from("浓缩咖啡") }
}

fn main() {
    let 机器: Box<dyn 可冲煮> = Box::new(意式机);
    println!("{}", 机器.冲煮());   // 浓缩咖啡
}
```

`dyn trait` 是「运行时决定调哪个实现」（动态分发），`Box<dyn 可冲煮>` 把实现者装进盒子里。和 `impl trait`（编译期单态化）相比，动态分发更灵活但稍慢。

## 常用内置 trait

标准库已经定义了一批常见 trait：

| trait | 作用 |
|-------|------|
| `Clone` | 可克隆（`clone()`） |
| `Copy` | 可复制（值语义，第 04 章） |
| `Drop` | 离开作用域时执行清理 |
| `Debug` | 可 `println!("{:?}")` |
| `Display` | 可 `println!("{}", ...)` |
| `Eq` / `PartialEq` | 可比较 `==` |
| `Ord` | 可排序 |
| `Default` | 有默认值 `Default::default()` |
| `Iterator` | 实现了迭代器协议 |

```rust
#[derive(Debug, Clone, PartialEq)]
struct 咖啡杯 {
    容量: f64,
}

fn main() {
    let a = 咖啡杯 { 容量: 350.0 };
    let b = a.clone();
    println!("{:?} == {:?}", a, b);  // true
}
```

`#[derive(...)]` 自动实现常用 trait，不用手写。

## 小结

| 概念 | 写法 | 说明 |
|------|------|------|
| 声明 | `trait T { fn f(&self); }` | 契约 |
| 实现 | `impl T for 类型 { ... }` | 提供行为 |
| 默认实现 | trait 里写 `{ ... }` | 可覆盖 |
| 泛型约束 | `fn f(x: &impl T)` | 编译期分发 |
| 动态分发 | `Box<dyn T>` | 运行时分发 |
| 自动派生 | `#[derive(Debug, Clone)]` | 内置 trait |

trait 的「坑」：

- 实现 trait 时方法签名必须和声明完全一致（参数、返回类型），编译器会拦；
- `impl trait` 不能写两个不同的类型（一个函数只能约束一个具体类型），要两个类型就用泛型 `<T: 可冲煮>`；
- `Box<dyn trait>` 需要 `Box` 或引用包裹，不能直接返回 `dyn trait`（大小未知）。

## 练习题

1. 定义 trait `可加热 { fn 加热(&self, 度: f64) -> String; }`，为 `美式`、`拿铁` 各实现一个。
2. 写一个函数 `冲一杯(机器: &impl 可加热)`，传入任意实现者。
3. 给 trait `可冲煮` 加默认方法 `名称(&self) -> String`，返回 `"未知咖啡机"`；实现 `意式机` 覆盖它返回 `"意式机"`。
4. 用 `#[derive(Debug)]` 让自定义 struct 能用 `{:?}` 打印。
5. 思考题：`impl trait` 和 `Box<dyn trait>` 各适合什么场景？（提示：编译期性能 vs 运行时灵活）