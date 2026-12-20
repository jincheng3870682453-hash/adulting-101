# 09 模块与常用标准库：站在别人的代码上干活 —— 配套源代码
#
# 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
# · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
# · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
# · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

# ===== 示例 1 =====
import math

print(math.sqrt(16))   # 4.0，平方根
print(math.pi)         # 3.141592653589793

# ===== 示例 2 =====
from math import sqrt, pi

print(sqrt(16))
print(pi)

# ===== 示例 3 =====
import datetime as dt
print(dt.datetime.now())

# ===== 示例 4 =====
import random

print(random.randint(1, 100))        # 1~100 的整数（含两头）
print(random.choice(["美式", "拿铁", "摩卡"]))  # 随机挑一个

# ===== 示例 5 =====
random.seed()   # 用当前时间当种子

# ===== 示例 6 =====
import datetime

今天 = datetime.date.today()
print(今天)                    # 2026-12-20
print(今天.year, 今天.month)   # 2026 12

现在 = datetime.datetime.now()
print(现在.strftime("%Y年%m月%d日 %H:%M"))

# ===== 示例 7 =====
from datetime import date, timedelta

今天 = date(2026, 12, 20)
七天后 = 今天 + timedelta(days=7)
print(七天后)   # 2026-12-27

# ===== 示例 8 =====
from collections import Counter

文字 = "今天喝咖啡，明天还想喝咖啡"
计数 = Counter(文字)
print(计数.most_common(2))   # [('喝', 2), ('咖', 2)] 出现最多的两个

# ===== 示例 9 =====
from collections import defaultdict

分组 = defaultdict(list)     # 值默认是空列表
分组["热饮"].append("美式")
分组["热饮"].append("拿铁")
print(分组["冷饮"])          # []，不报错

# ===== 示例 10 =====
import json

数据 = {"名字": "小明", "杯数": 2}
文本 = json.dumps(数据, ensure_ascii=False)
print(文本)   # {"名字": "小明", "杯数": 2}

# ===== 示例 11 =====
文本 = '{"名字": "小明", "杯数": 2}'
对象 = json.loads(文本)
print(对象["名字"])   # 小明

# ===== 示例 12 =====
from pathlib import Path

当前目录 = Path(".")
for 文件 in 当前目录.glob("*.md"):
    print(文件.name)

# ===== 示例 13 =====
p = Path("菜单.txt")
print(p.exists())      # 文件在不在
print(p.suffix)        # 扩展名 .txt

# ===== 示例 14（纯文本/输出示例，非本语言代码，已注释） =====
# pip install requests
