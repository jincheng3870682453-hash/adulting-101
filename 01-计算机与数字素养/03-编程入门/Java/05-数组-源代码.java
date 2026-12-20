// 05 数组：固定长度的集装箱 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
int[] 分数 = new int[3];           // 创建长度 3 的数组，默认全是 0
分数[0] = 90;
分数[1] = 85;

int[] 分数2 = {90, 85, 77};        // 直接给初始值，长度自动是 3

int[] 分数3 = new int[]{90, 85, 77};  // 完整写法，效果同上

// ===== 示例 2 =====
int[] 分数 = {90, 85, 77};
System.out.println(分数.length);   // 3，属性，不带括号！

// ===== 示例 3 =====
int[] 分数 = {90, 85, 77};

// 写法 1：普通 for，要下标时用
for (int i = 0; i < 分数.length; i++) {
    System.out.println("第" + (i+1) + "个：" + 分数[i]);
}

// 写法 2：增强 for，只要元素时用
for (int 分 : 分数) {
    System.out.println(分);
}

// ===== 示例 4（错误示范，已注释，别直接运行） =====
// int[] 分数 = {90, 85, 77};
// System.out.println(分数[3]);   // ❌ 越界！长度 3，下标只有 0/1/2

// ===== 示例 5 =====
int[][] 表格 = {
    {1, 2, 3},
    {4, 5, 6}
};
System.out.println(表格[0][1]);   // 2，第 0 行第 1 列
System.out.println(表格.length);      // 2，行数
System.out.println(表格[0].length);   // 3，第 0 行的列数

// ===== 示例 6 =====
import java.util.ArrayList;

ArrayList<String> 咖啡单 = new ArrayList<>();
咖啡单.add("美式");        // 随便加，不用管长度
咖啡单.add("拿铁");
System.out.println(咖啡单.size());   // 2，注意是 size() 不是 length

// ===== 示例 7 =====
public class Score {
    public static void main(String[] args) {
        int[] 分数 = {85, 92, 78, 95, 60};
        int 最高 = 分数[0];
        int 最低 = 分数[0];
        int 总和 = 0;

        for (int 分 : 分数) {
            if (分 > 最高) 最高 = 分;
            if (分 < 最低) 最低 = 分;
            总和 += 分;
        }

        System.out.println("最高：" + 最高);
        System.out.println("最低：" + 最低);
        System.out.println("平均：" + (总和 / 分数.length));
    }
}
