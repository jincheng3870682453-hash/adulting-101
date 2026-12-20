// 10 并发：goroutine 与 channel —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
package main

import (
    "fmt"
    "time"
)

func 冲咖啡(名字 string) {
    for i := 1; i <= 3; i++ {
        fmt.Println(名字, "第", i, "杯")
        time.Sleep(500 * time.Millisecond)   // 休息半秒
    }
}

func main() {
    go 冲咖啡("美式")     // 开一个 goroutine
    go 冲咖啡("拿铁")     // 再开一个，两个同时进行

    time.Sleep(2 * time.Second)   // 等它们干完
    fmt.Println("都做好了")
}

// ===== 示例 2 =====
func 冲咖啡(名字 string, 结果 chan string) {
    time.Sleep(1 * time.Second)
    结果 <- 名字 + " 做好了"   // 往管道里塞数据
}

func main() {
    结果 := make(chan string)   // 创建一个管道

    go 冲咖啡("美式", 结果)
    go 冲咖啡("拿铁", 结果)

    msg1 := <-结果   // 从管道取数据，会等直到有人塞进来
    msg2 := <-结果
    fmt.Println(msg1)
    fmt.Println(msg2)
}

// ===== 示例 3（错误示范，已注释，别直接运行） =====
// 管道 := make(chan int, 3)   // 容量 3
// 管道 <- 1
// 管道 <- 2
// 管道 <- 3
// 管道 <- 4   // ❌ 阻塞！管道满了，没人取就一直等

// ===== 示例 4 =====
func 生产(结果 chan int) {
    for i := 1; i <= 5; i++ {
        结果 <- i
    }
    close(结果)   // 关闭
}

func main() {
    结果 := make(chan int)
    go 生产(结果)

    for n := range 结果 {   // range 会一直取，直到管道关闭
        fmt.Println(n)
    }
}

// ===== 示例 5 =====
select {
case msg := <-管道1:
    fmt.Println("管道1：", msg)
case msg := <-管道2:
    fmt.Println("管道2：", msg)
case <-time.After(2 * time.Second):
    fmt.Println("超时了")
}

// ===== 示例 6（错误示范，已注释，别直接运行） =====
// 计数 := 0
// for i := 0; i < 1000; i++ {
//     go func() {
//         计数++      // ❌ 多个 goroutine 同时改，结果错乱
//     }()
// }

// ===== 示例 7 =====
结果 := make(chan int, 1000)
for i := 0; i < 1000; i++ {
    go func() { 结果 <- 1 }()
}
总和 := 0
for i := 0; i < 1000; i++ { 总和 += <-结果 }

// ===== 示例 8 =====
import "sync"

var 锁 sync.Mutex
锁.Lock()
计数++
锁.Unlock()

// ===== 示例 9 =====
package main

import (
    "fmt"
    "time"
)

func 处理订单(id int, 结果 chan string) {
    time.Sleep(time.Duration(id) * 200 * time.Millisecond)  // 模拟耗时
    结果 <- fmt.Sprintf("订单 %d 处理完成", id)
}

func main() {
    结果 := make(chan string)
    订单数 := 5

    for i := 1; i <= 订单数; i++ {
        go 处理订单(i, 结果)
    }

    for i := 0; i < 订单数; i++ {
        fmt.Println(<-结果)
    }
}
