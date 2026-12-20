// 15 异常与文件 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
#include <stdexcept>

double 除法(double a, double b) {
    if (b == 0) {
        throw runtime_error("除数不能为 0");   // 抛异常
    }
    return a / b;
}

int main() {
    try {
        cout << 除法(10, 2) << endl;   // 5
        cout << 除法(10, 0) << endl;   // 抛异常，跳到 catch
    } catch (const runtime_error& e) {
        cout << "出错：" << e.what() << endl;   // 出错：除数不能为 0
    }
}

// ===== 示例 2 =====
try {
    // 可能出错的代码
} catch (const out_of_range& e) {
    cout << "越界：" << e.what() << endl;
} catch (const exception& e) {
    cout << "其他错误：" << e.what() << endl;   // exception 是所有标准异常的父类
}

// ===== 示例 3 =====
void 处理() {
    unique_ptr<int> p = make_unique<int>(1);
    throw runtime_error("出错了");   // 即使抛异常，p 的析构也会执行，内存不泄漏
}

// ===== 示例 4 =====
#include <fstream>

int main() {
    ofstream 文件("菜单.txt");        // 打开文件（不存在就创建）
    if (!文件) {                      // 判断是否打开成功
        cerr << "打开失败" << endl;
        return 1;
    }
    文件 << "美式 22" << endl;        // 像 cout 一样写
    文件 << "拿铁 25" << endl;
}                                      // 文件自动关闭

// ===== 示例 5 =====
ifstream 文件("菜单.txt");
if (!文件) {
    cerr << "打开失败" << endl;
    return 1;
}
string 行;
while (getline(文件, 行)) {           // 一行一行读，读到末尾停止
    cout << 行 << endl;
}

// ===== 示例 6 =====
ofstream 文件("日志.txt", ios::app);   // 追加到末尾，不清空

// ===== 示例 7 =====
#include <fstream>
#include <stdexcept>

void 记录订单(double 金额) {
    if (金额 < 0) throw invalid_argument("金额不能为负");
    ofstream 文件("账本.txt", ios::app);
    if (!文件) throw runtime_error("账本打不开");
    文件 << "订单：" << 金额 << " 元" << endl;
}

int main() {
    try {
        记录订单(25.0);
        记录订单(-5.0);   // 抛异常
    } catch (const exception& e) {
        cerr << "记录失败：" << e.what() << endl;
    }
}

// ===== 示例 8 =====
try {
    throw out_of_range("越界了");
} catch (const runtime_error& e) {
    cout << e.what();
}
