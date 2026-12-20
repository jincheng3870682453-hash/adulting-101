// 03 流程控制：让程序会做决定 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
package main

import "fmt"

func main() {
    价格 := 25.0
    是否会员 := true

    if 是否会员 {
        价格 *= 0.9
    } else {
        fmt.Println("原价")
    }

    fmt.Println("应付：", 价格)
}

// ===== 示例 2 =====
if 折扣 := 0.9; 是否会员 {
    价格 *= 折扣
}

// ===== 示例 3 =====
if 余额 := 查询余额(); 余额 < 10 {
    fmt.Println("余额不足")
}

// ===== 示例 4 =====
for i := 0; i < 5; i++ {
    fmt.Println(i)
}

// ===== 示例 5 =====
杯数 := 0
for 杯数 < 5 {
    杯数++
    fmt.Println("第", 杯数, "杯")
}

// ===== 示例 6 =====
for {
    break   // 不加 break 就是死循环
}

// ===== 示例 7 =====
for i := 1; i <= 10; i++ {
    if i == 3 {
        continue   // 跳过这次，直接进入下一轮
    }
    if i == 8 {
        break      // 直接跳出整个循环
    }
    fmt.Println(i)
}
// 输出 1 2 4 5 6 7

// ===== 示例 8 =====
等级 := 2

switch 等级 {
case 1:
    fmt.Println("普通会员")
case 2:
    fmt.Println("银卡会员")
case 3:
    fmt.Println("金卡会员")
default:
    fmt.Println("非会员")
}

// ===== 示例 9 =====
switch 星期 {
case "周六", "周日":
    fmt.Println("周末")
default:
    fmt.Println("工作日")
}

// ===== 示例 10 =====
分数 := 85
switch {
case 分数 >= 90:
    fmt.Println("优秀")
case 分数 >= 60:
    fmt.Println("及格")
default:
    fmt.Println("不及格")
}

// ===== 示例 11 =====
咖啡单 := []string{"美式", "拿铁", "摩卡"}

for 下标, 名字 := range 咖啡单 {
    fmt.Printf("%d. %s\n", 下标, 名字)
}

// ===== 示例 12 =====
for _, 名字 := range 咖啡单 {
    fmt.Println(名字)
}

// ===== 示例 13 =====
package main

import "fmt"

func main() {
    订单 := []float64{25.0, 28.0, 30.0}
    总价 := 0.0

    for i, 单价 := range 订单 {
        if 单价 > 27 {
            fmt.Printf("第 %d 单 %.1f 元偏贵\n", i+1, 单价)
        }
        总价 += 单价
    }

    switch {
    case 总价 >= 80:
        fmt.Println("满 80 免配送费")
    default:
        fmt.Println("配送费 5 元")
    }
}
