// 07 结构体与方法：造自己的数据类型 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
type 订单 struct {
    顾客   string
    金额   float64
    是否付款 bool
}

func main() {
    单 := 订单{顾客: "小明", 金额: 25.5, 是否付款: true}
    fmt.Println(单.顾客, 单.金额)   // 小明 25.5
}

// ===== 示例 2 =====
单 := 订单{"小明", 25.5, true}

// ===== 示例 3 =====
单1 := 订单{顾客: "小明", 金额: 25}
单2 := 单1        // 复制一份，不是引用
单2.金额 = 99
fmt.Println(单1.金额)   // 25，没变

// ===== 示例 4 =====
type 订单 struct {
    顾客 string
    金额 float64
}

// 方法：func (接收者 类型) 方法名(参数) 返回类型
func (单 订单) 描述() string {
    return fmt.Sprintf("%s 的订单，%.1f 元", 单.顾客, 单.金额)
}

func main() {
    单 := 订单{"小明", 25.5}
    fmt.Println(单.描述())   // 小明 的订单，25.5 元
}

// ===== 示例 5 =====
func (单 *订单) 打折(折扣 float64) {
    单.金额 *= 折扣
}

func main() {
    单 := 订单{金额: 100}
    单.打折(0.9)
    fmt.Println(单.金额)   // 90，真的改了
}

// ===== 示例 6 =====
type 顾客 struct {
    名字 string
    等级 int
}

type 订单 struct {
    顾客  顾客
    金额   float64
}

单 := 订单{顾客: 顾客{"小明", 2}, 金额: 25}
fmt.Println(单.顾客.名字)   // 小明

// ===== 示例 7 =====
type 订单 struct {
    顾客 string  `json:"customer"`
    金额 float64 `json:"amount"`
}

// ===== 示例 8 =====
import "encoding/json"

数据, _ := json.Marshal(订单{"小明", 25})
fmt.Println(string(数据))   // {"customer":"小明","amount":25}

// ===== 示例 9 =====
package main

import "fmt"

type 商品 struct {
    名字 string
    单价 float64
}

func (商 商品) 小计(数量 int) float64 {
    return 商.单价 * float64(数量)
}

type 购物车 struct {
    商品列表 []商品
}

func (车 *购物车) 添加(商 商品) {
    车.商品列表 = append(车.商品列表, 商)
}

func (车 购物车) 总价() float64 {
    总 := 0.0
    for _, 商 := range 车.商品列表 {
        总 += 商.小计(1)
    }
    return 总
}

func main() {
    车 := 购物车{}
    车.添加(商品{"美式", 25})
    车.添加(商品{"拿铁", 28})
    fmt.Printf("购物车共 %d 件，总价 %.1f 元\n", len(车.商品列表), 车.总价())
}
