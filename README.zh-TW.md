<p align="center">
  <img src="./assets/banner.webp" alt="Mitsubunkun" width="100%">
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/title-zh-TW-dark.png">
    <img width="470" src="./assets/title-zh-TW.png" alt="Mitsubunkun — 收藏喜歡的作品，用自己的方式聽，記下想再聽一次的瞬間。">
  </picture>
</p>

<p align="center"><a href="https://github.com/HA193/mitsubunkun/releases/latest">下載 Windows 與 Android 版</a> · <a href="#docker">Docker 安裝</a> · <a href="https://github.com/HA193/mitsubunkun-extensions/releases/latest">擴充功能</a> · <a href="https://github.com/HA193/mitsubunkun-addon/releases/latest">附加元件</a></p>
<p align="center"><sub><a href="./README.md">한국어</a> | <a href="./README.ja.md">日本語</a> | <a href="./README.en.md">English</a> | <a href="./README.zh-CN.md">简体中文</a> | <strong>繁體中文</strong></sub></p>

---

https://github.com/user-attachments/assets/4bcc4c9e-cde8-465b-ab2f-d34183cf0451

<p align="center"><sub><a href="https://youtu.be/Hr4tnW1m0KY">在 YouTube 上觀看 · 4K 60fps</a></sub></p>

**Mitsubunkun** 是你的私人音聲庫。把 ASMR 和同人音聲作品都收在一起，打開瀏覽器就能聽。

名字取自日文的「三つ分（みっつぶん）」，意思是「三份」，再加上親暱的稱呼「君（くん）」。會取這個名字，是因為聽同人音聲的時候，剛好有三件事讓我很想找個幫手。

### 第一件，整理收藏

「我記得是她一個人配的，背景還有雨聲……到底叫什麼名字啊？」

作品就算分散在好幾顆硬碟，也能一次搜尋。選好聲優，限定單人演出，再加上雨聲標籤。常用的搜尋條件可以存起來，也能直接做成智慧播放清單。

之前在 Kikoeru 寫過的評論也能匯出再匯入，變成每部作品底下的筆記。

### 第二件，想怎麼聽就怎麼聽

睡前想讓聲音再靠近耳朵一點。有時候，又只想把喜歡的那句台詞聽個十遍。

進階音訊播放器可以分別調整聲音的位置和音色，用 A–B 區間重播反覆聽某一段。也可以把字幕放進子母畫面，一邊聽一邊挑下一部作品。

### 第三件，記下想再聽一次的瞬間

「那段我超愛！」但到底是第幾軌的第幾分鐘，還真的想不起來。

聽到喜歡的地方就加個**時間戳記**，順手寫下「在右耳邊輕輕笑了一下」。下次點一下這則筆記，就能回到那一秒。

| 音像調整 | 時間戳記與筆記 | 各時段收聽統計 |
| :---: | :---: | :---: |
| [![音像調整](./assets/spatial.jpg)](./assets/spatial.jpg) | [![時間戳記與筆記](./assets/timestamp.jpg)](./assets/timestamp.jpg) | [![各時段收聽統計](./assets/listening.jpg)](./assets/listening.jpg) |

### 怎麼會想自己寫一套？

一開始我也是用 Kikoeru。當時的心路歷程大概是這樣。

> 「幹，怎麼用起來就是差那麼一點。」<br>
> 「東加西加，結果他媽的卡到爆。整套都被我搞爛了。」<br>
> 「算了，林北乾脆自己從頭寫一套。」

然後就真的動手寫了。至於「要不要再加個這個」的老毛病，到現在都還沒改掉。

所以現在，從怎麼找作品、怎麼聽，連按下播放鍵時按鈕怎麼動，都可以自己調。

<details>
<summary><strong>還能做些什麼？</strong></summary>

- **字幕與翻譯**　從音訊產生字幕，直接翻譯作品簡介和音軌名稱。可以選用本機 AI 或外部服務。
- **自訂外觀**　從進階主題的 312 組預設中挑一組，分別調整背景、作品卡片、標誌、按鈕動畫和頁面轉場。
- **影片播放**　載入字幕、調整播放速度和字幕時間，也能開小視窗邊看邊做別的事。
- **出門在外**　先把想聽的作品存到裝置上離線收聽，或在節省流量模式下調整串流品質。
- **其他播放器**　在伺服器啟用 OpenSubsonic 或 Jellyfin API，就可以用相容的 App 存取音聲庫。

部分功能需要先在**擴充功能管理**安裝對應的擴充功能。要在 Windows 或 Android 裝置上直接處理，有時還需要[附加元件](https://github.com/HA193/mitsubunkun-addon/releases/latest)。

</details>

## 下載 Windows 與 Android 版

**Windows**　從 [Releases](https://github.com/HA193/mitsubunkun/releases/latest) 下載並安裝 `mitsubunkun_版本號.exe`，再啟動伺服器。

**Android**　從 [Releases](https://github.com/HA193/mitsubunkun/releases/latest) 下載並安裝 `Mitsubunkun-Server-Android-版本號.apk`，在 App 裡啟動伺服器。

若已有其他裝置在跑伺服器，直接用瀏覽器開啟伺服器網址即可。

---

<a id="docker"></a>

## Docker

使用 x86-64 Linux 電腦或 NAS 時，可以選用 [Docker Hub 映像檔](https://hub.docker.com/r/thzhth/mitsubunkun)。應用程式、PostgreSQL 18、登入 DLsite 用的 Chromium 和 noVNC 都在同一個容器執行。

完成事前準備後，從**① 指令**和 **② Compose** 擇一即可。以下範例在 Linux 終端機執行，作品資料夾以唯讀方式掛載。

### 事前準備

1. 建立新資料夾，把 [chromium-seccomp.json](./docker/chromium-seccomp.json) 的原始檔下載到裡面。這是內建瀏覽器需要的 [Docker 安全性設定檔](https://docs.docker.com/engine/security/seccomp/)。
2. 安裝 OpenSSL 後，在這個資料夾執行以下指令。若已有設定檔，請略過這一步。指令不會覆寫現有檔案。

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

`mitsubunkun.env` 第一行等號後面是首次註冊管理員用的**安裝權杖**，第二行的值是 **noVNC 密碼**。請妥善保管檔案，不要上傳到 GitHub。

### ① 用指令建立容器

把 `/srv/asmr` 改成**伺服器上作品資料夾的絕對路徑**，例如 NAS 上的 `/volume1/audio/ASMR`。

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

啟動後直接跳到[首次登入與新增作品](#first-run)。

### ② 用 Docker Compose 建立容器

把 [compose.yaml](./docker/compose.yaml) 下載到同一個資料夾，或將以下內容另存為這個檔名。把 `source` 的 `/srv/asmr` 改成實際的作品資料夾。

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

在存放 `compose.yaml`、`mitsubunkun.env` 和 `chromium-seccomp.json` 的資料夾執行以下指令。

```sh
docker compose up -d --wait
```

<a id="first-run"></a>

### 首次登入與新增作品

1. 在執行伺服器的電腦上開啟 [http://127.0.0.1:7530](http://127.0.0.1:7530)。
2. 輸入安裝權杖，建立管理員帳號。
3. 在**系統 → 儲存空間 → 新增儲存空間**選擇**本機資料夾**。
4. 輸入 `/library`，儲存後點選**掃描**。主機的 `/srv/asmr` 在容器裡對應到 `/library`。

> **用 NAS 架設的話**<br>
> 範例只允許從伺服器本機連線。若可使用 SSH，請在電腦上把下面的使用者名稱和 NAS 位址改成自己的再執行。保持終端機開啟，用電腦的瀏覽器開啟上方網址。
>
> ```sh
> ssh -N -L 7530:127.0.0.1:7530 -L 6080:127.0.0.1:6080 user@nas
> ```

### 環境變數

在 `mitsubunkun.env` 每行填一項，格式為 `名稱=值`。事前準備已產生兩個必填項目。

| 變數 | 預設值或條件 | 用途 |
| --- | --- | --- |
| `MITSUBUNKUN_SETUP_TOKEN` | 必填，32～64 位十六進位數字 | 首次註冊管理員。往後啟動容器時仍須保留。 |
| `MITSUBUNKUN_BROWSER_PASSWORD` | 必填，UTF-8 編碼 1～72 位元組 | 登入 DLsite 用的 noVNC 密碼，與應用程式帳號分開。即使不用 noVNC 也要設定。 |
| `MITSUBUNKUN_BROWSER_USERNAME` | `mitsubunkun` | noVNC 使用者名稱。 |
| `TZ` | 範例為 `Asia/Seoul` | 容器時區。 |
| `MITSUBUNKUN_DLSITE` | `true` | 設為 `false` 即可關閉 DLsite 作品資訊查詢。 |
| `MITSUBUNKUN_DLSITE_LOCALE` | `ja_JP` | DLsite 初始語言。也支援 `ko_KR`、`en_US`、`zh_CN` 和 `zh_TW`。 |
| `MITSUBUNKUN_CHROMIUM_AUTO_UPDATE` | `true` | 是否自動更新內建 Chromium。 |
| `MITSUBUNKUN_BROWSER_PORT` | `6080` | noVNC 連結使用的外部連接埠。請與主機對應的連接埠設成一致。 |
| `MITSUBUNKUN_ALLOWED_HOSTS` | 選填 | 額外允許的主機名稱或 IP 位址，用半形逗號隔開，例如 `asmr.example.com`。 |

### 連接埠與資料儲存

- **應用程式**使用 `7530`，**noVNC** 使用 `6080`。若要改用 `8530`，請對應為 `127.0.0.1:8530:7530`，再開啟 [http://127.0.0.1:8530](http://127.0.0.1:8530)。[連接埠對應說明](https://docs.docker.com/engine/network/port-publishing/)
- **作品原始檔**透過[唯讀掛載](https://docs.docker.com/engine/storage/bind-mounts/)保護。若要從應用程式直接新增檔案，請移除 `,readonly` 或將 Compose 的 `read_only` 改為 `false`，並確認有寫入權限。
- **帳號、設定和音聲庫紀錄**保存在 `mitsubunkun-data` 磁碟區。更新前請先備份並保留這個磁碟區。兩種安裝方式請勿同時使用同一個磁碟區。

### 更新

使用 Compose 時，請在安裝資料夾執行以下指令。

```sh
docker compose pull
docker compose up -d --wait
```

使用 `docker run` 安裝時，請先執行 `docker pull thzhth/mitsubunkun:latest`，接著停止舊容器，**只換掉容器**。沿用原本的磁碟區名稱、作品資料夾和環境變數檔。

