// 02 变量与基本类型 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
类型 名字 = 值;

// ===== 示例 2 =====
int 咖啡支出 = 25;           // 今天买咖啡花了 25 元
double 外卖实付 = 23.5;      // 外卖花了 23.5 元
std::string 备注 = "美式加冰"; // 备注信息
bool 是否会员 = true;        // 你有一张会员券

// ===== 示例 3 =====
int age = 22;
age = age + 1;        // 现在 age 是 23

// ===== 示例 4 =====
double price = 19.99;
float discount = 0.15;

// ===== 示例 5 =====
std::cout << 0.1 + 0.2 << std::endl;    // 输出 0.30000000000000004

// ===== 示例 6 =====
char grade = 'A';

// ===== 示例 7 =====
char ch = 'a';
std::cout << ch - 32 << std::endl;      // 输出 97（大写字母比小写字母小 32）

// ===== 示例 8 =====
bool hasCoupon = true;
bool isMember = false;

// ===== 示例 9 =====
if (5) { std::cout << "5 是真" << std::endl; }

// ===== 示例 10 =====
#include <string>

std::string name = "张三";
std::string greeting = "你好，" + name;

// ===== 示例 11 =====
const double TAX_RATE = 0.13;

// ===== 示例 12 =====
int count = 3;
double total = count * 2.5;    // count 自动变成 double，没问题

double price = 19.99;
int money = static_cast<int>(price);   // 手动截断，money = 19

// ===== 示例 13 =====
using namespace std;

// ===== 示例 14 =====
int main() {
    using namespace std;      // 只在 main 里生效
    cout << "hi" << endl;
    return 0;
}

// ===== 示例 15 =====
#include <iostream>
#include <string>
using namespace std;

int main() {
    double mealPrice = 25.0;          // 餐费
    double deliveryFee = 3.5;         // 配送费
    const double DISCOUNT = 0.9;      // 会员九折
    int itemCount = 3;                // 份数

    double total = mealPrice * itemCount * DISCOUNT + deliveryFee;

    cout << "本单共 " << itemCount << " 份" << endl;
    cout << "应付总额：" << total << " 元" << endl;
    return 0;
}

// ===== 示例 16 =====
int x = 3.14;
