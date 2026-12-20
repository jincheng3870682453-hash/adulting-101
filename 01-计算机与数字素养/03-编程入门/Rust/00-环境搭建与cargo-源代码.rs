// 00 环境搭建与 cargo —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1（终端命令（PowerShell），非本语言代码，已注释） =====
// curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

// ===== 示例 2（终端命令（PowerShell），非本语言代码，已注释） =====
// > $env:RUSTUP_DIST_SERVER="https://mirrors.ustc.edu.cn/rust-static"
// > $env:RUSTUP_UPDATE_ROOT="https://mirrors.ustc.edu.cn/rust-static/rustup"
// > curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
// > 

// ===== 示例 3（终端命令（PowerShell），非本语言代码，已注释） =====
// rustc --version
// cargo --version

// ===== 示例 4（纯文本/输出示例，非本语言代码，已注释） =====
// rustc 1.85.1 (7f1d04c00 2025-06-04)
// cargo 1.85.1 (d73d2caf9 2025-03-31)

// ===== 示例 5（终端命令（PowerShell），非本语言代码，已注释） =====
// cargo new hello
// cd hello

// ===== 示例 6（纯文本/输出示例，非本语言代码，已注释） =====
// hello/
// ├── Cargo.toml      # 项目的"说明书"，记录项目名、版本、依赖
// ├── src/
// │   └── main.rs     # 程序入口，代码都写在这里
// └── .gitignore      # 告诉 git 忽略编译产物目录 target

// ===== 示例 7（终端命令（PowerShell），非本语言代码，已注释） =====
// cargo new hello --vcs none

// ===== 示例 8 =====
fn main() {
    println!("Hello, world!");
}

// ===== 示例 9（终端命令（PowerShell），非本语言代码，已注释） =====
// cargo run

// ===== 示例 10（纯文本/输出示例，非本语言代码，已注释） =====
//     Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.5s
//    Running `target\debug\hello.exe`
// Hello, world!

// ===== 示例 11（终端命令（PowerShell），非本语言代码，已注释） =====
// cargo build      # 只编译，生成 target/debug/hello.exe
// ./target/debug/hello.exe   # 自己执行这个文件

// ===== 示例 12（终端命令（PowerShell），非本语言代码，已注释） =====
// cargo build --release

// ===== 示例 13（纯文本/输出示例，非本语言代码，已注释） =====
// error[E0382]: borrow of moved value: `s`
//  --> src/main.rs:4:19
//    |
// 2  |     let s = String::from("我的咖啡");
//    |         --- `s` is not `Copy`, non-copyable
// 3  |     println!("第一行");
//    |
// 4  |     println!("{}", s);
//    |                  ^^^ `s` moved here
