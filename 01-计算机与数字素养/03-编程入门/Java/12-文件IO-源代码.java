// 12-文件IO —— 配套源代码
// 从同名 MD 章节提取，按出现顺序排列，每个示例可单独复制运行。
// 注意：标了 ❌ 或「错误示范」的片段故意展示坑，别直接运行。
// 
// ==============================================
// 示例 1（原语言：java）
// ==============================================
import java.io.*;

public class Main {
    public static void main(String[] args) {
        try (BufferedWriter 写 = new BufferedWriter(new FileWriter("订单.txt"))) {
            写.write("美式 × 2\n");
            写.write("拿铁 × 1\n");
            System.out.println("写入成功");
        } catch (IOException e) {
            System.out.println("写入失败：" + e.getMessage());
        }
    }
}

// ==============================================
// 示例 2（原语言：java）
// ==============================================
new FileWriter("订单.txt", true)   // 第二个参数 true = 追加模式

// ==============================================
// 示例 3（原语言：java）
// ==============================================
import java.nio.file.*;

String 内容 = Files.readString(Path.of("订单.txt"));
System.out.println(内容);

// ==============================================
// 示例 4（原语言：java）
// ==============================================
try (BufferedReader 读 = new BufferedReader(new FileReader("订单.txt"))) {
    String 行;
    while ((行 = 读.readLine()) != null) {
        System.out.println(行);
    }
} catch (IOException e) {
    System.out.println("读取失败：" + e.getMessage());
}

// ==============================================
// 示例 5（原语言：java）
// ==============================================
import java.nio.file.*;

Path 路径 = Path.of("订单.txt");

System.out.println(Files.exists(路径));   // 文件是否存在
Files.createFile(路径);                   // 创建文件
Files.delete(路径);                       // 删除
Files.copy(源, 目标);                     // 复制
Files.move(源, 目标);                     // 移动/重命名
Files.readAllLines(路径);                 // 读所有行，返回 List<String>

// ==============================================
// 示例 6（原语言：java）
// ==============================================
// 写：指定 UTF-8
try (BufferedWriter 写 = new BufferedWriter(
        new OutputStreamWriter(new FileOutputStream("订单.txt"), "UTF-8"))) {
    写.write("中文内容");
}

// 读：指定 UTF-8
try (BufferedReader 读 = new BufferedReader(
        new InputStreamReader(new FileInputStream("订单.txt"), "UTF-8"))) {
    // ...
}

// 或者用 Files（Java 11+），直接指定编码
String 内容 = Files.readString(Path.of("订单.txt"), StandardCharsets.UTF_8);
Files.writeString(Path.of("订单.txt"), "中文内容", StandardCharsets.UTF_8);

// ==============================================
// 示例 7（原语言：java）
// ==============================================
import java.io.*;
import java.nio.file.*;
import java.util.*;

public class OrderStore {
    // 追加订单到文件
    public static void 保存(String 订单) {
        try (BufferedWriter 写 = new BufferedWriter(
                new FileWriter("orders.txt", true))) {
            写.write(订单);
            写.newLine();   // 换行，跨平台
        } catch (IOException e) {
            System.out.println("保存失败：" + e.getMessage());
        }
    }

    // 读所有订单
    public static void 列出() {
        Path 路径 = Path.of("orders.txt");
        if (!Files.exists(路径)) {
            System.out.println("还没有订单");
            return;
        }
        try {
            List<String> 所有行 = Files.readAllLines(路径);
            for (String 行 : 所有行) {
                System.out.println(行);
            }
        } catch (IOException e) {
            System.out.println("读取失败：" + e.getMessage());
        }
    }

    public static void main(String[] args) {
        保存("美式 × 2 = 50元");
        保存("拿铁 × 1 = 28元");
        列出();
    }
}
