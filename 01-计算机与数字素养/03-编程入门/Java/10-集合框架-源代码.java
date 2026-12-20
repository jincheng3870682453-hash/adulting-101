// 10 集合框架：装一批数据的正确姿势 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1（纯文本/输出示例，非本语言代码，已注释） =====
// Collection（单列集合）
// ├── List —— 有序、可重复、有下标
// │   ├── ArrayList   ← 最常用，查快改慢
// │   └── LinkedList  ← 增删快，查慢
// └── Set —— 无序、不重复
//     └── HashSet     ← 最常用，去重、查找快
//
// Map（双列集合，键值对）
// └── HashMap         ← 最常用

// ===== 示例 2 =====
import java.util.ArrayList;

ArrayList<String> 咖啡单 = new ArrayList<>();
咖啡单.add("美式");          // 加元素
咖啡单.add("拿铁");
咖啡单.add("美式");          // 允许重复

System.out.println(咖啡单.size());      // 3，大小（不是 length）
System.out.println(咖啡单.get(0));      // 美式，取第 0 个
咖啡单.set(1, "摩卡");                  // 改第 1 个
咖啡单.remove(0);                      // 删第 0 个
System.out.println(咖啡单);             // [摩卡, 美式]

// ===== 示例 3 =====
for (String 咖啡 : 咖啡单) {   // 增强 for，最常用
    System.out.println(咖啡);
}

// ===== 示例 4 =====
import java.util.HashSet;

HashSet<String> 标签 = new HashSet<>();
标签.add("咖啡");
标签.add("甜品");
标签.add("咖啡");            // 重复的加不进去

System.out.println(标签);        // [咖啡, 甜品]，顺序不保证
System.out.println(标签.size()); // 2
System.out.println(标签.contains("咖啡"));  // true，查找很快

// ===== 示例 5 =====
ArrayList<String> 有重复 = new ArrayList<>();
// ... 加了一堆元素
HashSet<String> 去重后 = new HashSet<>(有重复);

// ===== 示例 6 =====
import java.util.HashMap;

HashMap<String, Double> 价目表 = new HashMap<>();
价目表.put("美式", 25.0);      // 存键值对
价目表.put("拿铁", 28.0);

System.out.println(价目表.get("美式"));         // 25.0
System.out.println(价目表.containsKey("摩卡")); // false
价目表.remove("拿铁");                          // 按 key 删

for (String 名字 : 价目表.keySet()) {            // 遍历 key
    System.out.println(名字 + " " + 价目表.get(名字));
}

// ===== 示例 7 =====
for (var 条目 : 价目表.entrySet()) {
    System.out.println(条目.getKey() + " → " + 条目.getValue());
}

// ===== 示例 8 =====
import java.util.*;

public class Shop {
    public static void main(String[] args) {
        // 订单用 ArrayList
        ArrayList<String> 订单 = new ArrayList<>();
        订单.add("美式");
        订单.add("拿铁");
        订单.add("美式");

        // 统计数量用 HashMap
        HashMap<String, Integer> 计数 = new HashMap<>();
        for (String 咖啡 : 订单) {
            计数.put(咖啡, 计数.getOrDefault(咖啡, 0) + 1);
        }

        // 打印结果
        for (var 条目 : 计数.entrySet()) {
            System.out.println(条目.getKey() + " × " + 条目.getValue());
        }

        // 去重看看有几种
        HashSet<String> 种类 = new HashSet<>(订单);
        System.out.println("共 " + 种类.size() + " 种咖啡");
    }
}
