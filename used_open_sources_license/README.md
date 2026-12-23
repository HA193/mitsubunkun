# 오픈소스 자료 복원

설치한 버전에 맞는 소스 코드, 라이선스 고지, 빌드 방법과 재링크 자료를 받는 곳입니다. 버전 폴더의 `manifest.json`에 원본 경로와 크기, SHA-256, 조각 순서가 있습니다. `objects`에서 같은 내용은 여러 버전과 파일이 공유합니다. 각 조각은 최대 48 MiB입니다.

## 원하는 버전만 받기

1. [Node.js](https://nodejs.org/) 24 이상과 이 폴더의 [restore.mjs](./restore.mjs)를 준비합니다. GitHub 파일 화면의 **Download raw file**로 저장할 수 있습니다.
2. 저장한 폴더에서 터미널을 열고 아래 명령을 실행합니다. `v1.8.5.1`을 필요한 버전으로, `sources-1.8.5.1`을 새 폴더 이름으로 바꾸세요.

```sh
node restore.mjs v1.8.5.1 sources-1.8.5.1 --download
```

공개 저장소에서 해당 버전의 자료만 가져옵니다. 별도의 패키지나 GitHub 로그인은 필요 없습니다. 릴리즈에 적힌 목록 해시를 직접 대조하려면 명령 끝에 `--sha256`과 공백 하나, 안내된 해시 64자리를 추가하세요.

## 인터넷 없이 복원하기

저장소에서 `used_open_sources_license` 폴더 전체를 받았다면 해당 폴더에서 실행하세요. 두 번째 명령은 파일을 만들지 않고 전체 자료를 검사합니다.

```sh
node restore.mjs v1.8.5.1 sources-1.8.5.1
node restore.mjs v1.8.5.1 --verify
```

도구가 목록, 조각, 조립된 원본을 SHA-256으로 검사합니다. 기존 폴더에 덮어쓰지 않습니다. **성공 메시지와 전체 해시 목록 `SHA256SUMS.txt`를 확인한 후** 자료를 사용하세요. 중단되면 일부만 남을 수 있으므로 새 폴더를 지정해 다시 실행하세요. 저장 공간은 목록에 적힌 파일 크기의 합계 이상이 필요합니다.

| 복원된 경로 | 자료 |
| --- | --- |
| `server/` | 서버 소스, 라이선스, 빌드 방법과 별도 코덱 소스. Windows ARM64판은 `win-arm64` 자료와 ARM64 FFmpeg, 오디오 코덱, 해당 버전에 포함된 Whisper 자료를 함께 사용합니다. |
| `extensions/` | 확장의 소스, 도구와 라이선스 고지. Windows ARM64 소음 제거 기능은 신경망 소스와 DeepFilterNet 스트리밍 소스를 준비하고 `Neural-Noise-Windows-arm64-Build` 압축 파일의 빌드 절차를 따르세요. |
| `addons/` | 애드온 안내와 USB DAC 재링크 자료 |
| `docker/` | Docker 이미지의 의존성 목록, 대응 소스와 고지 |

배포 파일과 함께 제공된 고지에서 지정한 원본 파일명과 해시를 확인하세요. 각 압축 파일에 포함된 빌드 문서와 라이선스도 함께 확인하세요.

## 이전 버전

[기존 공용 자료실](https://github.com/HA193/mitsubunkun/releases/tag/sources-1.8.5)과 [이전 릴리즈](https://github.com/HA193/mitsubunkun/releases)의 다운로드 주소는 그대로 사용할 수 있습니다. 이 폴더에 없는 버전은 해당 릴리즈의 안내를 따르세요.
