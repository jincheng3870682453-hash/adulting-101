// 03 流程控制：让程序会做决定 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
int 分数 = 85;
if (分数 >= 90) {
    System.out.println("优秀");
} else if (分数 >= 60) {
    System.out.println("及格");
} else {
    System.out.println("不及格");
}

// ===== 示例 2 =====
int 等级 = 2;
switch (等级) {
    case 1:
        System.out.println("普通会员");
        break;
    case 2:
        System.out.println("银卡会员");
        break;
    case 3:
        System.out.println("金卡会员");
        break;
    default:
        System.out.println("非会员");
}

// ===== 示例 3 =====
switch (等级) {
    case 1 -> System.out.println("普通会员");
    case 2 -> System.out.println("银卡会员");
    case 3 -> System.out.println("金卡会员");
    default -> System.out.println("非会员");
}

// ===== 示例 4 =====
String 咖啡 = "美式";
switch (咖啡) {
    case "美式" -> System.out.println(25);
    case "拿铁" -> System.out.println(28);
    default -> System.out.println(0);
}

// ===== 示例 5 =====
for (int i = 0; i < 5; i++) {
    System.out.println(i);
}

// ===== 示例 6 =====
String[] 咖啡单 = {"美式", "拿铁", "摩卡"};
for (String 咖啡 : 咖啡单) {
    System.out.println(咖啡);
}

// ===== 示例 7 =====
int 杯数 = 0;
while (杯数 < 3) {
    杯数++;
    System.out.println("第" + 杯数 + "杯");
}

// ===== 示例 8 =====
int 杯数 = 0;
do {
    杯数++;
    System.out.println("第" + 杯数 + "杯");
} while (杯数 < 3);

// ===== 示例 9 =====
for (int i = 1; i <= 10; i++) {
    if (i % 3 == 0) {
        continue;   // 跳过这次循环
    }
    if (i > 8) {
        break;      // 跳出整个循环
    }
    System.out.println(i);
}

// ===== 示例 10 =====
public class Bill {
    public static void main(String[] args) {
        double[] 价格 = {25, 28, 30, 22};
        double 总价 = 0;

        for (double 价 : 价格) {
            if (价 > 27) {
                System.out.println(价 + " 元偏贵，跳过");
                continue;
            }
            总价 += 价;
        }

        System.out.println("合计：" + 总价 + "元");

        if (总价 >= 50) {
            System.out.println("满 50 免配送费");
        } else {
            System.out.println("配送费 5 元");
        }
    }
}
