# 03 用 Docker 部署一个服务

这章解决一件事：把上两章学的散命令收进一个配置文件，让服务能一直跑、开机自己起来，然后挪到服务器上。

## "部署"到底要多做哪几步

`docker run` 起个容器，等于临时开了个服务。真拿去用还差几件事：

- **在后台一直跑**，终端关了它也别停
- **机器重启后自己起来**
- **数据存在卷里**，容器删了还在
- **配置写进文件**，换台机器照着跑就行

前两条靠 `--restart`，后两条靠数据卷和 Compose。

## 先加个"死了自己爬起来"

```bash
docker run -d --name site --restart unless-stopped \
  -p 8080:80 \
  -v "$(pwd)/html:/usr/share/nginx/html:ro" \
  nginx:1.27-alpine
```

`--restart` 有几种值：

| 值 | 意思 |
|---|---|
| `no` | 默认，不自动重启 |
| `on-failure` | 非正常退出（报错退出）才重启 |
| `always` | 怎么退都重启，包括你手动停，机器重启后也会起来 |
| `unless-stopped` | 和 `always` 差不多，但你手动 `docker stop` 过之后，就不再自动起了 |

一般用 `unless-stopped`：崩了自己起来，你手动停了就尊重你。

## Compose：把命令写成文件

`docker run` 一长串参数，记不住，也传不了给别人。**Docker Compose** 让你把这一串写成 `docker-compose.yml`：

```yaml
services:
  web:
    image: nginx:1.27-alpine
    container_name: site
    ports:
      - "8080:80"
    volumes:
      - ./html:/usr/share/nginx/html:ro
    restart: unless-stopped
```

在项目目录下执行：

```bash
docker compose up -d      # 按文件起服务，-d 后台
docker compose ps         # 看状态
docker compose logs -f    # 跟着看日志
docker compose down       # 停掉并删除容器和网络（卷不动）
docker compose down -v    # 连卷一起删，数据就没了
docker compose pull       # 拉新镜像
docker compose up -d      # 用新镜像重建容器
```

Docker Desktop 和近几年的 Docker Engine 自带的是 `docker compose`（中间空格，v2）；老教程里的 `docker-compose`（带横线，v1）已经停了，看到不用跟。

## 自己打一个镜像

挂载本地目录适合开发，拿去服务器上部署时，镜像应该自己就带着网页文件。写个 `Dockerfile`：

```dockerfile
FROM nginx:1.27-alpine
COPY html/ /usr/share/nginx/html/
```

这两行意思是：以 Nginx 官方镜像为基础，把当前目录的 `html/` 拷进网页目录。

```bash
docker build -t my-site:1.0 .
docker run -d --name site -p 8080:80 my-site:1.0
```

`-t my-site:1.0` 给镜像起名和版本，末尾的 `.` 是"在当前目录找 Dockerfile"。

再给个 Python 服务的例子，重点在**顺序**：

```dockerfile
FROM python:3.12-slim
WORKDIR /app

# 先拷依赖清单、再安装
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# 最后拷源码
COPY . .
CMD ["python", "app.py"]
```

为什么把 `COPY requirements.txt` 放前面？Docker 按层缓存，依赖没变时改代码不会触发重新 `pip install`，构建快很多。要是把 `COPY . .` 放最前面，改一行代码就得重装一遍依赖。

旁边放一个 `.dockerignore`，别把垃圾拷进去：

```
.git
node_modules
__pycache__
.venv
*.log
```

否则镜像会白胖几十上百 MB，构建也更慢。

## 挪到服务器上

1. **准备一台 Linux 服务器**。云厂商买台 2 核 2G 的就行，选 Ubuntu 22.04/24.04。安全组里放行 22（SSH）、80、443。
2. **装 Docker**。按第一章 Linux 那一段来，加 docker 组，重新登录。
3. **把代码搞上去**。本地 `git push`，服务器 `git clone`；或者 `scp -r 项目目录 用户名@服务器IP:/home/用户名/`。
4. **起服务**：

   ```bash
   cd 项目目录
   docker compose up -d
   ```

5. **打开防火墙端口、浏览器访问**。`http://服务器IP:8080` 能开就是成了。
6. **绑域名**（可选）。域名服务商那里加一条 A 记录指向服务器 IP，等解析生效，用域名访问。

## 生产环境几件小事

- **数据库别把端口映射到公网**。只写 `expose` 或在 Compose 内部网络里互通，别写 `ports: "5432:5432"`；数据库只给后端容器连。
- **密码放 `.env`**，别写进 Dockerfile 和 git：

  ```yaml
  services:
    db:
      image: postgres:16-alpine
      environment:
        POSTGRES_PASSWORD: ${DB_PASSWORD}
  ```

  同目录建 `.env` 写 `DB_PASSWORD=你的密码`，`.gitignore` 里把 `.env` 加上。Dockerfile 里写 `ENV` 的密码，`docker history` 一眼能看到。
- **镜像标签写死**，别用 `latest`。
- **数据卷要备份**。卷在宿主机上是文件，重要数据定期用 `docker run --rm -v 卷名:/data -v "$(pwd)":/backup alpine tar czf /backup/backup.tar.gz -C /data .` 打一份 tar，或者用云厂商的快照。
- **更新流程**：改代码 → `docker compose build`（用现成镜像就是 `pull`）→ `docker compose up -d`。Compose 只会重建变了的服务。

## 常见坑

- **报 `bind: address already in use`**：宿主机端口被占了。`ss -lntp`（Linux）或 `netstat -ano`（Windows）查一下谁占的，要么停掉它，要么换映射左边的端口。
- **`depends_on` 不保证服务"准备好了"**：它只保证启动顺序，数据库还没初始化完，后端就已经在连了。稳妥点在后端里加重试，或者用健康检查 + `depends_on: condition: service_healthy`。
- **`docker compose down` 之后数据没了**：你是不是加了 `-v`。没加的话卷应该还在，`docker volume ls` 确认一下。
- **容器起完就退**：`docker compose logs 服务名` 看报错。最常见的是 Dockerfile 里 `CMD` 写错、端口被占、环境变量没给。
- **Dockerfile 构建慢、镜像特别大**：多半是 `.dockerignore` 没写，把 `node_modules`、`.git` 全打包进去了。
- **别随手给 `--privileged` 或把 `/var/run/docker.sock` 挂进容器**：等于把宿主机的 root 权限交出去，出事不是小事。

## 小结

- `--restart unless-stopped` 让容器崩了、机器重启了都能自己回来。
- Compose 把一串 `docker run` 收进一个 yml，`up -d`/`down`/`logs` 三件套最常用。
- 部署到服务器，镜像是用 Dockerfile 打出来的，不依赖你本地目录。
- Dockerfile 先拷依赖文件、装依赖，再拷代码，利用缓存。
- 密码放 `.env`，数据库别映射到公网，数据卷记得备份。

## 练一下

1. 在本机建个 `html/index.html`，用 Compose 把 Nginx 起在 8080，`docker compose down` 再 `up -d`，确认流程顺畅。
2. 写一个 Dockerfile 把 `html/` COPY 进镜像，构建 `my-site:1.0`，停掉挂载方式起的服务，改用这个镜像起，确认网页一样。
3. 加一个带 `restart: unless-stopped` 的服务，`docker kill` 它，等两秒 `docker ps` 看它是不是自己回来了。
4. 如果有服务器：把项目传上去，起服务，从公网 IP 访问成功。
