// 11 包与模块：把代码组织成项目 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
package main   // 能直接运行的包

// ===== 示例 2 =====
package 工具   // 一个叫「工具」的包

// ===== 示例 3 =====
package utils

const ShopName = "小咖啡馆"   // 大写 S：导出，别的包能用
const discount = 0.9          // 小写 d：私有，外面看不见

func Discount(price float64) float64 { ... }  // 大写 D：导出
func helper(price float64) float64 { ... }    // 小写 h：私有

// ===== 示例 4 =====
type Order struct {
    Customer string   // 大写：外部能读写
    amount   float64  // 小写：外部碰不到
}

// ===== 示例 5（纯文本/输出示例，非本语言代码，已注释） =====
// go mod init 模块名

// ===== 示例 6（纯文本/输出示例，非本语言代码，已注释） =====
// go mod init coffee-shop

// ===== 示例 7（纯文本/输出示例，非本语言代码，已注释） =====
// module coffee-shop
//
// go 1.22

// ===== 示例 8（纯文本/输出示例，非本语言代码，已注释） =====
// go get github.com/gin-gonic/gin

// ===== 示例 9（纯文本/输出示例，非本语言代码，已注释） =====
// module coffee-shop
//
// go 1.22
//
// require github.com/gin-gonic/gin v1.9.1

// ===== 示例 10 =====
import "github.com/gin-gonic/gin"

// ===== 示例 11（纯文本/输出示例，非本语言代码，已注释） =====
// go env -w GOPROXY=https://goproxy.cn,direct

// ===== 示例 12（纯文本/输出示例，非本语言代码，已注释） =====
// coffee-shop/
// ├── go.mod
// ├── main.go
// └── price/
//     └── price.go

// ===== 示例 13 =====
package price

// 大写 D，导出
func Discount(price float64) float64 {
    return price * 0.9
}

// ===== 示例 14 =====
package main

import (
    "fmt"
    "coffee-shop/price"
)

func main() {
    fmt.Println(price.Discount(25))   // 22.5
}

// ===== 示例 15（纯文本/输出示例，非本语言代码，已注释） =====
// go run .          # 运行当前目录的 main 包
// go build          # 编译成可执行文件
// go build ./...    # 编译所有包
