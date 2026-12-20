# 01 Docker 是什么，怎么装好

这章解决一件事：搞明白 Docker 到底是干嘛的，然后在你的电脑上把它装起来，跑通第一个容器。

## 它解决什么问题

你写了个程序，自己电脑上跑得好好的，发给同学，他那边一运行就报错：缺个库、版本不对、系统不一样。以前每换一台机器就要重新配一遍环境，配到怀疑人生。

Docker 的思路很直接：把程序、它依赖的库、配置文件，连同运行环境，一起打成个包。这个包叫**镜像**。到了任何装了 Docker 的机器上，拿过来就能跑。

所以它对外一致的说法是："在我这能跑，在你那也能跑。"

## 镜像和容器，别搞混

- **镜像（image）**：打包好的只读模板。像一张系统安装盘。
- **容器（container）**：从镜像启动出来的运行实例。像用那张盘装出来的一台能用的电脑。

一个镜像可以同时起好几个容器，各自独立，互不干扰。

镜像内部是分层的，每一层是文件系统的一次修改。改了什么，下次只传变的那层。容器跑起来以后写的数据放在最上面一层，**容器一删，这层就没了**——要留住数据得挂卷，下一章细讲。

## 它和虚拟机不是一回事

虚拟机是模拟一整台电脑，里面有自己的操作系统内核，占几个 G 内存，启动要几分钟。

容器共用你机器的内核，只隔离进程和文件系统，占几十 M 内存，启动一两秒。

代价是隔离性没虚拟机那么强，容器里跑的进程说到底还是你这台机器上的进程。

还有个容易搞混的点：Windows 和 macOS 上的 Docker 底层其实跑了一台小型 Linux 虚拟机（Windows 用 WSL2，macOS 用虚拟化框架），因为容器这套东西原生是 Linux 上的。你在 Windows 上敲 `docker run`，实际是在那台小 Linux 里跑的。

## 装 Docker

### Windows

要求：Windows 10 2004 以上或 Windows 11，64 位，BIOS 里开了虚拟化（Intel VT-x 或 AMD-V）。大多数新电脑默认开着。

1. 以管理员身份打开 PowerShell，装 WSL2：

   ```powershell
   wsl --install
   ```

   装完重启。

2. 去 Docker 官网下 **Docker Desktop for Windows**，双击安装，装完再重启一次。
3. 打开 Docker Desktop，等左下角的状态变成绿色（运行中）。
4. 打开 PowerShell 或终端验证：

   ```powershell
   docker version
   docker run hello-world
   ```

看到版本信息和一段 "Hello from Docker!" 就是好了。

### macOS

去官网下 Docker Desktop。苹果自研芯片（M1 往后）和 Intel 芯片的安装包不一样，别下错。

装完打开，等菜单栏的鲸鱼图标不再转圈。

不想用 Docker Desktop 的，可以装 [OrbStack](https://orbstack.dev/) 或 `colima`，更轻，命令完全一样。

### Linux（以 Ubuntu / Debian 为例）

```bash
# 官方一键安装脚本
curl -fsSL https://get.docker.com | sudo sh

# 让 Docker 开机自启并立刻启动
sudo systemctl enable --now docker

# 把当前用户加进 docker 组，以后敲 docker 不用每次 sudo
sudo usermod -aG docker $USER
```

加完组要**退出重新登录**才生效。

不想用脚本的，按 Docker 官方文档添加 apt 仓库再 `apt install docker-ce`，效果一样。

## 跑通第一个容器

```bash
docker run hello-world
```

发生了什么：

1. 本地没有 `hello-world` 这个镜像，Docker 去镜像仓库拉了一份下来。
2. 从镜像起了一个容器，运行里面的程序，打印那段话。
3. 程序跑完退出，容器也跟着停了。

看到 "Hello from Docker!"，环境就算配好了。

## 常见坑

- **Windows 上装不上，提示要开虚拟化**：进 BIOS 把 Intel VT-x / AMD-V 打开。开完还是不行，检查"启用或关闭 Windows 功能"里有没有勾"适用于 Linux 的 Windows 子系统"和"虚拟机平台"。
- **Windows 提示 WSL 版本太旧**：管理员 PowerShell 敲 `wsl --update`，再重启 Docker Desktop。
- **Linux 上报 `permission denied while trying to connect to the Docker daemon socket`**：当前用户不在 docker 组里，或者加完组没重新登录。
- **C 盘（或 macOS 磁盘）空间越来越少**：镜像和容器都挺占地方。用 `docker system df` 看谁占得多，再按第二章的方法清。
- **Docker Desktop 启动慢**：正常，头一次要起虚拟机，之后快一些。

## 小结

- 镜像是打包好的模板，容器是镜像跑起来的实例；一个镜像能起多个容器。
- 容器删了，里面新写的数据就没了，重要的数据要挂卷。
- 容器比虚拟机轻，但在 Windows/macOS 上底下还是有一台 Linux 虚拟机。
- Windows 装 Docker Desktop 的前提是 WSL2 和虚拟化都正常。
- `docker run hello-world` 能跑通，说明装好了。

## 练一下

1. 在自己的系统上装好 Docker，跑通 `docker run hello-world`。
2. 敲 `docker ps -a`，找到刚才那个已经退出的 hello-world 容器，看看它的状态。
3. 敲 `docker images`，看看拉下来的 hello-world 镜像多大。
