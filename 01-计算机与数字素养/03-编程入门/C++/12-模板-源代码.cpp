// 12 模板 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
template <typename T>
T 最大值(T a, T b) {
    return a > b ? a : b;
}

int main() {
    cout << 最大值(3, 5) << endl;         // T 自动推断为 int → 5
    cout << 最大值(3.2, 1.8) << endl;     // T 自动推断为 double → 3.2
    cout << 最大值('a', 'z') << endl;     // T 自动推断为 char → z
}

// ===== 示例 2 =====
template <typename T>
T 默认值() {
    return T();   // 值初始化：int→0, double→0.0, string→空串
}

int main() {
    cout << 默认值<int>() << endl;        // 0
    cout << 默认值<double>() << endl;     // 0
    cout << 默认值<string>() << endl;     // 空串
}

// ===== 示例 3 =====
template <typename T, typename U>
void 打印配对(T 第一个, U 第二个) {
    cout << 第一个 << " / " << 第二个 << endl;
}

int main() {
    打印配对("订单号", 123);   // T=const char*, U=int
}

// ===== 示例 4 =====
template <typename T>
class 盒子 {
public:
    盒子(T 值) : 内容(值) { }
    T 取() { return 内容; }
private:
    T 内容;
};

int main() {
    盒子<int> 整数盒(42);
    盒子<string> 字符串盒("拿铁");
    cout << 整数盒.取() << endl;
    cout << 字符串盒.取() << endl;
}

// ===== 示例 5 =====
template <typename T>
T 翻倍(T x) { return x * 2; }

int main() {
    cout << 翻倍<string>("hi") << endl;
}
