# 02 GitHub Actions 与 CI：让机器替你跑测试

你有没有过这种经历：代码在自己电脑上跑得好好的，一推上去，同事拉下来就报错——「我这里明明是好的」。原因千奇百怪：他少装了个包、Python 版本不一样、你忘了把新依赖写进 `requirements.txt`。这类「在我机器上是好的」的扯皮，CI 就是来终结它的。

## CI 到底是个啥

CI 是 Continuous Integration（持续集成）的缩写。听着唬人，说人话就是：

**你每次推代码，GitHub 自动开一台干净的电脑，把你的代码拉下来，装好环境，跑一遍测试，告诉你过没过。**

这台「干净的电脑」叫 Runner。它每次都是全新的，没有你电脑上那些乱七八糟的残留。所以「在我这里是好的」在这台机器上不成立——它只认你写进项目文件里的东西。

好处立刻显现：

- 忘了写依赖？CI 装不上，红给你看。
- 改坏了功能？测试挂掉，红给你看。
- 同事的代码和你的冲突？合并前 CI 先跑一遍，不通过就别合。

CI 是团队协作的守门员。一个人写小项目可以不用，但只要两人以上协作，它就是必需品。

GitHub 自带的这个自动化功能叫 **GitHub Actions**，配置文件放在项目根目录的 `.github/workflows/` 文件夹里，是 `.yml` 文件。

## 先写一个能跑的测试

CI 的核心是「跑测试」，所以得先有测试。用 Python 自带的 `pytest` 写个最简单的。

假设你的项目是这样：

```
coffee-shop/
├── calc.py
├── test_calc.py
└── requirements.txt
```

`calc.py` 是被测的代码：

```python
def 算总价(单价, 数量, 是否会员=False):
    小计 = 单价 * 数量
    return 小计 * 0.9 if 是否会员 else 小计
```

`test_calc.py` 是测试（文件名必须以 `test_` 开头，pytest 才认）：

```python
from calc import 算总价

def test_普通顾客():
    assert 算总价(25, 2) == 50

def test_会员折扣():
    assert 算总价(25, 2, True) == 45
```

`requirements.txt` 写依赖：

```
pytest
```

本地先跑一遍确认测试是好的：

```bash
pip install pytest
pytest
```

看到 `2 passed` 就成了。这步别跳过——**本地都跑不过的东西，别指望 CI 能救它**。

## 写第一个 workflow（CI 脚本）

在项目根目录建 `.github/workflows/ci.yml`，内容如下。这就是你要的「CI 测试小脚本」，可以直接抄：

```yaml
name: Python CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
          cache: pip

      - name: 安装依赖
        run: |
          python -m pip install --upgrade pip
          pip install -r requirements.txt

      - name: 跑测试
        run: pytest -q
```

就这么点东西，一个完整的 CI 流水线。把文件提交推上去：

```bash
git add .github/workflows/ci.yml
git commit -m "加入 CI 测试"
git push
```

然后去 GitHub 仓库页面点 `Actions` 标签，你会看到「Python CI」正在跑，绿色环保表示通过，红色叉号表示失败。点进去能看每一步的输出，跟你在终端里看到的一样。

## 把脚本拆开讲

YAML 看着像天书，其实就四块。

**`name`**：这个 workflow 显示的名字，随便起。

**`on`**：什么时候触发。这里配了两个事件——往 `main` 分支 push、以及有人提了指向 `main` 的 PR。第二个更重要：它保证「合并之前」测试先跑一遍，烂代码进不了主干。

其他常用触发：

```yaml
on:
  schedule:
    - cron: '0 9 * * 1'   # 每周一早上 9 点（UTC）跑
  workflow_dispatch:       # 加一个网页上的手动「运行」按钮
```

**`jobs`**：要干的活。一个 workflow 可以有多个 job，每个 job 是一台独立的机器。这里只有一个叫 `test` 的 job。

**`runs-on: ubuntu-latest`**：用哪台机器。Ubuntu 最常用，也可以写 `windows-latest`、`macos-latest`。

**`steps`**：这个 job 里按顺序执行的步骤。两种写法：

- `uses:`——引用别人写好的现成动作（action）。`actions/checkout@v4` 是把你的代码检出到机器上（没有这步，机器上是空的）；`actions/setup-python@v5` 是装 Python。`@v4`、`@v5` 是版本，跟着大版本号走。
- `run:`——直接执行 shell 命令。装依赖、跑测试都用它。

**两个容易踩的坑，先说：**

1. **Python 版本要加引号**：写 `"3.12"` 而不是 `3.12`。YAML 会把没引号的 `3.10` 读成数字 3.1，然后装了个不存在的版本，报一堆莫名其妙的错。
2. **`cache: pip`**：缓存下载过的包，让每次 CI 快很多。可选，但建议加。

## 版本矩阵：一次测多个 Python

你的库要支持 Python 3.10、3.11、3.12？别写三个 job，用矩阵，一次铺开：

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        python-version: ["3.10", "3.11", "3.12"]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: ${{ matrix.python-version }}
          cache: pip
      - run: pip install -r requirements.txt
      - run: pytest -q
```

`matrix` 让 GitHub 自动跑三个并行任务，每个用不同 Python 版本。`${{ matrix.python-version }}` 是取当前那次的值。`fail-fast: false` 表示「一个失败也把其他跑完」——不然一个挂了另外两个被取消，你不知道是不是全都坏了。

版本号记得都加引号。这是 YAML 里最经典的坑，我见过太多人在 `3.10` 上栽跟头。

## 加个代码检查

测试之外，还能让 CI 顺手查代码风格。用 `ruff`（现在 Python 圈最火的检查工具，比老的 flake8 快得多）：

```yaml
      - name: 安装依赖
        run: |
          pip install -r requirements.txt
          pip install ruff pytest

      - name: 检查代码风格
        run: ruff check .

      - name: 跑测试
        run: pytest -q
```

`ruff check .` 会揪出没用的导入、命名问题、潜在 bug。风格不达标就红。一开始可能报一堆，慢慢修，别想着一次全改完。

## 让 CI 顺手部署网页

CI 是「持续集成」，后面接上「持续部署」就是 CD。你的静态网页（HTML 或 Vue 打包产物）可以让 CI 自动部署到 GitHub Pages。

```yaml
      - name: 部署到 GitHub Pages
        uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

`publish_dir` 是打包后的目录（Vue 是 `dist`，普通 HTML 可能是 `.`）。每次 push，CI 测完自动把网页发布出去——你再也不用手动传文件。

`secrets.GITHUB_TOKEN` 是 GitHub 自动给你的令牌，不用自己生成，也不用写进代码。这点很重要，下面单说。

## 密钥：千万别写进配置文件

CI 里经常要用密码、API token 这类敏感信息。**绝对不能明文写进 yml**——仓库是公开的，等于把密码贴在大街上。

正确做法：仓库 `Settings` → `Secrets and variables` → `Actions` → `New repository secret`，把密钥存进去，起个名字比如 `DEPLOY_TOKEN`。然后在 yml 里引用：

```yaml
      - name: 部署
        run: ./deploy.sh
        env:
          API_TOKEN: ${{ secrets.DEPLOY_TOKEN }}
```

GitHub 在日志里会自动打码密钥的值，就算你不小心 `echo` 出来也只是显示 `***`。已经推上去的密钥怎么办？立刻去服务端吊销、重新生成——光从代码里删掉没用，Git 历史里还留着。

## 常见坑

- **CI 通过但本地失败，或反过来**：八成是环境不一致。看看 Python 版本、依赖版本对不对得上，有没有依赖没写进 `requirements.txt`。
- **workflow 改了没生效**：`.github/workflows/` 路径写错，或者文件缩进错了（YAML 对缩进极其敏感，必须用空格，别用 Tab）。去 Actions 页面看有没有报错解析。
- **`pip install` 找不到包**：CI 是干净环境，不会自动装你本地装过的东西。所有依赖必须写进 `requirements.txt`。
- **测试挂了但看不懂日志**：点进 Actions 的具体步骤，逐行看输出。报错信息一般在最后几行。
- **CI 跑得慢**：加 `cache: pip` 缓存依赖；测试太多可以用 `pytest-xdist` 并行跑（`pytest -n auto`）。
- **私有仓库里 CI 额度用完了**：免费账号每月有一定分钟数，小项目基本用不完。跑太多可以优化触发条件，别每次小改动都触发全套。

## 小结

- CI = 每次推代码，GitHub 自动在干净机器上装环境、跑测试、报结果。
- 配置文件放 `.github/workflows/ci.yml`，`on` 定触发时机，`jobs` 定任务，`steps` 定步骤。
- 最小可用脚本：`checkout@v4` → `setup-python@v5` → `pip install -r requirements.txt` → `pytest -q`。
- 版本号加引号（`"3.12"`），`matrix` 一次测多个版本，`ruff check` 查代码风格。
- 密钥存 `Secrets`，用 `${{ secrets.XXX }}` 引用，绝不写明文。
- 本地先跑通再交给 CI——CI 不是用来「发现问题」的，是用来「防止问题被合并」的。

## 练习题

1. 照着本章写一个 `calc.py` + `test_calc.py` + `ci.yml`，推到 GitHub，去 Actions 页面看它跑通（显示绿色）。
2. 故意把测试写错一个断言，push 上去，观察 CI 变红，点进去找到报错在哪一步。
3. 给 workflow 加上 `matrix`，测 3.10 / 3.11 / 3.12 三个版本，看看 Actions 页面上是不是出现三个并行任务。
4. 加一步 `ruff check .`，让你的代码通过风格检查；体会一下它揪出了你哪些坏习惯。
5. 思考题：为什么版本号 `"3.10"` 必须加引号？如果写成 `3.10`，YAML 会把它当成什么？（提示：数字 3.1。）
