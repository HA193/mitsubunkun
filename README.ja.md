<p align="center">
  <img src="./assets/banner.webp" alt="Mitsubunkun" width="100%">
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/title-ja-dark.png">
    <img width="470" src="./assets/title-ja.png" alt="Mitsubunkun — 作品を集める。自分好みに聴く。また聴きたい瞬間を残す。">
  </picture>
</p>

<p align="center"><a href="https://github.com/HA193/mitsubunkun/releases/latest">Windows・Android 版のダウンロード</a> · <a href="#docker">Docker での導入</a> · <a href="https://github.com/HA193/mitsubunkun-extensions/releases/latest">拡張機能</a> · <a href="https://github.com/HA193/mitsubunkun-addon/releases/latest">アドオン</a></p>
<p align="center"><sub><a href="./README.md">한국어</a> | <strong>日本語</strong> | <a href="./README.en.md">English</a> | <a href="./README.zh-CN.md">简体中文</a> | <a href="./README.zh-TW.md">繁體中文</a></sub></p>

---

https://github.com/user-attachments/assets/6d8d01cb-98f1-4348-a3f8-7ccfd960a3e8

<p align="center"><sub><a href="https://youtu.be/BOcDaAbdhck">YouTube で見る · 4K 60fps</a></sub></p>

**Mitsubunkun（みっつぶんくん）** は、ASMR や同人音声をひとまとめにして、ブラウザで聴ける自分専用のライブラリです。

名前の由来は「三つ分」に、親しみを込めて「くん」をつけたもの。同人音声を楽しむときに「誰か手伝ってくれないかな」と思うことが、ちょうど三つあったんです。

### 一つ目。作品を集める

「あの人が一人で出てる、雨音がするやつ……タイトルなんだっけ？」

保存先がいくつに分かれていても、まとめて探せます。声優を選んで、単独出演に絞って、雨音のタグを追加。よく使う条件は保存したり、スマートプレイリストにしたりできます。

Kikoeru で書いたレビューも、エクスポートしたファイルから作品ごとのメモに引き継げます。

### 二つ目。自分好みに聴く

寝る前は、もうちょっと耳元で話してほしい。お気に入りのセリフだけ、何度もリピートしたい日もある。

アドバンストオーディオプレーヤーでは、声の位置と音色を別々に調整できます。好きなところだけ A–B リピートしたり、字幕を小さな PiP ウィンドウに出したまま次の作品を探したりすることもできます。

### 三つ目。また聴きたい瞬間を残す

「あそこ、よかったなあ」とは思い出せても、何トラック目の何分あたりだったかまでは、なかなか覚えていないものです。

そんなときは聴きながら**タイムスタンプ**を打って、「右耳でふっと笑うところ」とひと言。次からはそのメモを押すだけで、あの瞬間に戻れます。

| 音像の調整 | タイムスタンプとメモ | 時間帯別の再生統計 |
| :---: | :---: | :---: |
| [![音像の調整](./assets/spatial.jpg)](./assets/spatial.jpg) | [![タイムスタンプとメモ](./assets/timestamp.jpg)](./assets/timestamp.jpg) | [![時間帯別の再生統計](./assets/listening.jpg)](./assets/listening.jpg) |

### で、なんで作ったの？

もともとは僕も Kikoeru を使っていました。

> 「あー、くっそ。なんか惜しいんだよなあ」<br>
> 「あれこれ継ぎ足してたらクッソ重くなった。もうグダグダじゃねえか」<br>
> 「……もういいわ。自分でイチから作るわ」

そんなわけで作り始めました。「あとこれ一個だけあったらなあ」と思う癖は、今も治っていません。

おかげで今では、作品の探し方や聴き方はもちろん、再生ボタンの動きにまで手を入れられるようになりました。

<details>
<summary><strong>ほかには何ができる？</strong></summary>

- **字幕と翻訳**　音声から字幕を生成したり、作品紹介やトラック名をその場で翻訳したりできます。ローカル AI と外部サービスを選べます。
- **着せ替え**　アドバンストテーマの 312 種類のプリセットをベースに、背景、作品カード、ロゴ、ボタンや画面切り替えの動きを個別に変更できます。
- **動画**　字幕の読み込み、再生速度や字幕のずれの調整、小窓での再生に対応しています。
- **外出先で**　あらかじめ作品をオフライン保存したり、データ節約モードで配信品質を調整したりできます。
- **ほかのプレーヤーから**　サーバーの OpenSubsonic API または Jellyfin API を有効にすれば、対応アプリからも聴けます。

一部の機能は**拡張機能の管理**から追加してください。Windows や Android 端末で処理する機能には[アドオン](https://github.com/HA193/mitsubunkun-addon/releases/latest)が必要な場合があります。

</details>

## Windows・Android 版のダウンロード

**Windows**　[Releases](https://github.com/HA193/mitsubunkun/releases/latest) から `mitsubunkun_バージョン.exe` をダウンロードしてインストールし、サーバーを起動します。

**Android**　[Releases](https://github.com/HA193/mitsubunkun/releases/latest) の `Mitsubunkun-Server-Android-バージョン.apk` をインストールし、アプリからサーバーを起動します。

すでにほかの端末でサーバーを動かしている場合は、ブラウザでそのアドレスを開くだけです。

---

<a id="docker"></a>

## Docker

Linux x86-64 の PC や NAS では [Docker Hub のイメージ](https://hub.docker.com/r/thzhth/mitsubunkun)を利用できます。アプリ、PostgreSQL 18、DLsite ログイン用の Chromium と noVNC が一つのコンテナで動きます。

共通の準備を済ませたら、**① コマンド**か **② Compose** のどちらかを選んでください。以下は Linux で作品フォルダを読み取り専用にする例です。

### 共通の準備

1. 新しいフォルダを作り、[chromium-seccomp.json](./docker/chromium-seccomp.json) の Raw ファイルを保存します。内蔵ブラウザが使う [Docker のセキュリティプロファイル](https://docs.docker.com/engine/security/seccomp/)です。
2. OpenSSL が使える環境で、そのフォルダから以下を実行します。設定ファイルがある場合はここを飛ばしてください。既存のファイルは上書きしません。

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

`mitsubunkun.env` の 1 行目の `=` より後ろが初回管理者登録用の**セットアップトークン**、2 行目の値が **noVNC のパスワード**です。ファイルは非公開で保管し、GitHub にアップロードしないでください。

### ① コマンドで起動

`/srv/asmr` を**サーバー上の作品フォルダの絶対パス**に置き換えます。NAS なら `/volume1/audio/ASMR` などです。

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

起動したら[初回ログインと作品登録](#first-run)へ進みます。

### ② Docker Compose で起動

同じフォルダに [compose.yaml](./docker/compose.yaml) をダウンロードするか、以下の内容をその名前で保存し、`source` の `/srv/asmr` を実際の作品フォルダに変更します。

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

`compose.yaml`、`mitsubunkun.env`、`chromium-seccomp.json` のあるフォルダで実行します。

```sh
docker compose up -d --wait
```

<a id="first-run"></a>

### 初回ログインと作品登録

1. サーバーを起動した PC で [http://127.0.0.1:7530](http://127.0.0.1:7530) を開きます。
2. セットアップトークンを入力して管理者アカウントを作ります。
3. **システム → ストレージ → ストレージを追加**で**ローカルフォルダ**を選びます。
4. `/library` と入力して保存し、**スキャン**します。ホストの `/srv/asmr` がコンテナ内では `/library` として見えます。

> **NAS で動かす場合**<br>
> この例ではサーバー自身からのみ接続できます。SSH が使える場合は、PC で以下のユーザー名と NAS のアドレスを変更して実行し、ターミナルを開いたまま PC のブラウザで上記 URL を開いてください。
>
> ```sh
> ssh -N -L 7530:127.0.0.1:7530 -L 6080:127.0.0.1:6080 user@nas
> ```

### 環境変数

`mitsubunkun.env` に 1 行ずつ `名前=値` の形式で記入します。必須の 2 項目は共通の準備で生成済みです。

| 変数 | 初期値・条件 | 用途 |
| --- | --- | --- |
| `MITSUBUNKUN_SETUP_TOKEN` | 必須・16 進数 32～64 桁 | 初回の管理者登録に使用。再起動後も保持してください。 |
| `MITSUBUNKUN_BROWSER_PASSWORD` | 必須・UTF-8 で 1～72 バイト | DLsite ログイン用の noVNC パスワード。アプリのアカウントとは別で、利用しない場合も必要です。 |
| `MITSUBUNKUN_BROWSER_USERNAME` | `mitsubunkun` | noVNC のユーザー名。 |
| `TZ` | この例では `Asia/Seoul` | コンテナのタイムゾーン。 |
| `MITSUBUNKUN_DLSITE` | `true` | `false` で DLsite の作品情報取得を無効にします。 |
| `MITSUBUNKUN_DLSITE_LOCALE` | `ja_JP` | DLsite の初期言語。`ko_KR`、`en_US`、`zh_CN`、`zh_TW` も選べます。 |
| `MITSUBUNKUN_CHROMIUM_AUTO_UPDATE` | `true` | 内蔵 Chromium の自動更新。 |
| `MITSUBUNKUN_BROWSER_PORT` | `6080` | noVNC のリンク用ポート。ホスト側の公開ポートに合わせてください。 |
| `MITSUBUNKUN_ALLOWED_HOSTS` | 任意 | 追加で許可するホスト名や IP アドレスをカンマ区切りで指定します。例は `asmr.example.com`。 |

### ポートとデータの保存先

- **アプリ**は `7530`、**noVNC** は `6080` を使用します。アプリを `8530` で使うには `127.0.0.1:8530:7530` に変更し、[http://127.0.0.1:8530](http://127.0.0.1:8530) を開きます。[ポートの公開](https://docs.docker.com/engine/network/port-publishing/)
- **作品フォルダ**は[読み取り専用でマウント](https://docs.docker.com/engine/storage/bind-mounts/)します。アプリから書き込む場合は `,readonly` を外すか、Compose で `read_only` を `false` にし、書き込み権限を確認してください。
- **アカウント・設定・履歴**は `mitsubunkun-data` に保存されます。更新前にバックアップし、ボリュームは残してください。両方の起動方法で同時に共有しないでください。

### アップデート

Compose を使う場合はインストール先で以下を実行します。

```sh
docker compose pull
docker compose up -d --wait
```

`docker run` の場合は `docker pull thzhth/mitsubunkun:latest` で取得後、既存のコンテナを停止して**コンテナだけ**を作り直します。ボリューム名、作品フォルダ、環境変数ファイルは初回と同じものを使ってください。

