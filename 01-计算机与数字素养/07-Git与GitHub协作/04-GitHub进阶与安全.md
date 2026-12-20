# 04 GitHub 进阶：徽章、安全与云开发环境

前面三章把 GitHub 的主干讲完了：推代码、协作、CI、项目管理、发包。这一章补几个「用着用着迟早碰到」的东西——README 顶部那些花花绿绿的小图标、依赖漏洞提醒、还有不用配环境就能写代码的云开发。都是实打实提升效率的家伙。

## README 徽章：一眼展示项目状态

你逛 GitHub 时肯定见过 README 顶部一排小图标：绿色的 `build passing`、覆盖率百分比、下载量。这些叫徽章（badge），本质是图片链接，指向一个会根据项目状态动态生成图片的服务。

最常见的三个：

**CI 状态徽章**——显示最近一次 CI 过没过。在仓库 `Actions` 页面找到你的 workflow，右上角有个 `Create status badge`，点开直接给你链接，复制到 README 顶部：

```markdown
![CI](https://github.com/你的用户名/仓库名/actions/workflows/ci.yml/badge.svg)
```

配上 CI，这个徽章会自动变绿或变红。别人一看就知道这项目是不是活的、代码能不能过测试。

**覆盖率徽章**——测试覆盖了多少代码。配合 `pytest-cov` + Codecov 这类服务：

```markdown
[![codecov](https://codecov.io/gh/用户名/仓库名/branch/main/graph/badge.svg)](https://codecov.io/gh/用户名/仓库名)
```

**PyPI/npm 版本徽章**——显示发布的版本号，点进去跳到包页面。

徽章别堆太多。三五个够了，堆一排反而显得项目没人维护——因为每个徽章都在提醒别人「你连这些都要靠图标证明」。CI + 版本，基本够用。

## 依赖安全：Dependabot

你写的 `requirements.txt`、`package.json` 里那些第三方库，会有漏洞。比如某个库被爆出严重漏洞，攻击者能利用它打进你的应用。你不可能天天盯着所有库的新闻。

Dependabot 是 GitHub 自带的「依赖管家」。它定期扫描你的依赖，发现新版本或有漏洞的版本，自动开 PR 帮你升级。

开启很简单：仓库 `Settings` → `Features` → 打开 `Dependabot alerts` 和 `Dependabot security updates`。还可以建一个 `.github/dependabot.yml` 精细配置：

```yaml
version: 2
updates:
  - package-ecosystem: "pip"
    directory: "/"
    schedule:
      interval: "weekly"
  - package-ecosystem: "github-actions"
    directory: "/"
    schedule:
      interval: "weekly"
```

这段的意思是：每周检查一次 Python 依赖和 Actions 版本，有更新就开 PR。开了之后你会看到 Dependabot 提的 PR，标题类似 `Bump requests from 2.28.0 to 2.31.0`，里面附带更新说明和安全公告。

怎么处理？看 CI——Dependabot 的 PR 也会触发你配的 CI 测试，测试全绿就合并，红了说明新版本破坏了你的代码，先不合。这就是 CI 和 Dependabot 配合的威力：**自动发现、自动验证，你只负责点合并**。

我的建议：小项目开着「安全更新」（只处理有漏洞的），别开「所有版本更新」——后者会天天给你提 PR，烦死。

## 密钥泄露与扫描

前面讲过密钥不能写进代码。但人总会手滑。GitHub 有 secret scanning（密钥扫描）：一旦你提交了看起来像 token、密码的东西，GitHub 会立刻告警，有些平台还会自动通知服务方吊销。

在 `Settings` → `Features` 里打开 `Secret scanning`。公开仓库免费。

真泄露了怎么办，步骤记牢：

1. **立刻去服务端吊销那个密钥**——这是第一步，别先想着删代码。
2. 重新生成一个新的。
3. 把新密钥存进 Secrets。
4. 清理 Git 历史里的旧密钥（用 `git filter-repo` 或 BFG 工具）——但记住，公开仓库被爬走的东西已经收不回来了，所以第 1 步才是关键。

「先吊销，再清理」这个顺序不能反。我见过有人发现泄露后忙着删文件、改历史，折腾半小时，那半小时里密钥一直有效。

## Codespaces：不用配环境的云端开发

换台电脑、临时用别人的机器、电脑性能太差跑不动项目——这些场景下，配环境能让人崩溃。Codespaces 是 GitHub 提供的云端开发环境：点一下，浏览器里（或本地 VS Code 里）直接开一个装好一切的 Linux 环境。

用法：仓库首页绿色 `Code` 按钮 → `Codespaces` 标签 → `Create codespace on main`。等几十秒，一个带 VS Code 的云端环境就开了，代码已经 clone 好。

环境怎么知道该装什么？靠仓库里的 `.devcontainer/devcontainer.json`：

```json
{
  "name": "Python 开发环境",
  "image": "mcr.microsoft.com/devcontainers/python:3.12",
  "postCreateCommand": "pip install -r requirements.txt",
  "extensions": ["ms-python.python"]
}
```

这个文件告诉 Codespaces：用 Python 3.12 的基础镜像，创建后自动装依赖，并预装 Python 插件。团队里配一次，所有人点开就是一模一样的环境——「在我这里是好的」问题从根上消失。

免费账号每月有一定时长的免费额度，个人玩玩够了。重度使用要付费，先用免费额度体验。

## 两个顺手的小技巧

**网页版直接编辑**：在 GitHub 仓库里按 `.`（英文句点键），会在浏览器里打开一个完整的 VS Code 编辑器，可以直接改文件、提交。临时改个错别字特别方便，不用 clone 到本地。

**仓库内快速跳转**：按 `t` 键，弹出文件搜索框，输入文件名回车就跳过去。大项目里找文件极快。这两个快捷键我天天用，知道的人不多。

## 小结

- 徽章是动态图片链接，CI 状态徽章从 Actions 页面直接生成，README 顶部放三五个够了。
- Dependabot 自动扫依赖漏洞、开升级 PR，配合 CI 自动验证；小项目只开「安全更新」。
- 密钥泄露先吊销服务端密钥，再清理历史——顺序不能反。
- Codespaces 是云端开发环境，靠 `.devcontainer/devcontainer.json` 定义环境，团队环境从此一致。
- 仓库页面按 `.` 开网页版编辑器，按 `t` 快速搜文件。

## 练习题

1. 给你的 README 加一个 CI 状态徽章（从 Actions 页面复制），push 后看它是否正确显示。
2. 打开仓库的 Dependabot alerts，看看有没有已报告的漏洞；建一个 `dependabot.yml`，配置每周检查 pip 依赖。
3. 模拟一次密钥泄露演练：假设你不小心提交了密码，写出正确的处理步骤（至少三步，注意顺序）。
4. 在仓库里建 `.devcontainer/devcontainer.json`，配置一个你常用语言的开发环境，用 Codespaces 打开验证。
5. 思考题：为什么发现密钥泄露后要「先吊销、再清理历史」，反过来行不行？（提示：想想公开仓库的爬虫和历史记录的传播。）
