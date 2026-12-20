# 00 环境搭建与 cargo

学 Rust 的第一道坎往往不是语言本身，而是装环境。这一章把安装这件事掰开揉碎讲，你照着一步步操作就行，中间任何一步卡住了都可以回头对照。

## rustup 是什么

Rust 官方的安装与版本管理工具就叫 rustup。它干两件事：

1. 帮你把 Rust 编译器（rustc）和包管理工具（cargo）装到电脑上；
2. 以后你能用它随时切换 Rust 版本、更新工具链。

Windows 上，打开 PowerShell 或 CMD，执行：

```powershell
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

或者更常见、更推荐的方式——直接访问 https://rustup.rs/ 下载 `rustup-init.exe`，双击运行，一路默认下一步即可。

装的过程中会问你一个问题，类似：

> Configure environment variables?
> 1 (default) — 是的，帮我配置环境变量

选 1 就行。它会把 cargo、rustc 加进你的 PATH，以后你在终端里随时能敲 `cargo`。

**装完必须重启一下终端**（旧的 PowerShell 窗口不认新的环境变量，这是新手最常踩的坑之一）。

> 国内网络装不动官方源的话，可以用中科大镜像：
> ```powershell
> $env:RUSTUP_DIST_SERVER="https://mirrors.ustc.edu.cn/rust-static"
> $env:RUSTUP_UPDATE_ROOT="https://mirrors.ustc.edu.cn/rust-static/rustup"
> curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
> ```
> 依赖（crates.io）下载慢，也配镜像，后面第 09 章会讲怎么配。

装好后，打开一个新终端，输入：

```powershell
rustc --version
cargo --version
```

能看到类似这样的输出就成功了：

```
rustc 1.85.1 (7f1d04c00 2025-06-04)
cargo 1.85.1 (d73d2caf9 2025-03-31)
```

版本号会因时间不同而变化，只要不是「无法找到命令」之类的报错，就算装好了。

## cargo 是什么

cargo 是 Rust 自带的「项目管理 + 包管理」工具，干的事大致有：

- 新建项目骨架（`cargo new`）
- 编译、运行（`cargo build`、`cargo run`）
- 管理依赖库（`cargo add`）
- 跑测试（`cargo test`）
- 发布代码（`cargo publish`，暂时用不上）

你可以把 cargo 理解成 Rust 世界的 npm 或 pip：帮你自动下依赖、自动编译、把整个项目的构建流程打包成一条命令。

## 建第一个项目：cargo new

在你想放代码的地方（比如 `D:\code`）打开终端：

```powershell
cargo new hello
cd hello
```

`cargo new` 会在当前目录下生成一个这样的项目结构：

```
hello/
├── Cargo.toml      # 项目的"说明书"，记录项目名、版本、依赖
├── src/
│   └── main.rs     # 程序入口，代码都写在这里
└── .gitignore      # 告诉 git 忽略编译产物目录 target
```

顺便说，`cargo new` 默认会初始化一个 git 仓库（方便以后回滚代码）。如果你不想要 git，加 `--vcs none`：

```powershell
cargo new hello --vcs none
```

打开 `src/main.rs`，里面已经写好了：

```rust
fn main() {
    println!("Hello, world!");
}
```

这就是你的第一个程序。它的作用很简单：在屏幕上打印一行 `Hello, world!`。

## 编译、运行

在项目根目录（`hello/` 文件夹里）执行：

```powershell
cargo run
```

cargo 会自动完成两件事：先把 `main.rs` 编译成可执行文件，再立刻运行它。你会看到：

```
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.5s
   Running `target\debug\hello.exe`
Hello, world!
```

第一行是 cargo 的状态提示（它在编译，编译产物存在 `target/` 目录里），最后一行是程序的输出。

编译和运行也可以拆开：

```powershell
cargo build      # 只编译，生成 target/debug/hello.exe
./target/debug/hello.exe   # 自己执行这个文件
```

平时开发就无脑用 `cargo run`，省事。

想编译出正式发布的版本（运行更快、产物更小），用 release 模式：

```powershell
cargo build --release
```

产物在 `target/release/` 下。注意：release 版本没有调试信息，程序崩溃时看到的报错位置比较难猜，学习阶段用 debug 版本就行。

## 常用命令速查

| 命令 | 作用 |
|------|------|
| `cargo new 项目名` | 新建项目 |
| `cargo run` | 编译并运行 |
| `cargo build` | 只编译（debug 版） |
| `cargo check` | 只做类型检查，不真正生成可执行文件，速度最快 |
| `cargo test` | 跑测试 |
| `cargo add 库名` | 往 Cargo.toml 里加依赖 |
| `cargo update` | 更新依赖版本 |
| `cargo clean` | 清掉 target 目录（依赖全编译时用，比较费时间） |

`cargo check` 值得单独提一句：它比 `cargo build` 快得多，但能提前告诉你代码有没有写错。写代码时多敲这个命令，省时间。

## 编辑器：rust-analyzer

光有编译器不够，你还需要一个趁手的编辑器写代码。推荐 VS Code（免费），然后装扩展：

1. 打开 VS Code，左侧扩展栏搜索 `rust-analyzer`，安装；
2. 同时推荐装 `even better TOML`（编辑 Cargo.toml 时语法高亮）和 `crates.io`（一键添加依赖）。

装好 rust-analyzer 后，它会自动分析整个项目，提供：

- 代码补全（按 Ctrl+I 或点灯泡图标）
- 跳转到定义（Ctrl+点击函数名）
- 实时错误提示（写错了马上红波浪线，不用等 cargo build 才发现）
- 重构（比如批量重命名变量）

VS Code 也可以装 Rust 官方扩展，两者配合没问题；如果装了两个，注意别在设置里让两个语言服务器打架（一般 rust-analyzer 优先即可）。

不想用 VS Code 的话，IntelliJ IDEA 配 IntelliJ Rust 插件、Neovim 配 rust-analyzer 都是常见选择。新手用 VS Code 最省事。

## 编译报错怎么看

第一次写 Rust 代码，你几乎一定会撞上编译器报错。Rust 的编译器（叫 rustc）非常啰嗦，它会把问题、原因、建议全都讲给你听。看报错的基本方法：

**第一步：看错误摘要。** 报错末尾通常有一行 `error: 描述`，比如：

```
error[E0382]: borrow of moved value: `s`
 --> src/main.rs:4:19
   |
2  |     let s = String::from("我的咖啡");
   |         --- `s` is not `Copy`, non-copyable
3  |     println!("第一行");
   |
4  |     println!("{}", s);
   |                  ^^^ `s` moved here
```

从下往上读：最后一行 `^` 指向出错的位置，上面 `help` 或 `note` 给你解释原因，`-->` 后面是文件名和行号。

**第二步：看 `-->` 后面的文件行号。** 找到源码里那一行，对照错误信息改。

**第三步：读 `note` 和 `help`。** Rust 报错经常附赠「建议的修改方法」，照着抄基本都对。比如 `borrow of moved value` 的 help 会告诉你「考虑克隆一份」，也就是加 `.clone()`。

**一个真实的坑：** 报错信息里的 `error[E0308]: mismatched types` 意思是「类型不匹配」，比如你写了 `let age = 18;` 后面又 `println!("年龄：{}", age)` 倒是没问题，但如果你写 `let age = 18; age = 19;` 就会报「不能修改不可变的值」，提示你需要 `let mut age`。遇到不认识的错误码（E0382、E0308、E0599 之类），直接在搜索引擎或 ChatGPT 里搜这个码，比干瞪眼强得多。

Rust 报错多不是坏事。它宁可在你编译时就把所有隐患指出来，也不让你带着 bug 上线。等你习惯了，会觉得它是个好老师——只是刚开始会有点烦，正常。

## 今天的目标

- rustup 装好，`rustc --version` 能输出版本号
- `cargo new hello` 建项目成功
- `cargo run` 能打出 `Hello, world!`
- VS Code + rust-analyzer 装好，代码有补全和错误提示

环境搞定，下一站就是正儿八经写代码了。

## 练习题

1. 打开 `hello/src/main.rs`，在 `println!` 下面加一行 `println!("你好，Rust!");`，保存后用 `cargo run` 验证输出。
2. 用 `cargo check` 和 `cargo build` 分别跑一遍，对比一下两者的输出差异（提示：看耗时和是否生成 exe 文件）。
3. 故意在 main 函数里写一个语法错误（比如少写一个分号），观察 `cargo run` 的报错信息，再改回来。
4. 在项目根目录执行 `cargo clean`，然后再 `cargo run`，体会一下第一次编译要等多久。
5. 思考题：`target/` 目录里的文件是什么？为什么 `.gitignore` 里会忽略它？（提示：编译产物，没必要存进 git）