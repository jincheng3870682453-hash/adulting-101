// 11-异常处理 —— 配套源代码
// 从同名 MD 章节提取，按出现顺序排列，每个示例可单独复制运行。
// 注意：标了 ❌ 或「错误示范」的片段故意展示坑，别直接运行。
// 
// ==============================================
// 示例 1（原语言：text）
// ==============================================
Throwable
├── Error        ← 严重错误（内存溢出等），通常不处理
└── Exception
    ├── RuntimeException  ← 运行时异常，编译不强制处理
    │   ├── NullPointerException
    │   ├── ArrayIndexOutOfBoundsException
    │   └── IllegalArgumentException
    └── 其他 checked 异常 ← 编译强制你处理，如 IOException

// ==============================================
// 示例 2（原语言：java）
// ==============================================
try {
    int 结果 = 10 / 0;
    System.out.println(结果);
} catch (ArithmeticException e) {
    System.out.println("出错了：除数不能为 0");
}

// ==============================================
// 示例 3（原语言：java）
// ==============================================
catch (ArithmeticException e) {
    System.out.println("错误信息：" + e.getMessage());
    e.printStackTrace();   // 打印完整堆栈，调试用
}

// ==============================================
// 示例 4（原语言：java）
// ==============================================
try {
    // 可能出多种错的代码
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("数组越界");
} catch (NullPointerException e) {
    System.out.println("空指针");
} catch (Exception e) {
    System.out.println("其他错误：" + e.getMessage());
}

// ==============================================
// 示例 5（原语言：java）
// ==============================================
try {
    // 可能出错的代码
} catch (Exception e) {
    System.out.println("出错了");
} finally {
    System.out.println("无论如何都会执行");
}

// ==============================================
// 示例 6（原语言：java）
// ==============================================
public static void 读文件() throws IOException {
    // 可能抛 IOException 的代码
}

// ==============================================
// 示例 7（原语言：java）
// ==============================================
try {
    读文件();
} catch (IOException e) {
    System.out.println("读取失败");
}

// ==============================================
// 示例 8（原语言：java）
// ==============================================
public static void 取款(double 余额, double 金额) {
    if (金额 > 余额) {
        throw new IllegalArgumentException("余额不足");
    }
}

// ==============================================
// 示例 9（原语言：java）
// ==============================================
// 继承 Exception（checked）或 RuntimeException（unchecked）
class 余额不足异常 extends RuntimeException {
    public 余额不足异常(String 信息) {
        super(信息);
    }
}

public static void 取款(double 余额, double 金额) {
    if (金额 > 余额) {
        throw new 余额不足异常("余额不足，还差 " + (金额 - 余额));
    }
}

// ==============================================
// 示例 10（原语言：java）
// ==============================================
try (FileReader 文件 = new FileReader("menu.txt")) {
    // 用文件，不用手动 close
} catch (IOException e) {
    System.out.println("读取失败");
}

// ==============================================
// 示例 11（原语言：java）
// ==============================================
import java.io.*;

public class Config {
    public static double 读折扣(String 路径) {
        try (BufferedReader 读 = new BufferedReader(new FileReader(路径))) {
            String 行 = 读.readLine();
            double 折扣 = Double.parseDouble(行);
            if (折扣 <= 0 || 折扣 > 1) {
                throw new IllegalArgumentException("折扣值不合法");
            }
            return 折扣;
        } catch (FileNotFoundException e) {
            System.out.println("配置文件不存在，用默认折扣");
            return 1.0;
        } catch (NumberFormatException e) {
            System.out.println("配置格式不对，用默认折扣");
            return 1.0;
        } catch (IOException e) {
            System.out.println("读取失败：" + e.getMessage());
            return 1.0;
        }
    }

    public static void main(String[] args) {
        System.out.println("折扣：" + 读折扣("config.txt"));
    }
}
