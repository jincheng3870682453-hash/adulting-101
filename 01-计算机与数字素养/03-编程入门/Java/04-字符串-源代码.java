// 04 字符串：Java 里最常用的对象 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
String 咖啡 = "美式";
System.out.println(咖啡.length());   // 2

// ===== 示例 2 =====
String[] 数组 = {"a", "b"};
System.out.println(数组.length);     // 属性，无括号
System.out.println("abc".length());  // 方法，有括号

// ===== 示例 3 =====
String 文本 = "美式咖啡";
char 第一个 = 文本.charAt(0);      // '美'
int 位置 = 文本.indexOf("咖啡");   // 2
int 没有 = 文本.indexOf("茶");     // -1

// ===== 示例 4 =====
if (文本.indexOf("咖啡") != -1) {
    System.out.println("含咖啡");
}

// ===== 示例 5 =====
String 文本 = "美式咖啡拿铁";
System.out.println(文本.substring(2));     // 咖啡拿铁，从下标 2 到结尾
System.out.println(文本.substring(2, 4));  // 咖啡，从 2 到 4，含头不含尾

// ===== 示例 6 =====
String a = new String("美式");
String b = new String("美式");
System.out.println(a == b);        // false！
System.out.println(a.equals(b));   // true

// ===== 示例 7 =====
"美式".equals(用户输入)   // 推荐：即使用户输入是 null 也不崩
用户输入.equals("美式")   // 用户输入为 null 时抛 NullPointerException

// ===== 示例 8 =====
String s = "  Hello World  ";
System.out.println(s.trim());          // "Hello World"，去掉首尾空格
System.out.println(s.toLowerCase());   // 全小写
System.out.println(s.toUpperCase());   // 全大写
System.out.println(s.replace("World", "Java"));  // 替换

// ===== 示例 9（错误示范，已注释，别直接运行） =====
// s.trim();              // ❌ 白调用了，s 没变
// s = s.trim();          // ✅ 要把返回值接回来

// ===== 示例 10 =====
String 菜单 = "美式,拿铁,摩卡";
String[] 列表 = 菜单.split(",");   // 按逗号切成数组
for (String 咖啡 : 列表) {
    System.out.println(咖啡);
}

// ===== 示例 11 =====
String 合并 = String.join("-", 列表);   // "美式-拿铁-摩卡"

// ===== 示例 12 =====
StringBuilder sb = new StringBuilder();
for (int i = 0; i < 100; i++) {
    sb.append(i).append(",");
}
String 结果 = sb.toString();

// ===== 示例 13 =====
String 名 = "小明";
int 杯数 = 3;
System.out.printf("%s 点了 %d 杯%n", 名, 杯数);

// ===== 示例 14 =====
public class Menu {
    public static void main(String[] args) {
        String 输入 = "  美式,拿铁 ,摩卡  ";
        String 清理后 = 输入.trim();
        String[] 列表 = 清理后.split(",");

        for (String 咖啡 : 列表) {
            String 名字 = 咖啡.trim();
            if (名字.contains("美式")) {
                System.out.println(名字 + " → 经典款");
            } else {
                System.out.println(名字 + " → 特色款");
            }
        }
    }
}
