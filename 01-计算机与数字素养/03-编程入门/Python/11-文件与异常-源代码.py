# 11 文件与异常：让程序能存东西、不崩掉 —— 配套源代码
#
# 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
# · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
# · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
# · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

# ===== 示例 1 =====
from pathlib import Path

Path("订单.txt").write_text("美式 × 2\n拿铁 × 1\n", encoding="utf-8")

# ===== 示例 2 =====
with open("订单.txt", "a", encoding="utf-8") as f:
    f.write("摩卡 × 1\n")

# ===== 示例 3 =====
from pathlib import Path

内容 = Path("订单.txt").read_text(encoding="utf-8")
print(内容)

# ===== 示例 4 =====
with open("订单.txt", encoding="utf-8") as f:
    for 行 in f:
        print(行.strip())   # strip 去掉行尾换行符

# ===== 示例 5 =====
数字 = int(input("请输入数字："))

# ===== 示例 6 =====
try:
    数字 = int(input("请输入数字："))
    print(100 / 数字)
except ValueError:
    print("你输入的不是数字")
except ZeroDivisionError:
    print("除数不能为 0")

# ===== 示例 7 =====
from pathlib import Path

try:
    内容 = Path("菜单.txt").read_text(encoding="utf-8")
    print(内容)
except FileNotFoundError:
    print("菜单文件没找到，先建一个吧")

# ===== 示例 8 =====
try:
    f = open("订单.txt", encoding="utf-8")
    内容 = f.read()
except FileNotFoundError:
    print("文件不存在")
finally:
    print("这句话一定执行")

# ===== 示例 9 =====
def 取款(余额, 金额):
    if 金额 > 余额:
        raise ValueError("余额不足")
    return 余额 - 金额

try:
    print(取款(100, 200))
except ValueError as e:
    print(f"出错了：{e}")   # 出错了：余额不足

# ===== 示例 10 =====
from pathlib import Path

def 保存订单(订单, 文件名="订单.txt"):
    try:
        with open(文件名, "a", encoding="utf-8") as f:
            for 名字, 数量 in 订单.items():
                f.write(f"{名字} × {数量}\n")
        print("保存成功")
    except OSError as e:
        print(f"保存失败：{e}")

def 读取订单(文件名="订单.txt"):
    try:
        return Path(文件名).read_text(encoding="utf-8")
    except FileNotFoundError:
        return "还没有订单记录"

保存订单({"美式": 2, "拿铁": 1})
print(读取订单())
