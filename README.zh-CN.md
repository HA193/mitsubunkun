<p align="center">
  <img src="./assets/banner.webp" alt="Mitsubunkun" width="100%">
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/title-zh-CN-dark.png">
    <img width="470" src="./assets/title-zh-CN.png" alt="Mitsubunkun — 收藏喜欢的作品，按自己的方式听，记下值得重温的瞬间。">
  </picture>
</p>

<p align="center"><a href="https://github.com/HA193/mitsubunkun/releases/latest">下载 Windows 和 Android 版</a> · <a href="#docker">Docker 安装</a> · <a href="https://github.com/HA193/mitsubunkun-extensions/releases/latest">扩展</a> · <a href="https://github.com/HA193/mitsubunkun-addon/releases/latest">附加组件</a></p>
<p align="center"><sub><a href="./README.md">한국어</a> | <a href="./README.ja.md">日本語</a> | <a href="./README.en.md">English</a> | <strong>简体中文</strong> | <a href="./README.zh-TW.md">繁體中文</a></sub></p>

---

https://github.com/user-attachments/assets/7daf2043-6032-40fb-8107-d8b48ce8913e

<p align="center"><sub><a href="https://youtu.be/6ua4CEJxLkg">在 YouTube 上观看 · 4K 60fps</a></sub></p>

**Mitsubunkun** 是一个私人音声库。你可以把 ASMR 和同人音声作品收在一起，打开浏览器就能听。

名字取自日语里的「三つ分（みっつぶん）」，意思是“三份”，后面再加上表示亲近的称呼「君（くん）」。为什么是三份？因为听同人音声时，我最希望有人能帮我搞定这三件事。

### 第一件，把作品都收好

“我记得是她一个人配的，背景里还有雨声……到底叫啥来着？”

作品散在好几个硬盘上也能一起搜。选好声优，限定单人出演，再加上雨声标签。常用的搜索条件可以保存下来，也可以直接做成智能播放列表。

以前在 Kikoeru 写的评论，导出后也能在这里导入，变成对应作品的笔记。

### 第二件，想怎么听就怎么听

睡前想让声音再贴近耳朵一点。有时候又只想把喜欢的那句台词听上十遍。

高级音频播放器可以分别调节声音的位置和音色，用 A–B 循环反复听某一段。还可以把字幕放在画中画小窗里，边听边挑下一部。

### 第三件，记下想再听一遍的瞬间

“这段我超喜欢。”可要问我在第几轨、第几分钟，那就真想不起来了。

听到这里打个**时间戳**，顺手写一句“在右耳边轻轻笑了一下”。下次点一下这条笔记，就能回到那一秒。

| 声像调节 | 时间戳和笔记 | 分时段收听统计 |
| :---: | :---: | :---: |
| [![声像调节](./assets/spatial.jpg)](./assets/spatial.jpg) | [![时间戳和笔记](./assets/timestamp.jpg)](./assets/timestamp.jpg) | [![分时段收听统计](./assets/listening.jpg)](./assets/listening.jpg) |

### 怎么就自己写了一个？

我一开始用的也是 Kikoeru。当时的心路历程大概是这样的。

> “靠，怎么总觉得还差点儿什么。”<br>
> “这儿加一点那儿加一点，结果他妈的卡成狗了。得，彻底搞砸了。”<br>
> “算了，老子干脆自己从头写一个。”

于是就动手了。至于“要不再加个这个”的毛病，到现在也没改掉。

所以现在，从怎么找作品、怎么听，到按下播放键时按钮怎么动，都能自己调了。

<details>
<summary><strong>还能干点什么？</strong></summary>

- **字幕和翻译**　从音频生成字幕，直接翻译作品简介和音轨标题。可以选择本地 AI 或外部服务。
- **个性化**　从高级主题的 312 套预设里选一套，再分别调整背景、作品卡片、标志、按钮动效和页面转场。
- **视频播放**　加载字幕，调节播放速度和字幕同步，也可以开小窗边看边做别的事。
- **出门随身听**　把想听的作品提前离线保存，或用省流量模式调整传输质量。
- **其他播放器**　在服务器上开启 OpenSubsonic 或 Jellyfin API，就能用兼容的客户端访问音声库。

部分功能需要先在**扩展管理**里安装对应扩展。要在 Windows 或 Android 设备上本地处理，有时还需要[附加组件](https://github.com/HA193/mitsubunkun-addon/releases/latest)。

</details>

## 下载 Windows 和 Android 版

**Windows**　从 [Releases](https://github.com/HA193/mitsubunkun/releases/latest) 下载并安装 `mitsubunkun_版本号.exe`，然后启动服务器。

**Android**　从 [Releases](https://github.com/HA193/mitsubunkun/releases/latest) 下载并安装 `Mitsubunkun-Server-Android-版本号.apk`，在应用里启动服务器。

如果服务器已经在其他设备上运行，直接用浏览器打开服务器地址即可。

---

<a id="docker"></a>

## Docker

使用 x86-64 Linux 电脑或 NAS 时，可以用 [Docker Hub 镜像](https://hub.docker.com/r/thzhth/mitsubunkun)。应用、PostgreSQL 18、用于登录 DLsite 的 Chromium 和 noVNC 都在一个容器里运行。

做好准备后，**① 命令行**和 **② Compose** 任选一种。下方示例在 Linux 终端执行，作品目录以只读方式挂载。

### 准备工作

1. 新建一个目录，把 [chromium-seccomp.json](./docker/chromium-seccomp.json) 的原始文件下载到里面。这是内置浏览器需要的 [Docker 安全配置文件](https://docs.docker.com/engine/security/seccomp/)。
2. 安装 OpenSSL 后，在这个目录下运行以下命令。如果已有配置文件，请跳过这一步。命令不会覆盖已有文件。

```sh
(
  set -euC
  umask 077
  setup_token=$(openssl rand -hex 32)
  browser_password=$(openssl rand -hex 32)
  printf '%s\n' \
    "MITSUBUNKUN_SETUP_TOKEN=$setup_token" \
    "MITSUBUNKUN_BROWSER_PASSWORD=$browser_password" \
    'MITSUBUNKUN_BROWSER_USERNAME=mitsubunkun' \
    'TZ=Asia/Seoul' > mitsubunkun.env
)
```

`mitsubunkun.env` 第一行等号后面是首次注册管理员用的**安装令牌**，第二行的值是 **noVNC 密码**。请妥善保管文件，不要上传到 GitHub。

### ① 用命令行创建容器

把 `/srv/asmr` 换成**服务器上实际存放作品的目录的绝对路径**，例如 NAS 上的 `/volume1/audio/ASMR`。

```sh
docker run -d \
  --name mitsubunkun \
  --platform linux/amd64 \
  --init --restart unless-stopped --stop-timeout 30 \
  --shm-size 512m \
  --security-opt no-new-privileges=true \
  --security-opt "seccomp=$PWD/chromium-seccomp.json" \
  --env-file ./mitsubunkun.env \
  -p 127.0.0.1:7530:7530 \
  -p 127.0.0.1:6080:6080 \
  --mount type=volume,source=mitsubunkun-data,target=/var/lib/postgresql \
  --mount "type=bind,source=/srv/asmr,target=/library,readonly" \
  thzhth/mitsubunkun:latest
```

启动后直接跳到[首次登录和添加作品](#first-run)。

### ② 用 Docker Compose 创建容器

下载 [compose.yaml](./docker/compose.yaml) 到同一目录，或把以下内容保存为该文件。把 `source` 中的 `/srv/asmr` 换成实际的作品目录。

```yaml
services:
  mitsubunkun:
    image: thzhth/mitsubunkun:latest
    platform: linux/amd64
    container_name: mitsubunkun
    init: true
    restart: unless-stopped
    stop_grace_period: 30s
    shm_size: 512m
    security_opt:
      - no-new-privileges:true
      - seccomp:./chromium-seccomp.json
    env_file:
      - ./mitsubunkun.env
    ports:
      - "127.0.0.1:7530:7530"
      - "127.0.0.1:6080:6080"
    volumes:
      - data:/var/lib/postgresql
      - type: bind
        source: /srv/asmr
        target: /library
        read_only: true
        bind:
          create_host_path: false

volumes:
  data:
    name: mitsubunkun-data
```

在存放 `compose.yaml`、`mitsubunkun.env` 和 `chromium-seccomp.json` 的目录中执行以下命令。

```sh
docker compose up -d --wait
```

<a id="first-run"></a>

### 首次登录和添加作品

1. 在运行服务器的电脑上打开 [http://127.0.0.1:7530](http://127.0.0.1:7530)。
2. 输入安装令牌，创建管理员账号。
3. 在**系统 → 存储 → 添加存储**中选择**本地文件夹**。
4. 填入 `/library`，保存后点击**扫描**。主机上的 `/srv/asmr` 在容器内对应 `/library`。

> **如果使用 NAS**<br>
> 示例只允许从服务器本机访问。如果支持 SSH，在电脑上把下面的用户名和 NAS 地址换成自己的再执行。保持终端开启，用电脑浏览器打开上面的网址。
>
> ```sh
> ssh -N -L 7530:127.0.0.1:7530 -L 6080:127.0.0.1:6080 user@nas
> ```

### 环境变量

在 `mitsubunkun.env` 中每行填一项，格式为 `名称=值`。准备工作中已生成两个必填项。

| 变量 | 默认值或要求 | 用途 |
| --- | --- | --- |
| `MITSUBUNKUN_SETUP_TOKEN` | 必填，32～64 位十六进制数 | 首次注册管理员。以后启动容器时也要保留。 |
| `MITSUBUNKUN_BROWSER_PASSWORD` | 必填，UTF-8 编码 1～72 字节 | 登录 DLsite 用的 noVNC 密码，独立于应用账号。即使不用 noVNC 也要设置。 |
| `MITSUBUNKUN_BROWSER_USERNAME` | `mitsubunkun` | noVNC 用户名。 |
| `TZ` | 示例为 `Asia/Seoul` | 容器时区。 |
| `MITSUBUNKUN_DLSITE` | `true` | 设为 `false` 可关闭 DLsite 作品信息查询。 |
| `MITSUBUNKUN_DLSITE_LOCALE` | `ja_JP` | DLsite 初始语言。也支持 `ko_KR`、`en_US`、`zh_CN` 和 `zh_TW`。 |
| `MITSUBUNKUN_CHROMIUM_AUTO_UPDATE` | `true` | 是否自动更新内置 Chromium。 |
| `MITSUBUNKUN_BROWSER_PORT` | `6080` | noVNC 链接使用的外部端口。请与主机映射的端口保持一致。 |
| `MITSUBUNKUN_ALLOWED_HOSTS` | 可选 | 额外允许访问的主机名或 IP 地址，以英文逗号分隔，例如 `asmr.example.com`。 |

### 端口和数据存储

- **应用**使用 `7530`，**noVNC** 使用 `6080`。要改用 `8530` 访问应用，请映射为 `127.0.0.1:8530:7530`，然后打开 [http://127.0.0.1:8530](http://127.0.0.1:8530)。[端口映射说明](https://docs.docker.com/engine/network/port-publishing/)
- **作品原件**通过[只读挂载](https://docs.docker.com/engine/storage/bind-mounts/)保护。如果需要用应用往该目录添加文件，请去掉 `,readonly` 或将 Compose 的 `read_only` 改为 `false`，并检查写入权限。
- **账号、设置和音声库记录**存放在 `mitsubunkun-data` 卷中。更新前先备份并保留这个卷。两种安装方式不能同时使用同一个卷。

### 更新

如果使用 Compose，请在安装目录下执行以下命令。

```sh
docker compose pull
docker compose up -d --wait
```

如果用 `docker run` 安装，先执行 `docker pull thzhth/mitsubunkun:latest`，再停止旧容器，**只替换容器**。沿用原来的卷名、作品目录和环境变量文件。

