// 08-继承与多态 —— 配套源代码
// 从同名 MD 章节提取，按出现顺序排列，每个示例可单独复制运行。
// 注意：标了 ❌ 或「错误示范」的片段故意展示坑，别直接运行。
// 
// ==============================================
// 示例 1（原语言：java）
// ==============================================
// 父类（也叫基类、超类）
class Drink {
    protected String 名字;
    protected double 价格;

    public Drink(String 名字, double 价格) {
        this.名字 = 名字;
        this.价格 = 价格;
    }

    public String 描述() {
        return 名字 + "，" + 价格 + "元";
    }
}

// 子类（派生类）
class Coffee extends Drink {
    private boolean 加奶;

    public Coffee(String 名字, double 价格, boolean 加奶) {
        super(名字, 价格);      // 调用父类构造方法，必须放第一行
        this.加奶 = 加奶;
    }

    public boolean 是否加奶() {
        return 加奶;
    }
}

public class Main {
    public static void main(String[] args) {
        Coffee 拿铁 = new Coffee("拿铁", 28, true);
        System.out.println(拿铁.描述());       // 继承自父类的方法
        System.out.println(拿铁.是否加奶());   // 子类自己的方法
    }
}

// ==============================================
// 示例 2（原语言：java）
// ==============================================
class Drink {
    public String 描述() {
        return "一杯饮品";
    }
}

class Coffee extends Drink {
    @Override
    public String 描述() {          // 方法名、参数、返回类型都要和父类一致
        return "一杯香浓咖啡";
    }
}

// ==============================================
// 示例 3（原语言：java）
// ==============================================
Drink d1 = new Coffee("拿铁", 28, true);   // 父类引用 → 子类对象
Drink d2 = new Tea("绿茶", 15);

System.out.println(d1.描述());   // 调用的是 Coffee 的 描述()
System.out.println(d2.描述());   // 调用的是 Tea 的 描述()

// ==============================================
// 示例 4（原语言：java）
// ==============================================
public static void 打印菜单(Drink[] 列表) {
    for (Drink d : 列表) {
        System.out.println(d.描述());   // 各自调用自己的版本
    }
}

// ==============================================
// 示例 5（原语言：java）
// ==============================================
Drink d = new Coffee("拿铁", 28, true);   // 向上转型：子类 → 父类，自动
Coffee c = (Coffee) d;                    // 向下转型：父类 → 子类，要强转

// ==============================================
// 示例 6（原语言：java）
// ==============================================
if (d instanceof Coffee) {
    Coffee c = (Coffee) d;
    System.out.println(c.是否加奶());
}

// ==============================================
// 示例 7（原语言：java）
// ==============================================
abstract class Drink {
    String 名字;

    public Drink(String 名字) { this.名字 = 名字; }

    // 抽象方法：只有声明，没有实现，子类必须重写
    public abstract double 价格();

    // 普通方法：子类可以直接用
    public String 描述() {
        return 名字 + "，" + 价格() + "元";
    }
}

class Coffee extends Drink {
    public Coffee() { super("咖啡"); }

    @Override
    public double 价格() { return 25; }
}

// ==============================================
// 示例 8（原语言：java）
// ==============================================
abstract class Drink {
    protected String 名字;

    public Drink(String 名字) { this.名字 = 名字; }

    public abstract double 价格();

    public String 描述() {
        return 名字 + "，" + 价格() + "元";
    }
}

class Coffee extends Drink {
    public Coffee(String 名字) { super(名字); }
    public double 价格() { return 25; }
}

class Tea extends Drink {
    public Tea(String 名字) { super(名字); }
    public double 价格() { return 15; }
}

public class Main {
    public static void main(String[] args) {
        Drink[] 菜单 = { new Coffee("美式"), new Tea("绿茶") };
        for (Drink 饮品 : 菜单) {
            System.out.println(饮品.描述());   // 多态：各调各的价格()
        }
    }
}
