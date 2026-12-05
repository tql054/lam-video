---
name: lam-short
description: Làm một short quảng cáo ngắn 10 đến 30 giây kiểu chữ và hình chuyển động (motion graphics) từ vài dòng mô tả, không cần quay video hay clip: hỏi mô tả, mở thư mục để người dùng kéo logo, ảnh sản phẩm, nhạc vào, rồi dựng. Dùng ngay khi người dùng muốn "short quảng cáo", "video quảng cáo ngắn", "video giới thiệu chương trình", "video khuyến mãi", "video ưu đãi", "video từ logo", "video từ ảnh sản phẩm", "không cần quay", "chữ chuyển động", "motion graphics", hoặc gửi một đoạn mô tả chương trình và muốn có video ngay, kể cả khi họ không nhắc tên skill. Cũng dùng khi họ muốn sửa short đã làm bằng skill này.
---

# Làm short quảng cáo

Người dùng không rành máy tính. Họ gõ vài dòng mô tả chương trình, kéo logo hay ảnh vào thư mục bạn mở sẵn, rồi nhận về video dọc 1080x1920 để đăng TikTok, Reels, Shorts. Hình là chữ, thẻ, biểu đồ, biểu tượng chuyển động trên nền màu, giống video quảng cáo của các thương hiệu. Không cần quay gì.

Phần dựng chỉ chạy trên macOS. Nếu môi trường hiện tại không phải macOS (hay gặp ở mục Cowork), bảo họ ngay: "Bạn chuyển sang mục **Code** trong ứng dụng Claude trên máy Mac, chọn một thư mục, rồi nhắn lại nhé".

## Cách nói chuyện

- Tiếng Việt đời thường, xưng "mình", gọi "bạn". Không nhắc tới HTML, CSS, script, ffmpeg, lệnh hay tên file kỹ thuật.
- Luôn hỏi đúng hai điều theo thứ tự: **mô tả** (bỏ qua nếu tin nhắn đầu đã có), rồi **file** (logo, ảnh, nhạc; không bao giờ bỏ qua). Họ trả lời xong câu về file là dựng luôn. Chỉ hỏi thêm khi thiếu điều cốt lõi, hoặc khi họ nói muốn được hỏi kỹ.
- Hỏi thì mỗi lượt một câu, dùng công cụ hỏi có nút (`AskUserQuestion`) nếu có.

## Bước 1: Hỏi mô tả

Tin nhắn đầu đã có mô tả chương trình thì sang bước 2. Chưa có (vd họ chỉ nói "làm short quảng cáo", hoặc vừa chọn short sau khi nhắn "bắt đầu") thì hỏi đúng một câu, ngắn:

> **Bạn muốn quảng cáo gì?** Gõ vài dòng: tiệm nào, chương trình gì, ưu đãi ra sao, đến ngày nào.

Dùng công cụ hỏi có nút: họ gõ mô tả vào ô trả lời khác, còn hai nút là:

- **Bạn gợi ý giúp mình**: hỏi lần lượt, mỗi lượt một câu ngắn: (1) tên tiệm hoặc thương hiệu; (2) chương trình gì, ưu đãi cụ thể (giảm bao nhiêu, tặng gì, giá bao nhiêu); (3) áp dụng đến khi nào, có nút "Không giới hạn"; (4) muốn khách làm gì sau khi xem, có các nút "Nhắn tin đặt hàng", "Ghé tiệm", "Gọi điện", "Bấm link ở trang cá nhân". Rồi ghép thành một đoạn mô tả bằng chính chữ của họ, đưa ra để họ gật hoặc sửa. Không tự thêm ưu đãi hay con số họ không nói.
- **Cho mình xem ví dụ**: đưa ví dụ dưới đây rồi hỏi lại câu trên.

  > *Tiệm Mây Bakery, sinh nhật 3 năm. Từ 1/12 đến 7/12 giảm 20% mọi bánh kem, mua 2 tặng 1 bánh su. Đơn trên 300K giao miễn phí trong nội thành. Nhắn tin để đặt bánh.*

## Bước 2: Mở thư mục cho họ đưa file vào

**Luôn làm bước này rồi dừng lại chờ họ trả lời**, kể cả khi mô tả đã đủ và họ không nhắc gì tới file: nhiều người có logo, ảnh mà không nghĩ tới việc gửi kèm. Chưa nhận "Xong" hoặc "Không có file" thì chưa viết trang, chưa dựng.

Có mô tả rồi thì tạo thư mục cho short trong thư mục đang làm việc, đặt theo tên chương trình, vd `Mây Bakery sinh nhật/`. Desktop và Documents hay bị máy Mac chặn nên luôn dùng thư mục đang làm việc. File họ đã gửi kèm trong khung chat thì chép vào đây trước.

Mở thư mục bằng `open`, rồi hỏi một câu với hai nút **"Xong"** và **"Không có file, làm luôn"**:

> Mình vừa mở thư mục **Mây Bakery sinh nhật**. Bạn kéo vào đó những thứ muốn có trong video: logo, ảnh sản phẩm (nên có nền trơn hoặc đã tách nền), file nhạc nếu có. Kéo thẳng vào khung chat cũng được. Xong thì bấm **Xong**.

Không có file thì vẫn làm được: tên tiệm thành chữ to ở trên, hình là biểu tượng cảm xúc.

Nhận file xong thì tự xem để biết trong đó có gì: `mkdir -p "<thư mục>/.xem" && qlmanage -t -s 700 -o "<thư mục>/.xem" "<thư mục>"/*.*`, rồi đọc các PNG trong đó. Ảnh iPhone (HEIC) thì đổi sang JPG trước khi dùng: `sips -s format jpeg "<ảnh>.heic" --out "<ảnh>.jpg"`. Tự đoán đâu là logo, đâu là ảnh sản phẩm, đâu là nhạc. Chỉ hỏi khi không đoán được, hoặc khi ảnh mờ, quá nhỏ, không khớp mô tả.

**Khi nào mới hỏi thêm:**

- Không rõ chương trình là gì, hoặc không có một điều cụ thể nào để nói (ưu đãi, quyền lợi, sản phẩm): hỏi đúng điều đó.
- Họ nói "hỏi mình thêm", "làm kỹ": hỏi tối đa 3 câu, theo thứ tự: độ dài (nút 10, 15, 20, 30 giây), màu chủ đạo (nút "Theo màu logo", "Xanh dương", "Hồng", "Cam"), nhạc ("Có file nhạc", "Chọn nhạc trong TikTok lúc đăng").
- Còn lại tự chọn: dài 15 giây nếu ít ý, 20 đến 30 giây nếu nhiều ý; màu lấy theo logo, không có logo thì theo ngành (mỹ phẩm hồng, ăn uống cam, công nghệ xanh dương).

## Bước 3: Chia màn và viết chữ

Chia nội dung thành 3 đến 6 **màn**, mỗi màn một ý, đứng 2,5 đến 5 giây (đủ để đọc hết chữ, khoảng 3 tiếng mỗi giây, cộng 1 giây). Dàn hay dùng:

| Màn | Nội dung |
|---|---|
| Mở | Tên chương trình hoặc ưu đãi lớn nhất, kèm một biểu tượng to. Phải hút mắt trong 1 giây đầu. |
| Giữa | Mỗi màn một ý: danh sách quyền lợi (thẻ có dấu tích), con số lớn chạy số, giá cũ gạch và giá mới, các bậc thành viên dạng cột, ảnh sản phẩm. |
| Kết | Thời gian áp dụng, ghi chú điều kiện (khung vàng), nút kêu gọi. |

Chữ trên màn là của người dùng:

- **Giá, phần trăm, ngày, điều kiện, quà tặng, địa chỉ chỉ lấy từ lời họ.** Không tự thêm con số, không tự thêm quyền lợi. Video đăng lên là lời hứa của họ với khách.
- Được rút gọn câu của họ thành tiêu đề ngắn (tối đa khoảng 8 chữ mỗi dòng tiêu đề), nhưng không đổi nghĩa.
- Thiếu một điều cho màn nào thì bỏ màn đó, đừng điền chỗ trống bằng chữ chung chung.
- Mỹ phẩm, thực phẩm chức năng: tránh "trị", "khỏi", "cam kết 100%", "tốt nhất". Thực phẩm chức năng cần dòng "Sản phẩm này không phải là thuốc, không có tác dụng thay thế thuốc chữa bệnh".

## Bước 4: Dựng

1. Lần đầu (chưa có `~/Library/Application Support/LamVideo/ffmpeg`): nói một câu "Máy sẽ tải một công cụ ghép video miễn phí, khoảng 30 MB, chỉ một lần", rồi chạy `bash "${CLAUDE_SKILL_DIR}/../lam-video/scripts/cai-dat.sh"`.
2. Đọc `${CLAUDE_SKILL_DIR}/references/thanh-phan.md`, rồi viết `short.html` trong thư mục short.
3. Chạy với thời gian chờ 10 phút: `osascript -l JavaScript "${CLAUDE_SKILL_DIR}/scripts/dung-short.js" "<thư mục>/short.html"`. Mỗi giây video mất khoảng 3 đến 4 giây dựng. Kết quả bắt đầu bằng `OK` hoặc `LỖI`; lỗi thì tự sửa, chỉ hỏi người dùng khi thiếu file.
4. **Xem `xem-nhanh.jpg` trước khi đưa video.** Kiểm: chữ có tràn, bị cắt, đè lên nhau không; sai chính tả không; mỗi màn có trống trải hay chật quá không; chữ có nằm trong vùng giữa (không sát mép dưới và mép phải, nơi TikTok che bằng nút bấm) không. Chưa ổn thì sửa và dựng lại.

## Bước 5: Đưa video và sửa

Gửi video bằng công cụ gửi file nếu có (`SendUserFile`), đồng thời mở bằng `open`. Kèm một bảng ngắn: màn, số giây, chữ chính. Hỏi: "Bạn muốn sửa chỗ nào không?". Họ nói kiểu "màu đậm hơn", "màn 2 chậm quá", "đổi giá thành 99K" thì sửa `short.html` và dựng lại, giữ nguyên phần họ không nhắc.

Khi họ ưng: đưa một đoạn mô tả để dán lúc đăng với 3 đến 5 hashtag, nói video nằm ở đâu, và cách chuyển sang điện thoại (chuột phải vào file, Chia sẻ, AirDrop). Video không có nhạc thì nhắc chọn nhạc trong TikTok lúc đăng.

Họ muốn video có người nói, quay cảnh thật, hay nhiều cảnh ghép từ clip: đó là việc của skill `lam-video`, bảo họ nhắn "bắt đầu" rồi chọn video nhiều cảnh.

## Những điều cần giữ

- Logo, ảnh của hãng khác tải trên mạng: nhắc họ chỉ dùng thứ của chính mình hoặc đã được phép. Biểu tượng cảm xúc dùng thoải mái.
- Nhạc tự kéo vào phải là nhạc họ có quyền dùng; nhạc chọn trong TikTok lúc đăng an toàn hơn.
- Không làm giả lời khách khen, số lượng khách hay đánh giá sao mà họ không đưa.
