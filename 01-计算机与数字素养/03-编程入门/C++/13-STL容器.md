# 13 STL 容器

前面几章我们手写数组、`new`/`delete`、拷贝构造，累且不安全的部分，标准库其实都替你做好了。STL（Standard Template Library，标准模板库）提供了一批现成的**容器**——能装数据的模板类。学会它们，你就不用再手动管内存了。

## vector：可变长数组

第 04 章的数组长度固定，`vector` 能随时增删，是最常用的容器：

```cpp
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
```

常用操作：

| 操作 | 写法 | 说明 |
|------|------|------|
| 创建 | `vector<int> v = {1,2}` / `vector<int> v;` | 带值 / 空 |
| 加 | `v.push_back(x)` | 尾部追加 |
| 删尾 | `v.pop_back()` | 删最后一个 |
| 个数 | `v.size()` | 元素数量 |
| 访问 | `v[i]` / `v.at(i)` | 下标 / 带检查 |
| 清空 | `v.clear()` | 删光 |
| 判空 | `v.empty()` | 返回 bool |

`[]` 越界是未定义行为（可能读到垃圾），`at()` 越界会抛异常。初学建议调试时用 `at()`。

## string：字符串也是容器

第 06 章讲过 `string`，它其实也能像容器一样遍历、拼接：

```cpp
string 文本 = "咖啡,拿铁";
size_t 位置 = 文本.find(",");          // 找子串，找不到返回 string::npos
if (位置 != string::npos) {
    string 第一部分 = 文本.substr(0, 位置);  // 从 0 开始截 位置 个字符
    cout << 第一部分 << endl;           // 咖啡
}
文本 += ",摩卡";                        // 拼接
```

## map：键值对

`map` 像「字典」：一个键对应一个值，键自动排序：

```cpp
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
```

注意 `菜单["摩卡"]` 如果键不存在，会**自动插入一个默认值**（这里 0.0）。想纯查询先用 `count()` 判断。

`auto` 让编译器自动推断类型，`const auto&` 遍历时不复制元素，是遍历容器的常用写法。

## set：不重复的集合

```cpp
#include <set>

set<string> 已点;
已点.insert("美式");
已点.insert("美式");    // 重复插入无效
cout << 已点.size() << endl;  // 1
cout << 已点.count("美式") << endl;  // 1（在）
```

`set` 自动去重并排序，适合「成员判定」「去重」。

## 迭代器：通用的遍历方式

所有容器都支持迭代器——一种「指向元素的指针般的东西」：

```cpp
vector<int> v = {1, 2, 3};
for (auto it = v.begin(); it != v.end(); ++it) {
    cout << *it << " ";
}
```

`begin()` 指向第一个，`end()` 指向末尾之后，`*it` 取元素。范围 for（`for (int x : v)`）本质就是迭代器的语法糖，日常优先用范围 for，更简洁。

## 算法：sort / find

STL 还有一批通用算法，配合迭代器用：

```cpp
#include <algorithm>

vector<int> v = {30, 10, 20};
sort(v.begin(), v.end());              // 排序 → 10 20 30
auto 位置 = find(v.begin(), v.end(), 20);  // 查找
if (位置 != v.end()) cout << "找到了" << endl;
```

`sort`、`find`、`reverse`、`count` 这些算法对任何容器都能用（只要支持对应迭代器）。

## 小结

| 容器 | 头文件 | 用途 |
|------|--------|------|
| `vector<T>` | `<vector>` | 可变长数组，最常用 |
| `string` | `<string>` | 字符串 |
| `map<K,V>` | `<map>` | 键值对，键有序 |
| `set<T>` | `<set>` | 不重复集合 |
| 算法 | `<algorithm>` | `sort`/`find` 等 |

STL 的坑：

- `vector` 的 `[]` 不检查越界，`at()` 才检查；
- `map[key]` 查不存在的键会插入默认值，纯查询先 `count()`；
- 遍历时往容器里增删元素会让迭代器失效，别边遍历边改；
- 范围 for 里想改元素用引用 `for (int& x : v)`，只读用 `const auto&`。

## 练习题

1. 用 `vector<int>` 存 5 个成绩，用 `sort` 排序后输出最高分和最低分。

2. 用 `map<string,int>` 统计一段文字里各单词出现次数（提示：`for (string w : 单词列表) 计数[w]++;`，`++` 会自动创建键并置 0 再加一）。

3. 用 `set<string>` 给数组 `{"美式","拿铁","美式"}` 去重，输出剩余元素个数。

4. 下面代码有什么问题？

```cpp
vector<int> v = {1,2,3};
for (int i = 0; i <= v.size(); i++) {
    cout << v[i] << endl;
}
```

（思路：`v.size()` 是 3，下标只到 2，`<=` 会访问 v[3] 越界。改用 `<`。另外 `i` 应该用 `size_t` 避免与无符号比较的警告。）

5. 思考题：`vector` 内部是怎么实现「可变长」的？（提示：预分配一块容量 `capacity()`，满了就换更大的一块并把旧数据搬过去，所以 `push_back` 偶尔会触发扩容。）
