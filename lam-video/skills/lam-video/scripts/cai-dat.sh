#!/bin/bash
# Tải ffmpeg vào thư mục riêng của plugin, không cần Homebrew hay mật khẩu máy.
# Ghim đúng phiên bản và kiểm SHA-256 để file tải hỏng hoặc bị tráo không được chạy.
set -euo pipefail

DIR="$HOME/Library/Application Support/LamVideo"
if [ -x "$DIR/ffmpeg" ] && "$DIR/ffmpeg" -version >/dev/null 2>&1; then
  echo "OK: ffmpeg đã có sẵn"
  exit 0
fi

# uname -m trả x86_64 khi chạy dưới Rosetta trên máy Apple Silicon, nên hỏi thẳng phần cứng.
if [ "$(sysctl -n hw.optional.arm64 2>/dev/null || echo 0)" = "1" ]; then
  URL="https://ffmpeg.martin-riedl.de/download/macos/arm64/1795207104_9.1/ffmpeg.zip"
  SHA="1f66e9a690a7f1c9e60b012379f8869c11818d1797f45b21dbb2f2564ba61ae1"
else
  URL="https://ffmpeg.martin-riedl.de/download/macos/amd64/1795212433_9.1/ffmpeg.zip"
  SHA="35b3d82cccc2c1d644d49d15f5e57eb913a08ef68f798042c90eecec62c51f1e"
fi

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
if ! curl -fsSL --retry 2 -o "$TMP/ffmpeg.zip" "$URL"; then
  echo "LỖI: không tải được ffmpeg. Kiểm tra mạng rồi chạy lại."
  exit 1
fi
if [ "$(shasum -a 256 "$TMP/ffmpeg.zip" | cut -d' ' -f1)" != "$SHA" ]; then
  echo "LỖI: file tải về không đúng mã kiểm tra, đã bỏ. Không dùng file này."
  exit 1
fi
mkdir -p "$DIR"
ditto -x -k "$TMP/ffmpeg.zip" "$TMP/out"
mv "$TMP/out/ffmpeg" "$DIR/ffmpeg"
chmod +x "$DIR/ffmpeg"
"$DIR/ffmpeg" -version >/dev/null
echo "OK: đã cài xong ffmpeg"
