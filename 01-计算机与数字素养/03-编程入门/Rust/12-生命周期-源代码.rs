// 12 生命周期 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1（错误示范，已注释，别直接运行） =====
// fn 危险() -> &str {
//     let 咖啡名 = String::from("拿铁");
//     &咖啡名                 // ❌ 编译报错
// }

// ===== 示例 2（纯文本/输出示例，非本语言代码，已注释） =====
// error[E0106]: missing lifetime specifier
// help: ... this function's return type contains a borrowed value,
// but there is no value for it to be borrowed from

// ===== 示例 3 =====
fn 看一眼(s: &str) -> &str {
    s   // 返回的引用来自参数，和参数一样长寿
}

fn main() {
    let 咖啡名 = String::from("拿铁");
    let 结果 = 看一眼(&咖啡名);
    println!("{}", 结果);   // ✅
}

// ===== 示例 4（错误示范，已注释，别直接运行） =====
// fn 更长(a: &str, b: &str) -> &str {
//     if a.len() > b.len() { a } else { b }
//     // ❌ 编译报错：返回的是 a 还是 b？编译器不敢猜
// }

// ===== 示例 5 =====
fn 更长<'a>(a: &'a str, b: &'a str) -> &str {
    if a.len() > b.len() { a } else { b }
}

// ===== 示例 6 =====
fn 更长<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() > b.len() { a } else { b }
}

// ===== 示例 7 =====
// 规则 2：只有一个输入引用，输出自动用它 → 不用标注
fn 首字符(s: &str) -> &str { &s[0..1] }

// 规则 3：方法有 &self，输出自动用 self 的 → 不用标注
struct 菜单 {
    招牌: String,
}
impl 菜单 {
    fn 招牌名(&self) -> &str { &self.招牌 }
}

// 多个输入、无 self → 必须标注
fn 更长<'a>(a: &'a str, b: &'a str) -> &'a str { /* ... */ }

// ===== 示例 8 =====
struct 订单<'a> {
    备注: &'a str,        // 订单不能比备注活得更久
    金额: f64,            // 拥有所有权，不需要标注
}

fn main() {
    let 文字 = String::from("加冰");
    let 单 = 订单 { 备注: &文字, 金额: 25.0 };
    println!("{}：{}", 单.备注, 单.金额);
}

// ===== 示例 9 =====
let 单: 订单<'_> = 订单 { 备注: &文字, 金额: 25.0 };  // '_ 让编译器推断

// ===== 示例 10 =====
let 名字: &'static str = "拿铁";   // 字面量存在程序的静态区，活整个程序

// ===== 示例 11 =====
// 用引用 + 生命周期
struct 订单<'a> {
    备注: &'a str,
}

// 用所有权，不需要生命周期
struct 订单 {
    备注: String,
}

// ===== 示例 12 =====
fn 更长的内容(a: &str, b: &str) -> &str {
    if a.len() > b.len() { a } else { b }
}

// ===== 示例 13 =====
fn 返回引用() -> &'static str {
    let s = String::from("局部");
    &s
}
