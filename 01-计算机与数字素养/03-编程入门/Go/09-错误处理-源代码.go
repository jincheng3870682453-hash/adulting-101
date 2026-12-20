// 09 错误处理：Go 的「错误是普通值」 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
type error interface {
    Error() string
}

// ===== 示例 2 =====
import "errors"

err := errors.New("余额不足")
fmt.Println(err)   // 余额不足

// ===== 示例 3 =====
func 除法(a, b int) (int, error) {
    if b == 0 {
        return 0, errors.New("除数不能为 0")
    }
    return a / b, nil
}

// ===== 示例 4 =====
结果, err := 除法(10, 0)
if err != nil {
    fmt.Println("出错：", err)
    return
}
fmt.Println("结果：", 结果)

// ===== 示例 5 =====
package main

import (
    "fmt"
    "os"
)

func main() {
    内容, err := os.ReadFile("菜单.txt")
    if err != nil {
        fmt.Println("读取失败：", err)
        return
    }
    fmt.Println(string(内容))
}

// ===== 示例 6 =====
import "errors"

var 错误库存不足 = errors.New("库存不足")

if errors.Is(err, 错误库存不足) {
    fmt.Println("没货了")
}

// ===== 示例 7 =====
func 读配置() error {
    内容, err := os.ReadFile("config.txt")
    if err != nil {
        return fmt.Errorf("读配置失败：%w", err)
    }
    // ...
    return nil
}

// ===== 示例 8 =====
func 必须成功(路径 string) string {
    内容, err := os.ReadFile(路径)
    if err != nil {
        panic(err)   // 直接终止，除非上层 recover
    }
    return string(内容)
}

// ===== 示例 9 =====
func 保护() {
    defer func() {
        if r := recover(); r != nil {
            fmt.Println("捕获到崩溃：", r)
        }
    }()
    panic("出大事了")
}

// ===== 示例 10 =====
func 处理文件() error {
    文件, err := os.Open("菜单.txt")
    if err != nil {
        return err
    }
    defer 文件.Close()   // 函数结束前一定关闭

    // 一堆处理逻辑
    return nil
}

// ===== 示例 11 =====
package main

import (
    "errors"
    "fmt"
)

var 错误余额不足 = errors.New("余额不足")

func 取款(余额, 金额 float64) (float64, error) {
    if 金额 > 余额 {
        return 余额, 错误余额不足
    }
    return 余额 - 金额, nil
}

func main() {
    余额 := 100.0

    新余额, err := 取款(余额, 150)
    if errors.Is(err, 错误余额不足) {
        fmt.Println("取款失败：余额不够")
    } else if err != nil {
        fmt.Println("取款失败：", err)
    } else {
        fmt.Printf("取款成功，剩余 %.1f 元\n", 新余额)
    }
}
