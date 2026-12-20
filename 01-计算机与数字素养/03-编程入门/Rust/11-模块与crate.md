# 11 模块与 crate

代码一多就容易乱，Rust 用「模块（module）」组织代码、用「crate」划分项目。这一章讲 `mod`、`use`、`pub`，以及 crate 的两种形态：二进制（可执行文件）和库（被别人引用的包）。

## mod：声明模块

```rust
mod 厨房 {
    pub fn 冲咖啡() {
        println!("冲好一杯咖啡");
    }

    pub fn 烧水() {
        println!("烧水...");
    }
}

fn main() {
    厨房::冲咖啡();   // 用 :: 访问模块里的东西
}
```

模块默认是私有的，外面访问不到。模块可以嵌套：

```rust
mod 菜单 {
    pub mod 咖啡类 {
        pub fn 美式() { println!("美式"); }
    }
}

fn main() {
    菜单::咖啡类::美式();
}
```

## pub：公开与私有

```rust
mod 库存 {
    pub fn 查库存(名称: &str) -> u32 { 5 }   // 公开

    fn 内部逻辑() {  // 私有，外面看不到
        println!("私有函数");
    }

    pub struct 咖啡杯;   // 公开类型
    struct 内部结构;     // 私有类型
}

fn main() {
    库存::查库存("美式");
    let _ = 库存::咖啡杯;   // 单元结构体只是占位，不能直接 println!
}
```

规则：**函数、struct、enum 加 `pub` 才能被外部使用**；模块内的私有项外部一律看不见。

## use：导入简化书写

```rust
mod 库存 {
    pub fn 查库存(名称: &str) -> u32 { 5 }
    pub struct 咖啡杯;
}

use std::io;
use 库存::{查库存, 咖啡杯};   // 一次导入多个

fn main() {
    查库存("美式");
    let _ = 咖啡杯;
    let mut 输入 = String::new();
    io::stdin().read_line(&mut 输入).unwrap();
}
```

`use 路径::{名称1, 名称2};` 批量导入，`use 路径::*;` 通配导入（少用，容易遮蔽）。

## crate：项目的基本单位

一个 `cargo init` 的项目就是一个 crate：

```
咖啡屋/
├── Cargo.toml
└── src/
    └── main.rs      ← 二进制 crate 的入口
```

- **二进制 crate**：入口是 `main.rs`，编译出可执行文件；
- **库 crate**：把 `main.rs` 换成 `lib.rs`，编译出 `.rlib`/`.so`，被别人 `use`。

```rust
// lib.rs —— 库 crate 的入口
pub mod 咖啡机 {
    pub fn 冲一杯() { println!("一杯咖啡"); }
}
```

## 测试模块

Rust 支持在代码里直接写测试，测试放在 `#[cfg(test)]` 模块里：

```rust
pub fn 加(a: i32, b: i32) -> i32 { a + b }

#[cfg(test)]
mod 测试 {
    use super::*;   // 导入上级模块的东西

    #[test]
    fn 加法对() {
        assert_eq!(加(1, 2), 3);
        assert_eq!(加(-1, 1), 0);
    }
}
```

运行 `cargo test`，输出 `test 加法对 ... ok`。`assert_eq!` 比较相等，`assert!` 检查条件。

## 模块的「坑」

- 模块默认私有，忘了 `pub` 外面就报「函数是私有的」；
- `use` 导入的是路径不是复制，`use 库存::查库存;` 后可以直接写 `查库存`，但导入名冲突时要重命名 `use 库存::查库存 as 查询;`；
- 测试模块 `#[cfg(test)]` 只在 `cargo test` 时编译，正式构建不包含它；
- 库 crate 的 `lib.rs` 里顶层写 `fn main()` 会报错，库 crate 只能定义 `pub mod`、`pub fn` 等给外面用。

## 小结

| 概念 | 写法 | 说明 |
|------|------|------|
| 模块 | `mod 名字 { ... }` | 代码分组 |
| 访问 | `模块::项目` | `::` 分隔 |
| 公开 | `pub fn/struct/enum` | 外部可见 |
| 导入 | `use 路径::{A, B};` | 简化书写 |
| crate | `main.rs` / `lib.rs` | 二进制 / 库 |
| 测试 | `#[cfg(test)] mod 测试` | `cargo test` |

## 练习题

1. 创建 `mod 咖啡清单 { pub fn 列出() { ... } }`，在 `main.rs` 里调用。
2. 给第 1 题的模块加一个私有函数 `内部统计()`，试试外面调用为什么报错。
3. 写一个 `#[cfg(test)] mod 测试`，测试你第 10 章写的 `取最大` 函数。
4. 把 `use 库存::{查库存, 咖啡杯};` 改成只导入 `查库存 as 查询;`，演示重命名。
5. 思考题：模块、crate、包（package）三者的关系是什么？（提示：一个 package 可以包含一个 bin + 一个 lib，或多个模块）