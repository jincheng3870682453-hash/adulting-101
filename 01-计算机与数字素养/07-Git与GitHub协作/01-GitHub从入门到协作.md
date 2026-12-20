# 01 GitHub：把代码放到网上，顺便找到全世界的人一起写

上一章 Git 那节末尾，我丢给你三行命令就过掉了远程仓库。不少人照着敲完，`git push` 一跑，屏幕蹦出一堆英文报错，当场懵掉——别慌，那三行只是冰山露出水面的一角。这一章把水下的东西捞上来，讲清楚 GitHub 到底是个啥、怎么把代码稳稳推上去、以及怎么跟陌生人一起改同一个项目。

先把一个最常见的糊涂账算清：**Git 和 GitHub 不是一回事。**

Git 是个装在你电脑上的软件，负责在本地存档、回退、开分支，断网也能用。GitHub 是个网站，把你的 Git 仓库存到网上，附带一堆网页功能。一个是工具，一个是平台，就像「相机」和「相册网站」的关系。你用相机（Git）拍照，传到相册网站（GitHub）给别人看。

## 为什么要放网上

本地 Git 已经能时光机了，为什么还往上传？三个实打实的理由。

**备份。** 笔记本丢了、进水了、被熊孩子摔了，本地仓库跟着一起没。推到 GitHub 上，换个电脑 clone 下来接着写，一行代码不丢。

**简历。** 你跟面试官说「我会写 Python」，对方信一半。你甩一个 GitHub 链接过去，里面有能跑的项目、有提交记录、有 README，说服力完全不一样。这年头程序员的 GitHub 就是作品集。

**协作。** 你自己写代码是一人作坊；想给开源项目修个 bug、跟同事一起做一个系统，就得靠平台把不同人的改动合起来。GitHub 干的就是这个。

## 注册与第一个仓库

去 `github.com` 注册，邮箱验证一下就能用。免费的个人账号足够你用到天荒地老，不用急着付费。

登录后点右上角 `+` → `New repository`，填三样东西：

- **仓库名**：小写字母、数字、连字符，比如 `my-coffee-shop`。别用中文和空格，命令行里敲起来会要命。
- **Public 还是 Private**：Public 全世界能看，Private 只有你和被邀请的人能看。个人作品建议 Public，公司代码选 Private。
- **勾不勾 README**：勾上，它会帮你生成一个 `README.md`。这文件的用处后面讲，先勾。

建完你会看到一个地址，长这样：`https://github.com/你的用户名/my-coffee-shop.git`。记住它，马上要用。

## 把本地代码推上去

假设你本地已经有个 Git 仓库（没建的回上一章看 `git init`）。在仓库目录里打开终端：

```bash
git remote add origin https://github.com/你的用户名/my-coffee-shop.git
git branch -M main
git push -u origin main
```

这三行得掰开讲，不然下次换个项目你还是不会。

`git remote add origin 地址`：给远程仓库起个代号叫 `origin`。为什么叫 origin？纯约定，你叫它 `upsteam`、`家里` 都行，但全世界都叫 origin，你也跟着叫，省心。这行只在每个项目里跑一次。

`git branch -M main`：把当前分支改名为 `main`。早年默认分支叫 `master`，现在 GitHub 改口叫 `main` 了，统一一下免得两边对不上。`-M` 是强制改名。

`git push -u origin main`：把本地的 main 推到 origin 上。`-u` 记住这个对应关系，之后你只敲 `git push` 就行，不用每次带一长串。

第一次 push 很可能弹出登录框或要你输 token。**注意：GitHub 早就不认密码了**，得用个人访问令牌（Personal Access Token）。生成路径：头像 → Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token，勾选 `repo` 权限，复制那串东西存好——它只显示一次。之后要输密码的地方粘它。

嫌每次输 token 烦？配 SSH 密钥，一劳永逸。这个我建议新手先忍一忍，用 token 跑通流程更重要，别一开始就被密钥配置劝退。

## clone：把别人的仓库搬到本地

看到别人的项目想跑跑看、想改，用 `clone`：

```bash
git clone https://github.com/别人的用户名/某个项目.git
```

跑完当前目录多出一个同名文件夹，里面是完整项目，连历史记录都给你拷来了。进到文件夹里就能改。

`clone` 和「下载 ZIP」的区别：ZIP 只是一堆文件，没有 `.git` 历史；clone 是连仓库带历史一起搬，你能 `git log` 看它改过啥。

## README：仓库的门面

别人点进你的仓库，第一眼看到的是 `README.md` 渲染出来的页面。这文件写得好不好，直接决定人家会不会往下看。

一份能用的 README 至少讲清四件事：

```markdown
# 咖啡点单小助手

一个用 Python 写的命令行点单程序。

## 能干什么
- 列出菜单
- 下单并算总价
- 保存订单到文件

## 怎么跑
1. 装 Python 3.10+
2. `git clone 本仓库地址`
3. `python main.py`

## 作者
小明，有问题开 Issue 找我。
```

别小看这几行。「怎么跑」那节尤其重要——我见过太多项目 README 只有一句「一个很有用的工具」，然后啥也不说，提问者开 Issue 问「怎么运行」，作者三天后回一句「看代码」。这种 README 等于没写。

README 用 Markdown 写，语法不熟的回 `01-文档与命名规范` 那个文件夹看 MD 那章。

## Pull Request：给别人的项目贡献代码

这是 GitHub 的灵魂，也是新手最怵的一块。我拆成场景讲。

你想给一个开源项目修个错别字。流程是这样：

**第一步，Fork。** 在别人仓库页面点右上角 `Fork`，GitHub 会在你账号下复制一份完整仓库。这份是你的，随便改。

**第二步，clone 你自己那份。** 注意地址是你账号下的，不是原作者的：

```bash
git clone https://github.com/你的用户名/某个项目.git
cd 某个项目
```

**第三步，开分支改。** 千万别直接在 main 上改，养成开分支的习惯：

```bash
git checkout -b fix-typo
# 改文件...
git add .
git commit -m "修正 README 里的错别字"
git push -u origin fix-typo
```

**第四步，提 PR。** 回到 GitHub 网页，你刚 push 完通常会看到「Compare & pull request」的黄色按钮，点它。写清楚你改了啥、为什么改，提交。

**第五步，等作者合并。** 作者 review 觉得没问题，点 Merge，你的改动就进原项目了。他可能留评论让你再改改，那就继续 commit 推到同一分支，PR 会自动更新。

个人项目里，团队成员一般不用 Fork，直接在同一仓库开分支、推上去、提 PR 就行。Fork 主要是给「没有写权限的外部贡献者」用的。

PR 的价值在于**改动看得见、能讨论、能回退**。比直接在主干上乱改强一万倍。

## Issue：报告问题和提需求

发现项目有 bug，或者想要个新功能，去仓库的 `Issues` 标签页点 `New issue`。

好的 issue 长这样：

```markdown
## 问题
点「下单」按钮后程序崩溃。

## 复现步骤
1. 运行 python main.py
2. 选「拿铁」
3. 输入数量 3
4. 报错

## 报错信息
KeyError: 'latte'

## 环境
Python 3.12 / Windows 11
```

「复现步骤 + 报错信息 + 环境」三件套，维护者拿到就能查。只写一句「你这个软件坏了，快修」，人家只能回你「怎么坏的？」。这不是刁难，是效率。

## GitHub 上几个顺手的功能

**GitHub Pages**：免费静态网站托管。仓库 Settings → Pages，选分支，你的 `index.html` 就能通过 `用户名.github.io/仓库名` 访问。做个个人主页、博客、项目展示，一分钱不花。我建议每个学完 HTML 的人都去建一个，比放在本地强——有链接能发给别人。

**Actions**： automating 的东西。简单说就是「代码一推送，GitHub 自动帮你跑测试、打包」。配置写在 `.github/workflows/` 里的 YAML 文件。新手现在不用碰，知道有这回事就行，等你写多了自然会用到。

**星标（Star）**：相当于收藏 + 点赞。看到好项目点个星，以后在个人主页能找回来，也是给作者的正反馈。

**Watch**：订阅更新。项目有新动态会通知你，别乱开，量大了会很吵。

## 常见坑

- **把密码、密钥提交上去。** 有人把 `.env`（里面有数据库密码）push 到公开仓库，几分钟内就被机器人扫走，账单能让你怀疑人生。写 `.gitignore` 排除 `.env`、`*.key`、`config_local.*`，提交前 `git status` 扫一眼。已经传上去了？立刻去改密码，光删文件没用——历史记录里还在。
- **commit message 写 "update"、"123"、"fix"。** 三个月后你翻 `git log`，一堆 "update"，根本不知道哪次干了啥。写人话：「加入登录校验」「修复下单崩溃」，就这几个字的事。
- **在大文件上翻车。** GitHub 单文件超过 100MB 会警告，超过 1GB 直接拒。视频、数据集别往仓库塞，用 Git LFS 或网盘。
- **Fork 后忘了同步上游。** 原项目更新了，你的 Fork 还是旧的。经常跑 `git remote add upstream 原仓库地址`，然后 `git fetch upstream` + `git merge upstream/main` 同步。
- **PR 一次改几千行。** 没人愿意 review 这种。一个 PR 就干一件事，改错别字别顺手重构整个项目。

## 小结

- Git 是本地工具，GitHub 是托管平台，两个东西。
- 推代码：`git remote add origin 地址` → `git branch -M main` → `git push -u origin main`，第一次只用跑一遍。
- GitHub 不认密码，用 token 或 SSH 密钥。
- `clone` 搬整个仓库带历史，比下载 ZIP 强。
- README 是门面，至少写清「能干什么 / 怎么跑 / 找谁」。
- 协作流程：Fork → clone → 开分支改 → push → 提 Pull Request → 等合并。
- Issue 要带复现步骤、报错、环境；提交前查 `.gitignore` 别泄密。

## 练习题

1. 注册 GitHub，建一个 Public 仓库，勾上 README。把本地一个已有小项目推上去，走一遍完整流程。
2. 在仓库里写一份 README，包含「能干什么 / 怎么跑 / 作者」三节，push 后到网页看渲染效果。
3. 找一个小开源项目（比如你用的某个库的官方文档仓库），只改一个错别字，走一遍 Fork → 分支 → PR 流程。别怕被拒，这是练习。
4. 给某个项目提一个 issue，按「复现步骤 + 报错 + 环境」格式写。看看维护者怎么回你。
5. 建一个仓库，启用 GitHub Pages，放一个 `index.html`，让 `用户名.github.io/仓库名` 能打开你的页面。
