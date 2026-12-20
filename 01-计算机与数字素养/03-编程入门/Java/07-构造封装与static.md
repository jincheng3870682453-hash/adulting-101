# 07 构造方法、封装与 static

这一章讲三个 Java 的关键概念：构造方法（造对象时初始化）、封装（把数据藏起来）、static（属于类而不是对象）。这三个是写好 Java 类的基本功。

## 构造方法：造对象时就初始化

上一章你见到 `new Order("小明", 100)` 括号里带参数，那就是构造方法在起作用。

```java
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
```

构造方法的特别之处：

- **方法名必须和类名完全一样**（`Drink`）。
- **没有返回类型**，连 `void` 都不写。
- 用 `new` 创建对象时自动调用，用来初始化字段。

不写构造方法，Java 会自动给一个「无参构造」（什么都不做）。但**一旦你自己写了带参构造，那个默认的无参构造就没了**——这时 `new Drink()` 会报错。想两个都要，得手动把无参构造也写出来。

## 构造方法重载

同名方法，参数不同，叫**重载**（overload）：

```java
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
```

`this("未知", 0)` 在一个构造方法里调用另一个构造方法，放在第一行。重载让创建对象更灵活——想给全参数就给，懒得给就用默认值。

## 封装：把字段藏起来

直接把字段 `public` 暴露出去，别人能随便改：`咖啡.价格 = -100;`（价格负数，不合理）。封装的做法：**字段设为 private，通过方法访问**。

```java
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
```

好处很明显：`set价格` 里能加校验，拦住非法值。直接 `public` 字段做不到这一点。

这种 `private` 字段 + `getXxx()` / `setXxx()` 方法的模式叫 **JavaBean 规范**，企业代码里遍地都是。IDEA 能自动生成 getter/setter（右键 → Generate → Getter and Setter），不用手敲。

访问修饰符四个级别，先记两个：

| 修饰符 | 含义 |
|--------|------|
| `private` | 只有类内部能用 |
| `public` | 谁都能用 |

（还有 `protected` 和默认包级，继承那章再说。）

## static：属于类，不属于对象

前面所有字段和方法都属于**某个对象**（每个对象一份）。`static` 修饰的东西属于**类本身**，只有一份，所有对象共享。

```java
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
```

`static` 字段用**类名**访问（`Drink.总杯数`），不用造对象。所有 Drink 对象共享这同一个计数。

static 方法同理，最典型的就是 `main`——它是程序入口，JVM 不用造对象就能调用，所以必须是 static。这回答了第 01 章那个「为什么 main 是 static」的疑问。

```java
class Mathutil {
    public static double 打折(double 价格, double 折扣) {
        return 价格 * 折扣;
    }
}

// 用：Mathutil.打折(100, 0.9)，不用 new
```

工具类的方法（算数、格式化等）常写成 static，调用方便。

**static 方法里不能直接访问非 static 的字段/方法**，因为它不属于任何对象，不知道该访问哪个对象的字段。这是编译错误，遇到就明白原因了。

## final 再提一次

第 02 章讲过 `final` 变量（常量）。它还能修饰方法（不能被重写）和类（不能被继承），继承那章会用到。现在只记变量用法就行。

## 一个完整的例子

```java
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
```

字段 private + getter/setter、构造里校验、static 计数——一个规范的 Java 类就该长这样。

## 常见坑

- 写了带参构造后没写无参构造，`new 类()` 报错。
- 构造方法和类名不一样，或写了返回类型——那就不叫构造方法，是普通方法（而且方法名和类同名很怪）。
- 字段 private 了却忘写 getter，外部读不到。
- static 方法里访问非 static 字段，编译报错。
- `this.` 忘写，参数名遮蔽字段名，赋值给了参数自己，字段没被初始化。

## 小结

- 构造方法：名字同类名、无返回类型、new 时自动调用，用来初始化。
- 重载：同名方法参数不同；`this(参数)` 调用另一个构造。
- 封装：字段 private + getter/setter，setter 里能做校验。
- static：属于类，只有一份，用类名访问；main 必须是 static。
- static 方法不能访问非 static 成员。

## 练习题

1. 定义 `Drink` 类，字段 private，写构造、getter/setter，setter 里校验价格不能为负。
2. 给 Drink 写两个构造方法（无参 + 带参），用 `this()` 复用。
3. 加 static 计数 `总杯数`，每造一个对象加一，打印验证。
4. 写 static 工具方法 `打折(double, double)`，用类名调用。
5. 思考题：为什么 main 方法必须是 static？（提示：JVM 调用它时，还没有任何对象存在。）
