// 08 Trait（特征） —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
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

// ===== 示例 2 =====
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

// ===== 示例 3 =====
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

// ===== 示例 4 =====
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

// ===== 示例 5 =====
#[derive(Debug, Clone, PartialEq)]
struct 咖啡杯 {
    容量: f64,
}

fn main() {
    let a = 咖啡杯 { 容量: 350.0 };
    let b = a.clone();
    println!("{:?} == {:?}", a, b);  // true
}
