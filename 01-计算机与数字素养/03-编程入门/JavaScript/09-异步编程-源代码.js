// 09 异步编程 —— 配套源代码
//
// 用法：这是本章示例的合集，按正文出现顺序排列，编号和正文代码块一一对应。
// · 每个示例都可以单独复制出来运行；整份文件不要直接当一个程序跑（不同示例之间可能有同名变量）；
// · 标了「错误示范」的示例已整段注释掉，它们是故意写错的，别取消注释；
// · 终端命令不是本语言代码，同样已注释掉，复制到终端里执行。

// ===== 示例 1 =====
console.log("1");
console.log("2");
console.log("3");
// 输出 1 2 3，从上到下，这是同步

console.log("A");
setTimeout(() => console.log("B"), 1000);  // 1 秒后执行
console.log("C");
// 输出 A C B —— B 被延后了，C 没等它

// ===== 示例 2 =====
下单(咖啡, (订单) => {
  支付(订单, (结果) => {
    取餐(结果.号, (餐) => {
      评价(餐, () => {
        console.log("完成");  // 层层嵌套，越来越缩进
      });
    });
  });
});

// ===== 示例 3 =====
const p = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("咖啡好了");   // 成功，调用 resolve
    // reject(new Error("机器故障"));  // 失败，调用 reject
  }, 1000);
});

p.then(结果 => console.log(结果))   // 成功时执行
 .catch(错误 => console.log(错误));  // 失败时执行

// ===== 示例 4 =====
下单(咖啡)
  .then(订单 => 支付(订单))
  .then(结果 => 取餐(结果.号))
  .then(餐 => console.log("完成：" + 餐))
  .catch(错误 => console.log("出错了：" + 错误));

// ===== 示例 5 =====
// Promise.resolve：把普通值包装成 Promise
Promise.resolve(22).then(v => console.log(v));  // 22

// Promise.all：并行执行多个 Promise，全部成功才继续
Promise.all([请求菜单(), 请求价格()])
  .then(([菜单, 价格]) => console.log(菜单, 价格));

// Promise.allSettled：等全部结束（不管成败）
Promise.allSettled([请求A(), 请求B()]).then(结果 => console.log(结果));

// ===== 示例 6 =====
async function 点单流程() {
  try {
    const 订单 = await 下单(咖啡);
    const 结果 = await 支付(订单);
    const 餐 = await 取餐(结果.号);
    console.log("完成：" + 餐);
  } catch (错误) {
    console.log("出错了：" + 错误);
  }
}
点单流程();

// ===== 示例 7 =====
async function 获取菜单() {
  try {
    const 响应 = await fetch("/api/menu");       // 发请求，等响应
    if (!响应.ok) throw new Error("请求失败");   // 检查 HTTP 状态
    const 数据 = await 响应.json();              // 解析 JSON（第 07 章）
    console.log(数据);
  } catch (错误) {
    console.log("出错：" + 错误.message);
  }
}

// ===== 示例 8 =====
console.log("同步1");
Promise.resolve().then(() => console.log("Promise回调"));
setTimeout(() => console.log("定时器回调"), 0);
console.log("同步2");
// 输出：同步1 → 同步2 → Promise回调 → 定时器回调

// ===== 示例 9 =====
console.log("1");
setTimeout(() => console.log("2"), 0);
console.log("3");

// ===== 示例 10 =====
step1((a) => {
  step2(a, (b) => {
    step3(b, (c) => console.log(c));
  });
});
