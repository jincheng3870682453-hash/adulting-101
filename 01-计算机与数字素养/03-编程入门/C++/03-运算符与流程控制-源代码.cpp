// 03 运算符与流程控制 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
int a = 7, b = 2;
std::cout << a + b << std::endl;   // 9
std::cout << a - b << std::endl;   // 5
std::cout << a * b << std::endl;   // 14
std::cout << a / b << std::endl;   // 3  ← 注意！
std::cout << a % b << std::endl;   // 1  ← 注意！

// ===== 示例 2 =====
a == b   // 相等（注意是双等号！）
a != b   // 不相等
a > b    // 大于
a < b    // 小于
a >= b   // 大于等于
a <= b   // 小于等于

// ===== 示例 3 =====
a && b   // 且：两个都真才真
a || b   // 或：有一个真就真
!a       // 非：取反

// ===== 示例 4 =====
if (riderAccepted && riderDistance <= 2.0) {
    std::cout << "可以下单" << std::endl;
}

// ===== 示例 5 =====
double coffeePrice = 25.0;
if (coffeePrice > 30.0) {
    std::cout << "超出预算，换便宜点的" << std::endl;
} else {
    std::cout << "还能接受，买" << std::endl;
}

// ===== 示例 6 =====
if (score >= 90) {
    std::cout << "优秀" << std::endl;
} else if (score >= 60) {
    std::cout << "及格" << std::endl;
} else {
    std::cout << "挂科" << std::endl;
}

// ===== 示例 7 =====
int level;
std::cin >> level;

switch (level) {
    case 1:
        std::cout << "青铜段位" << std::endl;
        break;
    case 2:
        std::cout << "白银段位" << std::endl;
        break;
    case 3:
        std::cout << "黄金段位" << std::endl;
        break;
    default:
        std::cout << "未知段位" << std::endl;
}

// ===== 示例 8 =====
for (int i = 0; i < 5; i++) {
    std::cout << "第 " << i + 1 << " 次点外卖" << std::endl;
}

// ===== 示例 9 =====
int wallet = 100.0;
while (wallet > 0) {
    std::cout << "还剩 " << wallet << " 元，继续消费" << std::endl;
    wallet -= 20.0;
}

// ===== 示例 10 =====
int answer;
do {
    std::cout << "请输入你的外卖订单号：";
    std::cin >> answer;
} while (answer <= 0);

// ===== 示例 11 =====
for (int i = 1; i <= 10; i++) {
    if (i == 7) {
        std::cout << "跳过 7 了" << std::endl;
        continue;    // 这轮剩下的不执行，直接进入下一轮
    }
    if (i > 9) {
        break;       // 直接跳出整个循环
    }
    std::cout << i << std::endl;
}

// ===== 示例 12 =====
#include <iostream>
using namespace std;

int main() {
    double total = 0.0;
    for (int day = 1; day <= 5; day++) {          // 周一到周五
        double daily = 25.0;
        if (day == 3) {
            continue;                               // 周三休息，不喝
        }
        total += daily;
        cout << "周" << day << " 消费 " << daily << " 元，累计 " << total << " 元" << endl;
    }
    cout << "本周共消费 " << total << " 元" << std::endl;
    return 0;
}

// ===== 示例 13 =====
int i = 0;
while (i < 3) {
    i++;
    if (i == 2) continue;
    cout << i << " ";
}
