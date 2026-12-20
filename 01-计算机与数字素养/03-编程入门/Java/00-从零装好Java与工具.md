# 00 从零装好 Java 与工具

Java 是企业界用得最多的语言之一——银行系统、电商后台、安卓 App，到处都是它。它的名头很响：「一次编写，到处运行」。这句话背后是个叫 JVM（Java 虚拟机）的东西，稍微解释一下你就明白为什么 Java 这么火。

## 先搞懂三个缩写：JDK、JRE、JVM

新手最容易被这三个词绕晕，其实就三层套娃：

- **JVM**（Java Virtual Machine）：运行 Java 程序的虚拟机。你的代码不是直接在系统上跑，是在 JVM 里跑——这正是「到处运行」的秘密：不同系统装不同的 JVM，同一份代码都能跑。
- **JRE**（Java Runtime Environment）= JVM + 运行所需的基础库。只跑程序的话装它够了。
- **JDK**（Java Development Kit）= JRE + 开发工具（编译器 javac 等）。**你要写代码，就得装 JDK**。

一句话：**写 Java 装 JDK，它里头自带 JRE，JRE 里头又带着 JVM。** 装一个 JDK 全齐了。

## 装 JDK

推荐装 LTS 版本（长期支持版），比如 JDK 17 或 JDK 21，稳定和生态支持最好。别追最新版本，新版本坑多、教程少。

去哪下：

- Oracle 官网（`oracle.com/java`）：下载量最大，但商用要注意授权。
- **Eclipse Temurin**（`adoptium.net`）：免费开源，我现在更推荐这个，没有授权烦恼。

下载对应系统的安装包，Windows 下 `.msi` 一路 Next。安装时它会配好环境变量。

验证一下，打开终端敲：

```
java -version
javac -version
```

两条都能显示版本号，就装好了。`java` 是运行工具，`javac` 是编译工具（compiler），两个都得能用。

## 为什么 Java 不能直接"运行"

Python 写好 `xxx.py` 直接 `python xxx.py` 就跑。Java 多一步——**先编译，再运行**：

```
javac Hello.java    # 编译，生成 Hello.class
java Hello          # 运行，注意不带 .class 后缀
```

`javac` 把人写的 `Hello.java` 翻译成 JVM 看得懂的 `Hello.class`（字节码）。`java` 命令再让 JVM 执行这个 class。

多这一步看着麻烦，好处是：编译时会检查出很多错误，跑起来更稳；编译后的字节码到处都能跑。这个"先编译后运行"的节奏，你会在后面反复体验。

## 选个编辑器

写 Java 几乎不用记事本——太痛苦。两个主流选择：

- **IntelliJ IDEA**（Community 版免费）：写 Java 的事实标准，智能提示、重构、调试都最强。**强烈推荐新手用这个。**
- **Eclipse**：老牌免费 IDE，也可以。

我建议直接上 IntelliJ IDEA Community 版。它对新手很友好：新建项目、写代码、点运行按钮就行，不用手敲 `javac` 命令——IDE 帮你做了。但你要知道背后发生了什么（就是上面的编译+运行两步）。

## 创建你的第一个项目

用 IDEA：

1. New Project → 选 Maven（先别管它是啥，选就对了）→ 下一步
2. 填项目名，比如 `java-learn` → Finish
3. 在 `src/main/java` 下建一个包（package），再建 Java 类文件

IDEA 会帮你生成一堆目录结构。别被 `src/main/java` 这种层级吓到，这是 Maven 项目的标准约定，所有 Java 项目都长这样，习惯了就好。

## 常见坑

- 只装了 JRE 没装 JDK，`javac` 用不了。记住：写代码必须 JDK。
- 环境变量没配好，`java`/`javac` 提示"不是内部或外部命令"。重装时勾选配置，或手动加到 PATH。
- 追新版 JDK（比如 24），结果教程和库都对不上。用 LTS 版（17 或 21）。
- 文件名和类名对不上。Java 要求 public 类的类名必须和文件名完全一致，包括大小写。这个坑第一章就会详细讲。

## 小结

- JVM 运行、JRE = JVM + 库、JDK = JRE + 开发工具；写代码装 JDK。
- 推荐 LTS 版本 JDK 17 或 21，免费版用 Eclipse Temurin。
- `java -version` / `javac -version` 验证安装。
- Java 先编译（`javac`）再运行（`java`）。
- 编辑器推荐 IntelliJ IDEA Community 版，免费又好用。

## 练习题

1. 装好 JDK，用 `java -version` 和 `javac -version` 确认都能用。
2. 说清楚 JDK、JRE、JVM 三者的包含关系（用一句话）。
3. 装好 IntelliJ IDEA Community 版，创建一个叫 `java-learn` 的 Maven 项目。
4. 在终端里手动创建一个 `Hello.java` 空文件，用 `javac` 编译，看看会不会生成 `.class` 文件。
5. 思考题：Java 说「一次编写，到处运行」，靠的是什么？（提示：代码是直接跑在系统上，还是跑在某个中间层上？）
