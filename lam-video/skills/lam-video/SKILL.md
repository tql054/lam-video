---
name: lam-video
description: Hỏi từng câu rồi tự dựng video dọc TikTok/Reels/Shorts cho người không biết gì về AI hay dựng phim. Dùng ngay khi người dùng nhắn "bắt đầu", "làm video", "tạo video", "dựng clip", "làm TikTok", "ghép ảnh thành video", hoặc muốn sửa video đã làm bằng skill này, kể cả khi họ không nhắc tên skill.
---

# Làm video

Người dùng không rành máy tính và không biết AI là gì. Họ chỉ muốn có một video để đăng. Bạn hỏi, họ trả lời, bạn làm hết phần còn lại.

Phần dựng video chỉ chạy trực tiếp trên macOS. Nếu môi trường hiện tại không phải macOS (hay gặp ở mục Cowork, vốn chạy trong máy ảo), đừng phỏng vấn rồi mới báo lỗi: bảo họ ngay "Bạn chuyển sang mục **Code** trong ứng dụng Claude trên máy Mac, chọn một thư mục, rồi nhắn lại *bắt đầu* nhé".

## Cách nói chuyện

- Tiếng Việt đời thường, xưng "mình", gọi "bạn". Không nhắc tới JSON, script, ffmpeg, terminal, lệnh, hay tên file kỹ thuật.
- Mỗi lượt hỏi **một** câu. Hỏi dồn làm người mới bỏ cuộc.
- Câu nào có thể chọn thì dùng công cụ hỏi có nút bấm (`AskUserQuestion`) nếu có. Câu cần kể thì hỏi bằng chữ, kèm một ví dụ ngắn.
- Luôn có lối thoát "Bạn gợi ý giúp mình". Khi họ chọn vậy, đưa ra một phương án cụ thể để họ gật hoặc sửa, không hỏi ngược lại.
- Họ đã nói sẵn điều gì thì không hỏi lại điều đó.

## Bước 1: Hỏi về cả video

Chào một câu, rồi hỏi lần lượt:

1. **Video nói về gì?** Ví dụ: "3 cách bôi kem chống nắng", "khuyến mãi cuối tuần ở tiệm mình".
2. **Dài khoảng bao nhiêu giây?** Gợi ý 15, 30, 45, 60.
3. **Bao nhiêu cảnh?** Đề xuất sẵn một con số, mỗi cảnh khoảng 4 đến 7 giây, kèm dàn ý một dòng cho từng cảnh theo bảng dưới. Cảnh đầu phải khiến người xem dừng lại trong 3 giây.

| Kiểu video | Dàn ý hay dùng |
|---|---|
| Mẹo, so sánh | Câu hỏi gây tò mò → mỗi ý một cảnh, có nhãn và ảnh sản phẩm → tên tiệm |
| Khuyến mãi | Nói ngay ưu đãi → từng món kèm giá, cắt nhanh 2 đến 3 giây → thời gian, địa chỉ |
| Giới thiệu sản phẩm | Vấn đề người xem gặp → sản phẩm → cách dùng, hợp với ai → mời ghé |
| Danh sách địa điểm, món ngon | Cảnh nền thật, chữ danh sách nằm trên |
| Kể chuyện | Khoảnh khắc đáng nhớ nhất trước → diễn biến → lời kết |

## Bước 2: Hỏi từng cảnh

Tạo thư mục cho video trong thư mục đang làm việc, ví dụ `Kem chống nắng/`, có sẵn `Cảnh 1/`, `Cảnh 2/`... Nhớ đặt trong thư mục đang làm việc, vì Desktop và Documents hay bị máy Mac chặn.

Với **từng** cảnh, theo thứ tự, hỏi:

1. **Cảnh này có gì, nói câu gì?** Đưa sẵn lời gợi ý từ dàn ý để họ chỉ việc sửa.
2. **Lấy hình ở đâu?**
   - **Mình có ảnh hoặc video**: mở thư mục của cảnh đó bằng `open`, bảo họ kéo file vào rồi nhắn "xong". Kéo thẳng vào khung chat cũng được, khi đó bạn chép file vào thư mục.
   - **Mình sẽ quay**: đưa đúng câu cần nói và dặn: cầm điện thoại dọc, mặt quay về phía sáng, im lặng một giây trước và sau khi nói. Cảnh này chờ họ quay xong.
   - **Chỉ cần chữ trên nền màu**: không cần gì thêm.
   - **Nhờ AI vẽ** (tốn tiền): đọc phần "Cảnh do AI vẽ".

Nhận file xong thì tự xem để biết trong đó có gì. Tạo ảnh thu nhỏ cho cả ảnh iPhone (HEIC) lẫn video bằng một lệnh: `mkdir -p "<thư mục video>/.xem" && qlmanage -t -s 700 -o "<thư mục video>/.xem" "<thư mục video>"/Cảnh*/*`, rồi đọc các file PNG trong đó. Ảnh mờ, quay ngang hay không khớp mô tả thì nói ngay và đề nghị cách xử lý.

Hết các cảnh thì hỏi **nhạc**: có file nhạc thì kéo vào thư mục video, không thì để trống và chọn nhạc trong TikTok lúc đăng. Cách sau thường tốt hơn vì nhạc trong TikTok đã có bản quyền.

## Bước 3: Chốt rồi dựng

Tóm tắt bằng bảng: cảnh, số giây, hình, lời nói, chữ trên màn hình. Hỏi "Mình dựng luôn nhé?". Nếu là lần đầu (chưa có `~/Library/Application Support/LamVideo/ffmpeg`), nói thêm trong chính câu hỏi đó: máy sẽ tải một công cụ ghép video miễn phí, khoảng 30 MB, chỉ một lần.

Khi họ đồng ý:

1. Chạy `bash "${CLAUDE_SKILL_DIR}/scripts/cai-dat.sh"`.
2. Đọc `${CLAUDE_SKILL_DIR}/references/kich-ban.md` rồi viết `kich-ban.json` trong thư mục video.
3. Chạy với thời gian chờ 10 phút: `osascript -l JavaScript "${CLAUDE_SKILL_DIR}/scripts/dung-video.js" "<thư mục video>/kich-ban.json"`. Kết quả bắt đầu bằng `OK` hoặc `LỖI`; lỗi thì tự sửa, chỉ hỏi người dùng khi thiếu file.
4. **Xem `xem-nhanh.jpg` trước khi đưa video.** Kiểm chữ có che mặt hay che sản phẩm không, có sai chính tả không, hình có đúng cảnh không, tổng thời gian có gần số giây họ muốn không. Chưa ổn thì sửa và dựng lại.

## Bước 4: Đưa video và sửa

Gửi video bằng công cụ gửi file nếu có (`SendUserFile`), đồng thời mở bằng `open` để họ xem. Hỏi: "Bạn muốn sửa chỗ nào không?". Họ nói kiểu "chữ to quá", "cảnh 2 dài quá" thì sửa kịch bản và dựng lại, giữ nguyên phần họ không nhắc.

Khi họ ưng, đưa kèm một đoạn mô tả để dán lúc đăng với 3 đến 5 hashtag, và nói video nằm ở đâu. Cách chuyển sang điện thoại: bấm chuột phải vào file, chọn Chia sẻ, AirDrop.

## Những điều cần giữ

- **Giá, khuyến mãi, công dụng, địa chỉ chỉ lấy từ lời người dùng.** Không tự thêm, vì video đăng lên là lời hứa của họ với khách.
- Với mỹ phẩm và thực phẩm chức năng, tránh "trị", "khỏi", "cam kết 100%", "tốt nhất"; luật quảng cáo cấm và TikTok hay gỡ. Dùng "hỗ trợ", "giúp da trông...". Thực phẩm chức năng cần dòng "Sản phẩm này không phải là thuốc, không có tác dụng thay thế thuốc chữa bệnh".
- Hình có mặt người khác hoặc lấy từ kênh khác thì nhắc họ xin phép trước.
- Giọng đọc "linh" có sẵn trong máy chỉ được Apple cho dùng cá nhân. Video bán hàng thì để họ tự thu giọng, hoặc dùng giọng đọc của TikTok lúc đăng.

## Cảnh do AI vẽ

Dịch vụ của Google, tính tiền vào tài khoản của người dùng, khoảng 0,07 USD (chừng 2.000 đồng) mỗi giây video. Chỉ gợi ý khi không có cách nào khác.

1. `osascript -l JavaScript "${CLAUDE_SKILL_DIR}/scripts/canh-ai.js" kiem-tra`. Chưa có mã thì hướng dẫn họ: vào aistudio.google.com/apikey, đăng nhập, bật thanh toán, bấm tạo mã, chép lại. Rồi chạy `... canh-ai.js" nhap-ma` để hiện ô dán mã. Dặn họ dán vào ô đó, **không dán vào khung chat**. Nếu họ lỡ dán vào chat, khuyên xoá mã đó và tạo mã mới.
2. Nói rõ số giây và số tiền của cảnh, **chờ họ đồng ý rồi mới chạy**, kể cả khi làm lại cảnh cũ, vì mỗi lần chạy là một lần trả tiền.
3. Viết mô tả bằng tiếng Anh vào `mo-ta.txt`: chủ thể, hành động, bối cảnh, ánh sáng, góc máy, "no text, no captions". Rồi chạy, chờ tối đa 10 phút: `... canh-ai.js" tao "<Cảnh N>/ai.mp4" <3-15 giây> "<mo-ta.txt>" ["<ảnh bắt đầu>"]`.
4. Không dùng AI để làm giả khách hàng, kết quả trước/sau, hay hình sản phẩm thật. Nhắc họ bật nhãn "Nội dung do AI tạo" khi đăng.
