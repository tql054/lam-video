# Làm video

## Dùng

Mở mục **Code** trong Claude, tạo phiên mới và chọn một thư mục để chứa video. Rồi chọn một trong hai cách:

**Cách 1: Nhắn **"bắt đầu"** cho Claude, trả lời vài câu hỏi, nhận về video dọc để đăng TikTok, Reels hoặc Shorts. Không cần biết gì về AI hay lập trình.

**Cách 2: gọi thẳng kiểu video bạn muốn.** Viết tin nhắn có một trong các cụm từ dưới đây, Claude tự hiểu và bỏ qua câu hỏi chọn kiểu.

| Muốn làm | Cụm từ nên có trong tin nhắn | Ví dụ |
|---|---|---|
| Short quảng cáo ngắn | "short quảng cáo", "video quảng cáo ngắn", "video giới thiệu chương trình", "video khuyến mãi", "video ưu đãi", "video từ logo", "không cần quay" | *Làm short quảng cáo khoảng 12 giây cho Lyo Beauty and Health: giao hàng toàn quốc. Mở đầu bằng bản đồ Thành phố Huế, ghim cửa hàng LYO ở giữa, rồi thu nhỏ ra bản đồ cả Việt Nam. Xe tải chạy theo đường nét đứt từ Huế ra Hà Nội và vào TP.HCM. Cuối video hiện thẻ "GIAO HÀNG TOÀN QUỐC", dòng "FREE SHIP HOÁ ĐƠN TRÊN 300K" và logo. Màu xanh dương như logo, nền xanh nhạt.* |
| Video nhiều cảnh | "làm video", "tạo video", "dựng clip", "làm TikTok", "ghép ảnh thành video" | *Làm video giới thiệu kem chống nắng mới của tiệm, có mình nói, dài khoảng 30 giây.* |

Với short quảng cáo, Claude chỉ hỏi hai điều: mô tả (tên tiệm, chương trình gì, ưu đãi hay con số cụ thể, thời gian áp dụng, câu mời cuối), rồi mở một thư mục để bạn kéo logo, ảnh sản phẩm, nhạc vào. Gửi sẵn mô tả trong tin nhắn đầu thì bỏ qua câu hỏi thứ nhất. Muốn Claude hỏi thêm cho kỹ thì ghi "hỏi mình thêm". Claude chỉ dùng giá, ưu đãi bạn đưa, không tự thêm.

Video xong mà muốn sửa thì cứ nói bình thường, ví dụ "màu đậm hơn", "cảnh 2 dài quá", "đổi giá thành 99K".

Lần đầu dựng video, máy tự tải công cụ ffmpeg (khoảng 30 MB) và sẽ hỏi bạn trước khi tải.
Cảnh do AI vẽ là tuỳ chọn, tính tiền vào tài khoản Google của bạn. Không dùng thì không mất đồng nào.


## Cần có
- Máy **Mac**.
- Ứng dụng **Claude** trên máy tính, gói trả phí (Pro trở lên).

## Cài (khoảng 1 phút)

1. Mở Claude, bấm **Customize** ở thanh bên trái, vào **Plugins**.
2. Bấm **Add** > **Add marketplace** > **Add from a repository**.
3. Dán dòng này rồi xác nhận:
   ```
   tql054/lam-video
   ```
4. Sang mục **Discover**, chọn **Làm video**, bấm **Add**.

Cách khác: tải file [lam-video.plugin](https://github.com/tql054/lam-video/raw/main/lam-video.plugin), rồi trong **Plugins** chọn **Add** > **Upload plugin** và chọn file vừa tải.
