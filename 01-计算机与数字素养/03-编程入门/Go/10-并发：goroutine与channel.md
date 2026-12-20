# 10 并发：goroutine 与 channel

这是 Go 的招牌能力。别的语言做并发要开线程、加锁、处理一堆麻烦事，Go 把它简化成两个东西：**goroutine**（轻量级线程）和 **channel**（配额通道）。Go 那句名言——「不要通过共享内存来通信，而要通过通信来共享内存」——讲的就是这套。

## goroutine：极轻的线程

在一个函数调用前加 `go` 关键字，它就在一个 goroutine 里跑：

```go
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
```

两个 `冲咖啡` 同时跑，你会看到「美式」和「拿铁」的输出交替出现。如果不用 `go`，就得等美式冲完才轮到拿铁，总共 3 秒；用了 goroutine，两个并行，1.5 秒就完事。

goroutine 比系统线程轻太多——一个 Go 程序同时跑几万个 goroutine 很正常，线程可扛不住。这是 Go 能做高并发服务的底气。

**注意 main 函数的特殊之处**：main 返回时，所有 goroutine 都被强制结束，不管它们干完没。上面的例子必须 `time.Sleep` 等一等，否则 main 一退出，goroutine 就被掐断，你什么都看不到。

## channel：goroutine 之间传数据的管道

光并行不够，还得让它们能配合、能传结果。channel 就是管道：

```go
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
```

拆解：

- `make(chan string)` 创建装 string 的管道。
- `结果 <- 数据` 往管道发送。
- `<-结果` 从管道接收。
- 接收是**阻塞**的——管道里没数据时，程序停在这等，不会往下跑。

这就巧妙地解决了「main 要等 goroutine 干完」的问题：不用 `time.Sleep` 瞎猜时间，直接等管道里的数据，来了就知道活干完了。

## 带缓冲的 channel

```go
管道 := make(chan int, 3)   // 容量 3
管道 <- 1
管道 <- 2
管道 <- 3
管道 <- 4   // ❌ 阻塞！管道满了，没人取就一直等
```

不写容量的是无缓冲管道，发送和接收必须同时就绪（一个塞一个取，配对成功）。带缓冲的像个小邮箱，能先存几个，取的人慢一点也不堵。

## 关闭管道和 range

发完了要关闭管道，接收方才知道「没更多数据了」：

```go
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
```

`for ... range 管道` 会自动等到管道关闭，比手动计数干净。不关闭管道就 range，会死锁（一直等，程序卡住）。

## select：同时等多个管道

```go
select {
case msg := <-管道1:
    fmt.Println("管道1：", msg)
case msg := <-管道2:
    fmt.Println("管道2：", msg)
case <-time.After(2 * time.Second):
    fmt.Println("超时了")
}
```

`select` 同时监听多个 case，哪个先就绪就执行哪个。`time.After` 用来做超时——防止程序永远卡在等待上。这是写网络程序时的常客。

## 数据竞争：为什么要用 channel

```go
计数 := 0
for i := 0; i < 1000; i++ {
    go func() {
        计数++      // ❌ 多个 goroutine 同时改，结果错乱
    }()
}
```

多个 goroutine 同时改一个变量，结果不可预测（可能不到 1000）。这叫**数据竞争**（data race）。

两个解法：

**用 channel 传数据，不共享变量**（Go 推荐）：

```go
结果 := make(chan int, 1000)
for i := 0; i < 1000; i++ {
    go func() { 结果 <- 1 }()
}
总和 := 0
for i := 0; i < 1000; i++ { 总和 += <-结果 }
```

**用互斥锁**保护共享变量：

```go
import "sync"

var 锁 sync.Mutex
锁.Lock()
计数++
锁.Unlock()
```

Go 提供了 `sync` 包，有 `Mutex`（互斥锁）、`WaitGroup`（等待一组 goroutine 完成）等工具。初学先理解 channel 的思路，锁知道有这回事。

写完后可以用 `go run -race 文件.go` 检测数据竞争，它会报告哪行出问题。这个工具在调试并发 bug 时非常好用。

## 一个实际的例子：并行处理订单

```go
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
```

5 个订单并行处理，总耗时取决于最慢的那个，而不是五个相加。这就是并发的威力。

## 常见坑

- main 退出时 goroutine 被强杀，忘了等待，看不到输出。
- 管道发送/接收阻塞，没有对应的另一方，导致死锁。
- 忘记 `close(管道)`，`range` 会永远等下去。
- 多个 goroutine 改同一变量不加保护，数据竞争，结果错乱。
- 循环里用 goroutine 时闭包捕获循环变量：`go func(){ fmt.Println(i) }()` 里所有 goroutine 看到的 i 可能都是最后的值。解法是把 i 当参数传进去：`go func(n int){...}(i)`。

## 小结

- `go 函数()` 启动 goroutine，轻量，能开上万个。
- main 返回会强杀所有 goroutine，要等待它们。
- `make(chan T)` 创建管道，`管道 <- 值` 发送，`<-管道` 接收（阻塞）。
- `close(管道)` 关闭，`for v := range 管道` 取到关闭为止。
- `select` 同时监听多个管道，`time.After` 做超时。
- 共享变量要加锁或用 channel，别裸改；用 `go run -race` 检测竞争。

## 练习题

1. 写两个 goroutine 分别打印 1~5 和 A~E，观察交替输出。
2. 用 channel 改造：主 goroutine 等两个goroutine 都发来「完成」消息再打印「全部结束」。
3. 创建容量 2 的缓冲 channel，塞 3 个元素，观察第 3 个阻塞（用超时 select 避免死锁）。
4. 写生产者往 channel 发 10 个数，消费者用 `range` 取，生产者发完 `close`。
5. 思考题：为什么循环里启动 goroutine 要用参数传 i，而不是直接用外面的 i？（提示：闭包捕获的是变量本身，不是当时的值。）
