// 07-构造封装与static —— 配套源代码
// 从同名 MD 章节提取，按出现顺序排列，每个示例可单独复制运行。
// 注意：标了 ❌ 或「错误示范」的片段故意展示坑，别直接运行。
// 
// ==============================================
// 示例 1（原语言：java）
// ==============================================
class Drink {
    String 名字;
    double 价格;

    // 构造方法：名字和类名一样，没有返回类型
    public Drink(String 名字, double 价格) {
        this.名字 = 名字;
        this.价格 = 价格;
    }
}

public class Main {
    public static void main(String[] args) {
        Drink 咖啡 = new Drink("美式", 25);   // new 时调用构造方法
        System.out.println(咖啡.名字 + 咖啡.价格);
    }
}

// ==============================================
// 示例 2（原语言：java）
// ==============================================
class Drink {
    String 名字;
    double 价格;

    public Drink() {                       // 无参版本
        this("未知", 0);
    }

    public Drink(String 名字, double 价格) { // 两参版本
        this.名字 = 名字;
        this.价格 = 价格;
    }
}

// ==============================================
// 示例 3（原语言：java）
// ==============================================
class Drink {
    private String 名字;       // private：只有类内部能访问
    private double 价格;

    public Drink(String 名字, double 价格) {
        this.名字 = 名字;
        set价格(价格);
    }

    // getter：读
    public String get名字() {
        return 名字;
    }

    public double get价格() {
        return 价格;
    }

    // setter：写，里面能做校验
    public void set价格(double 价格) {
        if (价格 < 0) {
            throw new IllegalArgumentException("价格不能为负");
        }
        this.价格 = 价格;
    }
}

public class Main {
    public static void main(String[] args) {
        Drink 咖啡 = new Drink("美式", 25);
        System.out.println(咖啡.get价格());   // 25，通过方法读
        咖啡.set价格(28);                      // 通过方法改，会校验
    }
}

// ==============================================
// 示例 4（原语言：java）
// ==============================================
class Drink {
    static int 总杯数 = 0;   // static：所有对象共享一个计数器

    String 名字;

    public Drink(String 名字) {
        this.名字 = 名字;
        总杯数++;             // 每造一个对象，计数加一
    }
}

public class Main {
    public static void main(String[] args) {
        new Drink("美式");
        new Drink("拿铁");
        System.out.println(Drink.总杯数);   // 2，通过类名访问
    }
}

// ==============================================
// 示例 5（原语言：java）
// ==============================================
class Mathutil {
    public static double 打折(double 价格, double 折扣) {
        return 价格 * 折扣;
    }
}

// 用：Mathutil.打折(100, 0.9)，不用 new

// ==============================================
// 示例 6（原语言：java）
// ==============================================
class Member {
    private String 名字;
    private int 等级;
    private static int 总人数 = 0;

    public Member(String 名字, int 等级) {
        this.名字 = 名字;
        set等级(等级);
        总人数++;
    }

    public String get名字() { return 名字; }
    public int get等级() { return 等级; }

    public void set等级(int 等级) {
        if (等级 < 1 || 等级 > 5) {
            throw new IllegalArgumentException("等级要在 1~5");
        }
        this.等级 = 等级;
    }

    public double 折扣() {
        return 1.0 - 等级 * 0.05;
    }

    public static int get总人数() { return 总人数; }
}

public class Main {
    public static void main(String[] args) {
        Member m1 = new Member("小明", 3);
        Member m2 = new Member("小红", 5);
        System.out.println(m1.get名字() + "折扣：" + m1.折扣());
        System.out.println("会员总数：" + Member.get总人数());
    }
}
