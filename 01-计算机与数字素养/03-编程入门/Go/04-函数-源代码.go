// 04 函数：把代码打包复用 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
package main

import "fmt"

func 打折(价格 float64, 折扣 float64) float64 {
    return 价格 * 折扣
}

func main() {
    fmt.Println(打折(25, 0.9))   // 22.5
}

// ===== 示例 2 =====
func 打折(价格, 原价 float64) float64 { ... }
// 等价于 价格 float64, 原价 float64

// ===== 示例 3 =====
func 算账(单价 float64, 数量 int) (float64, float64) {
    总价 := 单价 * float64(数量)
    找零 := 100 - 总价
    return 总价, 找零
}

func main() {
    应付, 找零 := 算账(25, 3)
    fmt.Println(应付, 找零)   // 75 25
}

// ===== 示例 4 =====
应付, _ := 算账(25, 3)   // 只要应付

// ===== 示例 5 =====
func 算账(单价 float64, 数量 int) (总价 float64, 找零 float64) {
    总价 = 单价 * float64(数量)
    找零 = 100 - 总价
    return   // 直接返回，自动带上两个命名变量
}

// ===== 示例 6 =====
func 求和(数字 ...int) int {
    总和 := 0
    for _, n := range 数字 {
        总和 += n
    }
    return 总和
}

func main() {
    fmt.Println(求和(1, 2, 3))       // 6
    fmt.Println(求和(1, 2, 3, 4, 5)) // 15
}

// ===== 示例 7 =====
func 阶乘(n int) int {
    if n <= 1 {
        return 1
    }
    return n * 阶乘(n-1)
}

// ===== 示例 8 =====
func 计数器() func() int {
    计数 := 0
    return func() int {
        计数++
        return 计数
    }
}

func main() {
    下一个 := 计数器()
    fmt.Println(下一个())  // 1
    fmt.Println(下一个())  // 2
}

// ===== 示例 9 =====
package main

import "fmt"

// 计算订单金额：满 100 减 20，会员再打 9 折
func 结算(单价 float64, 数量 int, 会员 bool) (应付 float64, 省了 float64) {
    原价 := 单价 * float64(数量)
    应付 = 原价
    if 原价 >= 100 {
        应付 -= 20
    }
    if 会员 {
        应付 *= 0.9
    }
    省了 = 原价 - 应付
    return
}

func main() {
    应付, 省了 := 结算(25, 5, true)
    fmt.Printf("应付 %.1f 元，省了 %.1f 元\n", 应付, 省了)
}
