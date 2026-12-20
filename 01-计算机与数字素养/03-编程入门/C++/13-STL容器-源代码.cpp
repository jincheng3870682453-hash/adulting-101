// 13 STL 容器 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
#include <vector>
using namespace std;

int main() {
    vector<int> 分数 = {85, 90, 78};   // 初始化
    分数.push_back(95);                 // 尾部加一个
    分数.pop_back();                    // 删掉最后一个

    cout << 分数.size() << endl;        // 3（元素个数）
    cout << 分数[0] << endl;            // 85（下标访问，越界不检查！）
    cout << 分数.at(1) << endl;         // 90（at 会检查越界，更安全）

    for (int s : 分数) cout << s << " "; // 范围 for 遍历
}

// ===== 示例 2 =====
string 文本 = "咖啡,拿铁";
size_t 位置 = 文本.find(",");          // 找子串，找不到返回 string::npos
if (位置 != string::npos) {
    string 第一部分 = 文本.substr(0, 位置);  // 从 0 开始截 位置 个字符
    cout << 第一部分 << endl;           // 咖啡
}
文本 += ",摩卡";                        // 拼接

// ===== 示例 3 =====
#include <map>

int main() {
    map<string, double> 菜单;          // 键是 string，值是 double
    菜单["美式"] = 22.0;
    菜单["拿铁"] = 25.0;

    cout << 菜单["美式"] << endl;       // 22
    cout << 菜单.count("摩卡") << endl; // 0（不存在返回 0）

    for (const auto& 项 : 菜单) {       // 遍历得到 pair
        cout << 项.first << "：" << 项.second << " 元" << endl;
    }
}

// ===== 示例 4 =====
#include <set>

set<string> 已点;
已点.insert("美式");
已点.insert("美式");    // 重复插入无效
cout << 已点.size() << endl;  // 1
cout << 已点.count("美式") << endl;  // 1（在）

// ===== 示例 5 =====
vector<int> v = {1, 2, 3};
for (auto it = v.begin(); it != v.end(); ++it) {
    cout << *it << " ";
}

// ===== 示例 6 =====
#include <algorithm>

vector<int> v = {30, 10, 20};
sort(v.begin(), v.end());              // 排序 → 10 20 30
auto 位置 = find(v.begin(), v.end(), 20);  // 查找
if (位置 != v.end()) cout << "找到了" << endl;

// ===== 示例 7 =====
vector<int> v = {1,2,3};
for (int i = 0; i <= v.size(); i++) {
    cout << v[i] << endl;
}
