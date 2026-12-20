// 14 智能指针 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
#include <memory>
using namespace std;

int main() {
    unique_ptr<int> 指针(new int(25));   // 管理一个 int
    cout << *指针 << endl;               // 25，用法像普通指针

    // 不用写 delete！指针离开作用域自动释放
}

// ===== 示例 2 =====
unique_ptr<int> 指针 = make_unique<int>(25);

// ===== 示例 3（错误示范，已注释，别直接运行） =====
// unique_ptr<int> a = make_unique<int>(25);
// // unique_ptr<int> b = a;         // ❌ 不能复制
// unique_ptr<int> b = move(a);       // ✅ 所有权从 a 转给 b
// cout << *b << endl;                // 25
// cout << (a == nullptr) << endl;    // 1，a 已经空了

// ===== 示例 4 =====
int main() {
    shared_ptr<int> a = make_shared<int>(25);   // 引用计数 = 1
    {
        shared_ptr<int> b = a;                  // 复制，计数 = 2
        cout << *b << endl;                     // 25
    }                                           // b 销毁，计数 = 1
    cout << *a << endl;                         // a 还在，能用
}                                               // a 销毁，计数 = 0，内存释放

// ===== 示例 5 =====
struct 节点 {
    shared_ptr<节点> 下一个;
};

int main() {
    auto a = make_shared<节点>();
    auto b = make_shared<节点>();
    a->下一个 = b;
    b->下一个 = a;   // 互相持有，计数永远不会到 0 → 内存泄漏
}

// ===== 示例 6 =====
struct 节点 {
    weak_ptr<节点> 下一个;   // 不持有所有权
};

// ===== 示例 7 =====
auto 临时 = 节点指针.lock();
if (临时) { /* 临时还活着，可以用 */ }
