// 09 错误处理 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
enum Result<T, E> {
    Ok(T),    // 成功，带值
    Err(E),   // 失败，带错误类型
}

// ===== 示例 2 =====
fn main() {
    match std::fs::read_to_string("menu.txt") {
        Ok(内容)   => println!("读到了 {} 字", 内容.len()),
        Err(错误)  => println!("读取失败：{}", 错误),
    }
}

// ===== 示例 3 =====
fn 读菜单() -> Result<String, std::io::Error> {
    let 内容 = std::fs::read_to_string("menu.txt")?;   // 失败就返回 Err
    Ok(内容)
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let 菜单 = 读菜单()?;
    println!("{}", 菜单);
    Ok(())
}

// ===== 示例 4 =====
fn main() {
    let 值 = std::fs::read_to_string("menu.txt").unwrap();  // 失败直接 panic
    println!("{}", 值);
}

// ===== 示例 5 =====
let 值 = std::fs::read_to_string("menu.txt")
    .expect("菜单文件必须存在");

// ===== 示例 6 =====
fn 平均(数字: &[i32]) -> i32 {
    数字.iter().sum::<i32>() / 数字.len() as i32
}

fn main() {
    panic!("配置错误");        // 直接终止
    // let 平均 = 平均(&[]);  // 除以零 → panic
}

// ===== 示例 7 =====
struct 库存错误 {
    原因: String,
}

impl std::fmt::Display for 库存错误 {
    fn fmt(&self, f: &mut std::fmt::Formatter) -> std::fmt::Result {
        write!(f, "库存不足：{}", self.原因)
    }
}

impl std::fmt::Debug for 库存错误 {
    fn fmt(&self, f: &mut std::fmt::Formatter) -> std::fmt::Result {
        write!(f, "库存错误({})", self.原因)
    }
}

fn 下单(数量: u32, 库存: u32) -> Result<(), 库存错误> {
    if 数量 > 库存 {
        return Err(库存错误 { 原因: "不够".to_string() });
    }
    Ok(())
}

fn main() {
    match 下单(5, 3) {
        Ok(())     => println!("下单成功"),
        Err(错误)  => println!("{}", 错误),  // 库存不足：不够
    }
}
