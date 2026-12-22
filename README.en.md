<p align="center">
  <img src="./assets/banner.webp" alt="Mitsubunkun" width="100%">
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/title-en-dark.png">
    <img width="470" src="./assets/title-en.png" alt="Mitsubunkun — Collect what you love. Listen your way. Save the moments that stick.">
  </picture>
</p>

<p align="center"><a href="https://github.com/HA193/mitsubunkun/releases/latest">Windows and Android downloads</a> · <a href="#docker">Install with Docker</a> · <a href="https://github.com/HA193/mitsubunkun-extensions/releases/latest">Extensions</a> · <a href="https://github.com/HA193/mitsubunkun-addon/releases/latest">Add-ons</a></p>
<p align="center"><sub><a href="./README.md">한국어</a> | <a href="./README.ja.md">日本語</a> | <strong>English</strong> | <a href="./README.zh-CN.md">简体中文</a> | <a href="./README.zh-TW.md">繁體中文</a></sub></p>

---

https://github.com/user-attachments/assets/0435ea65-e08e-487a-b61b-172b0dced914

<p align="center"><sub><a href="https://youtu.be/28Y5Jwbt_Ns">Watch on YouTube · 4K 60fps</a></sub></p>

**Mitsubunkun** is a personal library for ASMR and indie Japanese audio dramas. Bring your collection together and listen from your browser.

I put the name together from **三つ分 (mittsubun)**, Japanese for “three shares,” and **君 (kun)**, a friendly way to address someone. When I sat down to listen, there were three things I wished I had a hand with.

### 1. Getting my collection in order

“I know it was just her voice and the sound of rain. What was that one called?”

Search across all your drives at once. Pick a voice actor, narrow it down to solo performances, then add the rain tag. Save the search for later or turn it into a smart playlist.

If you used Kikoeru, you can import your exported reviews as notes on the matching titles.

### 2. Listening on my own terms

Some nights I want the voice to sound a little closer as I drift off. Other times I just want to hear that one line again. And again.

In the Advanced Audio Player, adjust where a voice seems to come from independently of its tone. Loop a passage with A–B repeat, or pop the subtitles out into a small window while you browse.

### 3. Remembering the good bits

I remember loving a scene. Whether it was twelve minutes into track three or three minutes into track twelve is another story.

Drop a **timestamp** as you listen and jot down something like “that little laugh in my right ear.” Next time, click the note to go straight back.

| Spatial audio | Timestamps and notes | Listening by time of day |
| :---: | :---: | :---: |
| [![Spatial audio](./assets/spatial.jpg)](./assets/spatial.jpg) | [![Timestamps and notes](./assets/timestamp.jpg)](./assets/timestamp.jpg) | [![Listening by time of day](./assets/listening.jpg)](./assets/listening.jpg) |

### How did this happen?

I was using Kikoeru, too. My train of thought went something like this.

> “Ah, shit. It’s just missing something.”<br>
> “I kept bolting stuff on, and now it’s slow as fuck. I’ve completely screwed it up.”<br>
> “Screw it. I’ll just build the damn thing from scratch.”

So I did. I’ve yet to kick the habit of thinking, “You know what would be nice? Just one more thing.”

That’s how we got from finding a track and pressing play to picking exactly how the play button moves when you press it.

<details>
<summary><strong>What else can I do with it?</strong></summary>

- **Subtitles and translation.** Generate subtitles from audio or translate descriptions and track names in place. Choose between local AI and external services.
- **Themes.** Start with one of 312 presets in Advanced Theme. Tweak the background, cover cards, logo, buttons and page transitions individually.
- **Video.** Load subtitles, adjust speed and timing, or keep a video playing in a floating window.
- **On the go.** Save works for offline listening or change streaming quality in Data Saver.
- **Other players.** Enable the OpenSubsonic or Jellyfin API on the server to connect compatible apps.

Install optional features in **Extension Manager**. Some features that run on your Windows or Android device also need the [add-on](https://github.com/HA193/mitsubunkun-addon/releases/latest).

</details>

## Windows and Android downloads

**Windows** — Download `mitsubunkun_VERSION.exe` from [Releases](https://github.com/HA193/mitsubunkun/releases/latest), install it and start the server.

**Android** — Install `Mitsubunkun-Server-Android-VERSION.apk` from [Releases](https://github.com/HA193/mitsubunkun/releases/latest) and start the server in the app.

Already running a server elsewhere? Open its address in your browser.

---

<a id="docker"></a>

## Docker

On an x86-64 Linux PC or NAS, use the [Docker Hub image](https://hub.docker.com/r/thzhth/mitsubunkun). One container runs Mitsubunkun, PostgreSQL 18, Chromium for DLsite sign-in and noVNC.

Complete the setup below, then choose **either `docker run` or Compose**. These examples use a Linux shell and mount your collection read-only.

### Before you start

1. Create a folder and download the raw [chromium-seccomp.json](./docker/chromium-seccomp.json) file into it. This is the built-in browser’s [Docker security profile](https://docs.docker.com/engine/security/seccomp/).
2. With OpenSSL installed, run the following in that folder. Skip this step if you already have a configuration file. The command refuses to overwrite it.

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

The value after `=` on the first line of `mitsubunkun.env` is the **setup token** for the first administrator. The second line holds the **noVNC password**. Keep this file private and out of Git.

### ① Start with docker run

Replace `/srv/asmr` with the **absolute path to your collection on the server**, such as `/volume1/audio/ASMR` on a NAS.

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

Once the container is running, skip to [First sign-in](#first-run).

### ② Start with Docker Compose

Download [compose.yaml](./docker/compose.yaml) into the same folder or save the following as `compose.yaml`. Replace `/srv/asmr` under `source` with your collection’s actual path.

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

Run this in the folder containing `compose.yaml`, `mitsubunkun.env` and `chromium-seccomp.json`.

```sh
docker compose up -d --wait
```

<a id="first-run"></a>

### First sign-in and library scan

1. On the server, open [http://127.0.0.1:7530](http://127.0.0.1:7530).
2. Enter the setup token and create your administrator account.
3. Open **System → Storage → Add storage** and choose **Local folder**.
4. Enter `/library`, save and select **Scan**. This is where the container sees the host’s `/srv/asmr` folder.

> **Running on a NAS?**<br>
> The examples bind the ports to the server’s loopback address. If SSH is available, replace `user@nas` below with your login and NAS address. Run the command on your PC, leave the terminal open and visit the same URL in your PC’s browser.
>
> ```sh
> ssh -N -L 7530:127.0.0.1:7530 -L 6080:127.0.0.1:6080 user@nas
> ```

### Environment variables

Use one `NAME=value` per line in `mitsubunkun.env`. The setup command already fills in both required values.

| Variable | Default or requirement | Purpose |
| --- | --- | --- |
| `MITSUBUNKUN_SETUP_TOKEN` | Required, 32–64 hex digits | Registers the first administrator. Keep it set on subsequent starts. |
| `MITSUBUNKUN_BROWSER_PASSWORD` | Required, 1–72 UTF-8 bytes | Separate noVNC password for DLsite sign-in. Required even if you never open noVNC. |
| `MITSUBUNKUN_BROWSER_USERNAME` | `mitsubunkun` | Username for noVNC. |
| `TZ` | `Asia/Seoul` in this example | Container time zone. |
| `MITSUBUNKUN_DLSITE` | `true` | Set to `false` to turn off DLsite metadata lookup. |
| `MITSUBUNKUN_DLSITE_LOCALE` | `ja_JP` | Initial DLsite locale. Also accepts `ko_KR`, `en_US`, `zh_CN` and `zh_TW`. |
| `MITSUBUNKUN_CHROMIUM_AUTO_UPDATE` | `true` | Automatically update the bundled Chromium browser. |
| `MITSUBUNKUN_BROWSER_PORT` | `6080` | External port used in the noVNC link. Match it to the published host port. |
| `MITSUBUNKUN_ALLOWED_HOSTS` | Optional | Comma-separated list of additional hostnames or IP addresses to accept, e.g. `asmr.example.com`. |

### Ports and storage

- **Mitsubunkun** uses `7530` and **noVNC** uses `6080`. To serve the app on `8530`, use `127.0.0.1:8530:7530` and visit [http://127.0.0.1:8530](http://127.0.0.1:8530). [Port mapping](https://docs.docker.com/engine/network/port-publishing/)
- Your **original files** use a [read-only bind mount](https://docs.docker.com/engine/storage/bind-mounts/). To let the app add files, remove `,readonly` from the command or set `read_only: false` in Compose and check write permissions.
- **Accounts, settings and library history** live in `mitsubunkun-data`. Back up before updating, keep the volume and never run both installation methods against it at once.

### Updating

For Compose, run the following in the installation folder.

```sh
docker compose pull
docker compose up -d --wait
```

For `docker run`, pull the image with `docker pull thzhth/mitsubunkun:latest`. Stop the old container, replace only the container and rerun the original command with the same volume, library path and configuration file.

