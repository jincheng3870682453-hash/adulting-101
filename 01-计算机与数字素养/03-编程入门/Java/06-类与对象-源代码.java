// 06-类与对象 —— 配套源代码
// 从同名 MD 章节提取，按出现顺序排列，每个示例可单独复制运行。
// 注意：标了 ❌ 或「错误示范」的片段故意展示坑，别直接运行。
// 
// ==============================================
// 示例 1（原语言：java）
// ==============================================
// 图纸：咖啡杯
class CoffeeCup {
    String 口味;
    double 容量;
}

public class Main {
    public static void main(String[] args) {
        // 按图纸造两个杯子
        CoffeeCup 杯1 = new CoffeeCup();
        杯1.口味 = "美式";
        杯1.容量 = 350;

        CoffeeCup 杯2 = new CoffeeCup();
        杯2.口味 = "拿铁";
        杯2.容量 = 500;

        System.out.println(杯1.口味 + " " + 杯2.口味);   // 美式 拿铁
    }
}

// ==============================================
// 示例 2（原语言：java）
// ==============================================
class CoffeeCup {
    String 口味;
    double 容量;

    // 方法：描述这个杯子
    public String 描述() {
        return 口味 + "，" + 容量 + "ml";
    }

    // 方法：改容量
    public void 换成大杯() {
        容量 = 500;
    }
}

public class Main {
    public static void main(String[] args) {
        CoffeeCup 杯 = new CoffeeCup();
        杯.口味 = "美式";
        杯.容量 = 350;

        System.out.println(杯.描述());   // 美式，350.0ml
        杯.换成大杯();
        System.out.println(杯.描述());   // 美式，500.0ml
    }
}

// ==============================================
// 示例 3（原语言：java）
// ==============================================
class Order {
    String 顾客;
    double 金额;
    boolean 已付款;

    public Order(String 顾客, double 金额) {   // 构造方法，下一章细讲
        this.顾客 = 顾客;
        this.金额 = 金额;
        this.已付款 = false;
    }

    public double 实付(double 折扣) {
        return 金额 * 折扣;
    }

    public void 标记已付款() {
        已付款 = true;
    }

    public String 描述() {
        return 顾客 + "，" + 金额 + "元，" + (已付款 ? "已付款" : "未付款");
    }
}

public class Main {
    public static void main(String[] args) {
        Order 单 = new Order("小明", 100);
        System.out.println(单.描述());
        System.out.println("折后：" + 单.实付(0.9));
        单.标记已付款();
        System.out.println(单.描述());
    }
}

// ==============================================
// 示例 4（原语言：java）
// ==============================================
Order a = new Order("小明", 100);
Order b = a;                      // b 和 a 指向同一个对象
b.金额 = 200;
System.out.println(a.金额);       // 200，a 也变了
