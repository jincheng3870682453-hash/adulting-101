// 08 接口：定义「能做什么」 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
type 会做咖啡 interface {
    冲一杯() string
}

// ===== 示例 2 =====
package main

import "fmt"

type 会做咖啡 interface {
    冲一杯() string
}

type 意式机 struct{}
type 手冲壶 struct{}

func (意式机) 冲一杯() string { return "浓缩咖啡" }
func (手冲壶) 冲一杯() string { return "手冲咖啡" }

func 营业(机器 会做咖啡) {
    fmt.Println(机器.冲一杯())
}

func main() {
    营业(意式机{})   // 浓缩咖啡
    营业(手冲壶{})   // 手冲咖啡
}

// ===== 示例 3 =====
var 任意 interface{}
任意 = 42
fmt.Println(任意)      // 42
任意 = "美式"
fmt.Println(任意)      // 美式

// ===== 示例 4 =====
var 任意 any = 25

// ===== 示例 5 =====
var 值 any = "美式"
文本 := 值.(string)   // 断言它是 string
fmt.Println(文本)

// ===== 示例 6 =====
if 文本, ok := 值.(string); ok {
    fmt.Println("是字符串：", 文本)
} else {
    fmt.Println("不是字符串")
}

// ===== 示例 7 =====
func 判断(值 any) {
    switch v := 值.(type) {
    case string:
        fmt.Println("字符串：", v)
    case int:
        fmt.Println("整数：", v * 2)
    default:
        fmt.Println("不知道是什么")
    }
}

判断("美式")   // 字符串：美式
判断(21)       // 整数：42

// ===== 示例 8 =====
type 会冲咖啡 interface {
    冲一杯() string
}

type 会收银 interface {
    收钱(金额 float64) bool
}

type 咖啡师 interface {
    会冲咖啡
    会收银
}

// ===== 示例 9 =====
package main

import "fmt"

type 支付 interface {
    付款(金额 float64) string
}

type 现金 struct{}
type 会员卡 struct{ 余额 float64 }

func (现金) 付款(金额 float64) string {
    return fmt.Sprintf("现金支付 %.1f 元", 金额)
}

func (卡 会员卡) 付款(金额 float64) string {
    if 卡.余额 < 金额 {
        return "余额不足"
    }
    return fmt.Sprintf("会员卡支付 %.1f 元", 金额)
}

func 结账(方式 支付, 金额 float64) {
    fmt.Println(方式.付款(金额))
}

func main() {
    结账(现金{}, 25)
    结账(会员卡{余额: 100}, 28)
    结账(会员卡{余额: 10}, 50)
}
