# 03 标签、Issue 与看板：把项目管起来

代码能写了、能推了、CI 也会自动测了。下一步呢？项目一复杂，问题就冒出来：一堆 bug 谁先修、哪些做完了、下个版本要发啥。光靠嘴说和聊天记录，很快就乱成一锅粥。GitHub 自带一套项目管理工具，这一章讲标签、Issue、Projects 看板和里程碑怎么用。

## Issue：一切的起点

Issue 是「议题」，一个用来跟踪任务的帖子。bug、需求、想法、提问，都开一个 Issue。

上一章讲过怎么写一个好的 bug 报告（复现步骤 + 报错 + 环境）。这里补的是**怎么把 Issue 用成任务系统**。

一个 Issue 应该只讲一件事。「登录不了 + 顺便优化下首页 + 文档也要改」这种三合一 Issue，没法分配、没法标记完成状态。拆成三个。

Issue 有几个关键属性：

- **Assignee（负责人）**：指派给谁。一个任务得有人认领，不然谁都以为别人在做。
- **Labels（标签）**：给它分类，下面细讲。
- **Milestone（里程碑）**：归到哪个版本/阶段。
- **状态**：Open（开着）或 Closed（已关闭）。做完了就关，别留着一堆已完成的 Open Issue 假装 backlog 很丰满。

## 标签（Labels）：给 Issue 贴分类

标签就是贴在 Issue 上的彩色小条。点开 Issue 页面右侧的 `Labels` 就能加。仓库第一次用需要先建几个——`Settings` → `Labels` → `New label`，填名字、选颜色、写描述。

标签的学问在**怎么设计一套不乱的体系**。新手常犯的错是随手建一堆：`bug`、`BUG`、`重要`、`紧急`、`前端bug`……颜色乱七八糟，两个字一个意思，最后没人分得清。

我建议按「维度」分组，用前缀 + 冒号，一眼知道是哪一类：

**类型维度**（这是啥）：

```
type: bug        程序出错了
type: feature    新功能
type: docs       文档相关
type: question   提问
type: chore      杂活（升级依赖、重构）
```

**优先级维度**（多急）：

```
priority: high
priority: medium
priority: low
```

**状态维度**（做到哪了）：

```
status: in progress
status: needs review
status: blocked
```

**模块维度**（属于哪块）：

```
area: frontend
area: backend
area: database
```

这样设计的好处：一个 Issue 可以贴 `type: bug` + `priority: high` + `area: backend` 三个标签，三个维度一次说清。而且筛选时特别好用——点 `priority: high`，所有紧急问题一目了然。

颜色也有讲究：同组用相近色系（所有 priority 用红橙黄渐变，所有 type 用蓝紫绿），视觉上一眼分组。别一个组里五颜六色。

## 用标签筛选和搜索

标签建好了，用起来才值。仓库 Issue 列表页顶部有筛选框，也可以用搜索语法：

```
is:issue is:open label:"type: bug"      列出所有开着的 bug
is:issue label:"priority: high"         所有紧急议题
is:pr is:merged                         已合并的 PR
assignee:@me                            指派给我的
```

这套语法叫 GitHub Search，记几条常用的能省很多时间。`@me` 是个好东西，直接筛出「我的活」。

## 里程碑（Milestones）：按版本装任务

里程碑是把一批 Issue 打包成「一个阶段」的容器。比如你要发 v1.0，就把这个版本要做的 Issue 都归到 `v1.0` 里程碑下。

用法：Issue 页面右侧 `Milestone` 选一个。建里程碑在 `Issues` → `Milestones` → `New milestone`，填标题、描述、截止日期。

里程碑页面会显示进度条——10 个 Issue 关了 7 个，进度 70%。发版前看一眼就知道完成了没。它还能和 Release 关联，发版时自动把该里程碑下已关闭的 Issue 整理进更新日志。

小项目可以不折腾里程碑，标签够用了。但一旦有「按版本规划」的需求，它就派上用场。

## Projects 看板：把任务摆出来看

Projects 是 GitHub 的看板工具（类似 Trello）。它把 Issue 和 PR 变成一张张卡片，拖来拖去。

建一个 Project：`仓库 → Projects → New project`，选模板。最经典的是 **Basic Kanban**，三列：

```
Todo  |  In Progress  |  Done
```

每张卡片是一个 Issue。谁在做就拖到 In Progress，做完拖到 Done。团队开会时打开看板，谁在干啥、卡在哪，一眼看清。

更细的可以加列：`Backlog → Todo → In Progress → Review → Done`。加一个 Review 列很有用——「写完了但没人检查」和「真的完成」是两回事。

Projects 和标签配合：标签描述「是什么、多急、属于哪」，看板描述「现在在流程哪一步」。两个维度互补，别混着用。

## Issue 模板：让别人按格式提交

你肯定不想每次都教别人「bug 报告要写复现步骤」。做个模板，别人开 Issue 时自动填好框架。

在 `.github/ISSUE_TEMPLATE/` 下建 `bug_report.md`：

```markdown
---
name: Bug 报告
about: 报告一个程序错误
title: "[BUG] "
labels: type: bug
assignees: ''
---

## 描述
bug 是什么？

## 复现步骤
1.
2.
3.

## 期望结果
应该发生什么？

## 实际结果
实际发生了什么？

## 环境
- 操作系统：
- 版本：
- Python/Node 版本：
```

用户点「New issue」时会看到「Bug 报告」这个选项，点进去就是这张表，照着填就行。front matter（那两段 `---` 包着的部分）预填了标题前缀、标签，省得选。

再建一个 `feature_request.md` 收需求，一个 `config.yml` 设置模板页的说明文字。这样别人给你提东西，质量直接上一个台阶。

## 包（Packages）：把自己的库发出去

写了个好用的小库，想让别人 `pip install` 或 `npm install` 就能用？GitHub Packages 可以帮你托管，不用自己搭服务器。

### 先搞懂版本号：语义化版本

发包的第一个规矩是版本号。现在通用的是**语义化版本**（SemVer），格式 `主版本.次版本.补丁版本`，比如 `1.2.3`：

- **补丁版本**（第三位）：修 bug，兼容旧版。`1.2.3` → `1.2.4`。
- **次版本**（第二位）：加新功能，仍然兼容。`1.2.3` → `1.3.0`。
- **主版本**（第一位）： breaking change，不兼容了。`1.2.3` → `2.0.0`。

用户看到 `2.0.0` 就知道「这次升级可能要改我的代码」，看到 `1.2.4` 就知道「放心升，只是修了 bug」。这就是版本号的意义——它是一个承诺。

别用 `v1`、`final`、`2026版` 这种乱七八糟的。规则清晰，生态工具（pip、npm）才能帮你做依赖管理。

### 发布一个 npm 包（JavaScript）

假设你写了个工具库，想让别人这样装：`npm install @你的用户名/包名`。

第一步，`package.json` 里把包名改成带 scope 的形式，并指明发布源：

```json
{
  "name": "@yourname/coffee-utils",
  "version": "1.0.0",
  "publishConfig": {
    "registry": "https://npm.pkg.github.com"
  }
}
```

注意：包名必须以 `@你的用户名/` 开头，GitHub Packages 的硬性要求。

第二步，在项目根目录建 `.npmrc`：

```
@yourname:registry=https://npm.pkg.github.com
```

第三步，认证。本地发布要用个人访问令牌（PAT，勾选 `write:packages` 权限）。在项目里执行：

```bash
npm login --scope=@yourname --registry=https://npm.pkg.github.com
```

按提示输入用户名、token、邮箱。然后发布：

```bash
npm publish
```

别人安装时也需要配 `.npmrc` 指向 GitHub Packages，并用有 `read:packages` 权限的 token 认证（私有包才需要，公开包配置好 registry 即可）。

### 更省事的做法：用 Actions 自动发布

token 手动配来配去很烦。更稳的是让 CI 帮你发——打一个 Release tag，Actions 自动发包。这样 token 存在 Secrets 里，不用到处贴。

workflow 里关键几行（Node 版）：

```yaml
      - uses: actions/setup-node@v4
        with:
          node-version: "20"
          registry-url: https://npm.pkg.github.com
      - run: npm ci
      - run: npm publish
        env:
          NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

`secrets.GITHUB_TOKEN` 是 GitHub 自动发的，不用自己建。但要给这个 job 开写权限：

```yaml
permissions:
  contents: read
  packages: write
```

没写 `packages: write`，发布时会报 403。这是最常见的坑。

### Release：正式发布一个版本

Package 是「库」，Release 是「一次正式发布」。你在 GitHub 上点 `Releases` → `Draft a new release`：

- 选或建一个 tag，比如 `v1.0.0`（tag 名和版本号对应）。
- 写标题和更新说明（这版改了啥、修了哪些 bug）。
- 可以上传编译好的文件（zip、安装包）。
- 点 Publish release。

Release 的好处：用户能订阅通知、能下载打包好的东西、能看每个版本的历史。配合前面说的里程碑，发版时自动把已完成 Issue 整理进说明，省得手写。

## 常见坑

- **标签建了一堆没人用**：一开始别贪多，建三五个核心的（type/bug、priority/high 之类），用起来了再补。一堆空标签等于没有。
- **Issue 只有标题没内容**：别人（包括未来的你）看不懂。用模板强制填格式。
- **版本号乱写**：`1.0`、`final`、`最新`——生态工具不认。老老实实 `1.0.0`。
- **npm 包名没加 scope**：GitHub Packages 要求 `@用户名/包名`，不加就报 400。
- **发布报 403**： Actions 里忘了 `permissions: packages: write`，或者 PAT 没勾 `write:packages`。
- **把 token 提交进仓库**：`.npmrc` 里如果写了真实 token，务必加进 `.gitignore`。已经提交过的，立刻吊销重生成。
- **公开包谁都能看，但删不掉**：GitHub 上公开 Package 一旦发布不能删除（只能归档或改私有）。发布前确认名字没写错。

## 小结

- Issue 是任务单元，一件事一个，配负责人 + 标签 + 里程碑。
- 标签按维度分组：`type:` / `priority:` / `status:` / `area:`，同组同色系。
- 搜索语法 `is:issue is:open label:"..."`、`assignee:@me` 快速筛选。
- 里程碑按版本装 Issue，带进度条，可关联 Release。
- Projects 看板用 Todo/In Progress/Done 三列管流程；标签管「是什么」，看板管「在哪一步」。
- 版本号用语义化版本 `主.次.补丁`（1.2.3），升级规则明确。
- 发包：npm 包名带 `@用户名/` scope，配 registry，用 token 认证；Actions 里要开 `packages: write`。
- Release 是正式发布，配 tag 和更新说明，可自动整理已完成 Issue。

## 练习题

1. 给你的仓库设计一套标签：至少覆盖类型、优先级、状态三个维度，每个维度 3 个标签，颜色成组。
2. 建一个 `.github/ISSUE_TEMPLATE/bug_report.md` 模板，包含描述、复现步骤、期望/实际结果、环境五节。
3. 用搜索语法找出「指派给你的、开着的、高优先级 bug」，写出搜索式。
4. 建一个 Projects 看板，设 Todo / In Progress / Review / Done 四列，把一个 Issue 从 Todo 拖到 Done，体会流程。
5. 思考题：语义化版本 `1.2.3` 升到 `2.0.0` 意味着什么？为什么用户看到主版本号变化就要警惕？（提示：兼容性承诺。）
