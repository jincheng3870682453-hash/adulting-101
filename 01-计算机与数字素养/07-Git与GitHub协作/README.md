# Git 与 GitHub 协作：从版本管理到提 PR

五章，从"Git 是啥"一路讲到"跟陌生人一起写项目"。**想给开源项目提 PR 的，重点看第 01 章。**

- [Git 与版本管理](./00-Git与版本管理.md) — 给文件装个时光机
- [GitHub 从入门到协作](./01-GitHub从入门到协作.md) — 放代码到网上、提 Pull Request、开 Issue ⭐
- [GitHub Actions 与 CI 测试](./02-GitHub-Actions与CI测试.md) — 代码一推送就自动跑测试
- [GitHub 标签与项目管理](./03-GitHub标签与项目管理.md) — 标签、看板、包管理
- [GitHub 进阶与安全](./04-GitHub进阶与安全.md) — 进阶用法和安全坑

## 提 PR 到底怎么走

不想看完整章的，记住这条主线（细节在第 01 章）：

1. 在别人仓库点 **Fork**，复制一份到你账号下。
2. `git clone` 你**自己那份**到本地。
3. 开个分支：`git checkout -b 改个啥`。别在 main 上直接改。
4. 改完 `git add` + `git commit`，再 `git push`。
5. 回网页点 **Compare & pull request**，写清楚改了啥。
6. 等作者合并。他让你改就继续改，PR 会自动更新。

一个 PR 只干一件事。改错别字就别顺手重构整个项目，没人愿意 review 那种。

每章配套源码在同目录的 `-源代码` 文件里。
