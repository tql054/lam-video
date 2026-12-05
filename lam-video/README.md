# Làm video

Nhắn "bắt đầu", trả lời vài câu hỏi, nhận về video dọc để đăng TikTok, Reels hoặc Shorts. Dành cho máy Mac.

Gồm hai skill:

- `lam-short`: short quảng cáo 10 đến 30 giây kiểu chữ và hình chuyển động. Hỏi vài dòng mô tả (có nút gợi ý), rồi mở thư mục để người dùng kéo logo, ảnh, nhạc vào. Không cần quay.
- `lam-video`: video nhiều cảnh, hỏi từng cảnh, ghép ảnh, clip và giọng nói của người dùng.

## Cài

1. Mở ứng dụng Claude, vào **Plugins** (hoặc **Customize > Plugins**) ở thanh bên.
2. Chọn **Add > Add marketplace > Add from a repository**, dán `tql054/lam-video`, rồi ở **Discover** bấm **Add** cho **Làm video**. Hoặc chọn **Add > Upload plugin** và chọn file `lam-video.plugin`.
3. Thoát hẳn Claude rồi mở lại.

Trong Claude Code dòng lệnh:

```
/plugin install lam-video --marketplace tql054/lam-video
```

## Dùng

Vào mục **Code**, chọn một thư mục để chứa video, rồi:

- Nhắn **bắt đầu**: Claude hỏi muốn short quảng cáo hay video nhiều cảnh, rồi hỏi tiếp.
- Hoặc gọi thẳng một skill bằng tin nhắn có từ khoá trong mô tả của nó:
  - `lam-short`: "short quảng cáo", "video khuyến mãi", "video giới thiệu chương trình", "video từ logo", "không cần quay". Ví dụ: *Làm short quảng cáo: tiệm Mây Bakery giảm 20% bánh kem từ 1/12 đến 7/12, nhắn tin để đặt.*
  - `lam-video`: "làm video", "dựng clip", "làm TikTok", "ghép ảnh thành video". Ví dụ: *Làm video giới thiệu kem chống nắng, có mình nói, 30 giây.*

Short quảng cáo được vẽ bằng WebKit có sẵn trên máy Mac rồi ghép thành video. Lần dựng đầu tiên, plugin tải ffmpeg (khoảng 30 MB, từ ffmpeg.martin-riedl.de) vào `~/Library/Application Support/LamVideo`.

Cảnh do AI vẽ là tuỳ chọn và tính tiền vào tài khoản Google của người dùng. Khi dùng, mô tả cảnh và ảnh đính kèm được gửi tới Google. Mã API được cất trong Keychain của máy.
