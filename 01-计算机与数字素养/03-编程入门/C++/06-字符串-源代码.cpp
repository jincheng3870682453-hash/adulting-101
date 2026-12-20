// 06 字符串 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
#include <string>
using namespace std;

int main() {
    string 饮品 = "拿铁";
    string 备注 = "加冰";

    string 完整 = 饮品 + 备注;      // + 就是拼接
    cout << 完整 << endl;            // 拿铁加冰

    string 加量 = 饮品 + " 大杯";    // 可以直接拼字符串字面量
    cout << 加量 << endl;
    return 0;
}

// ===== 示例 2 =====
string 饮品 = "拿铁美式";

cout << 饮品.length() << endl;   // 4（每个汉字算 1 个长度单位）
cout << 饮品[0] << endl;          // '拿'

for (int i = 0; i < 饮品.length(); i++) {
    cout << 饮品[i] << " ";
}

// ===== 示例 3 =====
string 饮品 = "拿铁";

饮品 += " 加冰";                 // 追加：+= 等价于 饮品 = 饮品 + "..."
cout << 饮品.find("冰") << endl;  // 4（子串位置，找不到返回 npos）
cout << 饮品.substr(0, 2) << endl; // "拿铁"（从 0 开始取 2 个字符）
cout << 饮品.compare("美式") << endl; // -1（比较大小）

// ===== 示例 4 =====
int 价格 = 25;
string 文本 = "本单消费 " + std::to_string(价格) + " 元";
cout << 文本 << endl;   // 本单消费 25 元

// ===== 示例 5 =====
string 输入 = "42";
int 数字 = std::stoi(输入);   // 42

// ===== 示例 6 =====
string 地址;
cin >> 地址;              // 只读到空格前的部分！

// ===== 示例 7 =====
#include <string>
string 地址;
getline(cin, 地址);       // 读到行末，含空格
cout << 地址 << endl;

// ===== 示例 8 =====
string 饮品;
cin >> 饮品;
cin.ignore();              // 丢掉缓冲区里的换行符
string 备注;
getline(cin, 备注);        // 现在能正常读整行了

// ===== 示例 9 =====
string s = "美式咖啡";
s += " 加冰";
cout << s << endl;
cout << s.substr(0, 2) << endl;
