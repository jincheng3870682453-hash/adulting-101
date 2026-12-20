// 01 第一个程序：跟 Java 的仪式感和解 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
public class Hello {
    public static void main(String[] args) {
        System.out.println("你好，咖啡店！");
    }
}

// ===== 示例 2 =====
public class Hello {
    public static void main(String[] args) {
        String 顾客 = "小明";
        int 杯数 = 3;
        double 单价 = 25.5;
        System.out.println(顾客 + "点了" + 杯数 + "杯，共" + (杯数 * 单价) + "元");
    }
}

// ===== 示例 3 =====
// 单行注释

/*
多行注释
*/

/**
 * 文档注释：写在类或方法前面，能生成 API 文档
 */

// ===== 示例 4（错误示范，已注释，别直接运行） =====
// System.out.println("hi")   // ❌ 报错：';' expected
// System.out.println("hi");  // ✅

// ===== 示例 5（纯文本/输出示例，非本语言代码，已注释） =====
// javac Hello.java     # 生成 Hello.class
// java Hello           # 运行，不带后缀
