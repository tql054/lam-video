# Làm video

Nhắn "bắt đầu", trả lời vài câu hỏi, nhận về video dọc để đăng TikTok, Reels hoặc Shorts. Dành cho máy Mac.

## Cài

1. Mở ứng dụng Claude, vào **Plugins** (hoặc **Customize > Plugins**) ở thanh bên.
2. Chọn **Add > Add marketplace > Add from a repository**, dán `tql054/lam-video`, rồi ở **Discover** bấm **Add** cho **Làm video**. Hoặc chọn **Add > Upload plugin** và chọn file `lam-video.plugin`.
3. Thoát hẳn Claude rồi mở lại.

## Dùng

1. Vào mục **Code**, chọn một thư mục để chứa video.
2. Nhắn **bắt đầu** và trả lời từng câu.

Lần dựng đầu tiên, plugin tải ffmpeg (khoảng 30 MB, từ ffmpeg.martin-riedl.de) vào `~/Library/Application Support/LamVideo`.

Cảnh do AI vẽ là tuỳ chọn và tính tiền vào tài khoản Google của người dùng. Khi dùng, mô tả cảnh và ảnh đính kèm được gửi tới Google. Mã API được cất trong Keychain của máy.
