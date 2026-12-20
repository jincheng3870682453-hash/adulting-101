// 09 接口：定义"能做什么"的契约 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
// 接口：只包含方法声明（Java 8 起还能有默认方法，后面说）
interface 可支付 {
    boolean 付款(double 金额);   // 没有方法体，直接分号
    String 类型名();
}

// 类用 implements 实现接口
class 会员卡 implements 可支付 {
    private double 余额;

    public 会员卡(double 余额) { this.余额 = 余额; }

    @Override
    public boolean 付款(double 金额) {
        if (金额 > 余额) return false;
        余额 -= 金额;
        return true;
    }

    @Override
    public String 类型名() { return "会员卡"; }
}

// ===== 示例 2 =====
public class Main {
    public static void 结账(可支付 方式, double 金额) {
        if (方式.付款(金额)) {
            System.out.println(方式.类型名() + "付款成功");
        } else {
            System.out.println("付款失败");
        }
    }

    public static void main(String[] args) {
        结账(new 会员卡(100), 25);
    }
}

// ===== 示例 3 =====
interface 可支付 { boolean 付款(double 金额); }
interface 可打印 { void 打印小票(); }

class 会员卡 implements 可支付, 可打印 {
    public boolean 付款(double 金额) { ... }
    public void 打印小票() { ... }
}

// ===== 示例 4 =====
interface 可支付 {
    boolean 付款(double 金额);

    default String 说明() {
        return "这是一个支付方式";   // 有方法体，实现类可以覆盖也可以直接用
    }
}

// ===== 示例 5 =====
interface 配置 {
    double 折扣 = 0.9;   // 其实是 public static final
}

// 用：配置.折扣

// ===== 示例 6 =====
interface 打折 {
    double 折后价(double 原价);
}

abstract class 饮品 {
    protected String 名字;
    public 饮品(String 名字) { this.名字 = 名字; }
    public abstract double 原价();
    public String 描述() { return 名字 + " " + 原价() + "元"; }
}

class 咖啡 extends 饮品 implements 打折 {
    public 咖啡(String 名字) { super(名字); }
    public double 原价() { return 25; }
    public double 折后价(double 原价) { return 原价 * 0.9; }
}

public class Main {
    public static void main(String[] args) {
        咖啡 美式 = new 咖啡("美式");
        System.out.println(美式.描述());
        System.out.println("折后：" + 美式.折后价(美式.原价()));
    }
}
