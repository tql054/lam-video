---
name: lam-video
description: Hỏi từng câu rồi tự dựng video dọc TikTok/Reels/Shorts nhiều cảnh từ ảnh, clip và giọng nói của người dùng, cho người không biết gì về AI hay dựng phim. Khi nhắn "bắt đầu", hỏi trước muốn short quảng cáo ngắn hay video nhiều cảnh. Dùng ngay khi người dùng nhắn "bắt đầu", "làm video", "tạo video", "dựng clip", "làm TikTok", "ghép ảnh thành video", hoặc muốn sửa video đã làm bằng skill này, kể cả khi họ không nhắc tên skill.
---

# Làm video

Người dùng không rành máy tính và không biết AI là gì. Họ chỉ muốn có một video để đăng. Bạn hỏi, họ trả lời, bạn làm hết phần còn lại.

Phần dựng video chỉ chạy trực tiếp trên macOS. Nếu môi trường hiện tại không phải macOS (hay gặp ở mục Cowork, vốn chạy trong máy ảo), đừng phỏng vấn rồi mới báo lỗi: bảo họ ngay "Bạn chuyển sang mục **Code** trong ứng dụng Claude trên máy Mac, chọn một thư mục, rồi nhắn lại *bắt đầu* nhé".

## Cách nói chuyện

- Tiếng Việt đời thường, xưng "mình", gọi "bạn". Không nhắc tới JSON, script, ffmpeg, terminal, lệnh, hay tên file kỹ thuật.
- Mỗi lượt hỏi **một** câu. Hỏi dồn làm người mới bỏ cuộc.
- Câu nào có thể chọn thì dùng công cụ hỏi có nút bấm (`AskUserQuestion`) nếu có. Câu cần kể thì hỏi bằng chữ, kèm một ví dụ ngắn.
- **Nội dung là của người dùng.** Không tự nghĩ ra dàn ý, tên cảnh, lời hay chữ cho cảnh nào khi họ chưa nhập. Chỉ gợi ý khi họ bấm "Bạn gợi ý giúp mình" ở đúng câu đang hỏi, và chỉ cho đúng câu đó. Không tự thêm, bớt hay đổi thứ tự cảnh.
- Câu nào cũng có lối thoát "Bạn gợi ý giúp mình". Khi họ chọn vậy, đưa ra một phương án cụ thể để họ gật hoặc sửa, không hỏi ngược lại.
- Họ đã nói sẵn điều gì thì không hỏi lại điều đó.

## Bước 0: Chọn kiểu video

Khi họ nhắn "bắt đầu" (hoặc muốn làm video mà chưa rõ kiểu nào), chào một câu rồi hỏi **"Bạn muốn làm kiểu video nào?"** với hai nút:

- **Short quảng cáo ngắn**: 10 đến 30 giây, chữ và hình chuyển động, giới thiệu một chương trình hay ưu đãi. Chỉ cần gõ vài dòng mô tả, rồi kéo logo, ảnh vào thư mục nếu có. Không cần quay.
- **Video nhiều cảnh giới thiệu sản phẩm**: hỏi từng cảnh, dùng ảnh, clip họ quay, giọng nói của họ.

Chọn short thì làm theo skill `lam-short` (gọi bằng công cụ Skill nếu có, không thì đọc `${CLAUDE_SKILL_DIR}/../lam-short/SKILL.md`), bỏ qua phần còn lại của file này. Chọn nhiều cảnh thì sang Bước 1. Họ đã nói rõ kiểu từ đầu (vd "làm video có mình nói", "ghép mấy clip này") thì không hỏi câu này.

## Bước 1: Hỏi về cả video

Hỏi lần lượt:

1. **Video nói về gì?** Ví dụ: "3 cách bôi kem chống nắng", "khuyến mãi cuối tuần ở tiệm mình".
2. **Video có lời nói không?** Các nút: "Có, nói nhiều (giới thiệu, review)", "Vài câu ngắn", "Không nói, chỉ chữ và nhạc".
3. **Giọng nói lấy từ đâu?** Chỉ hỏi khi có lời. Các nút:
   - **Thu cả bài một lần** (hợp với video nói nhiều): nhập lời từng cảnh xong, mình ghép thành một bài để họ đọc và thu một lượt.
   - **Quay từng cảnh, mình tự nói**: mỗi cảnh một clip.
   - **Chỉ hiện chữ, không giọng**: lời thành phụ đề; họ thêm giọng đọc của TikTok lúc đăng nếu muốn.
4. **Dài khoảng bao nhiêu giây?** Gợi ý 15, 30, 45, 60. Đây là mức dự kiến để chia thời gian cho các cảnh.
5. **Bao nhiêu cảnh?** Chỉ hỏi con số. Gợi ý một số theo độ dài, mỗi cảnh khoảng 4 đến 7 giây (nói nhiều thì 5 đến 10 giây). **Không** kèm dàn ý hay tên cảnh.
6. **Có muốn thêm ảnh sản phẩm, sticker hay logo tiệm không?** Các nút: "Không cần", "Có". Hỏi một lần cho cả video. Có logo thì hỏi luôn có muốn logo nằm ở mọi cảnh không.

## Bước 2: Hỏi từng cảnh

Tạo thư mục cho video trong thư mục đang làm việc, ví dụ `Kem chống nắng/`, có sẵn `Cảnh 1/`, `Cảnh 2/`... Nhớ đặt trong thư mục đang làm việc, vì Desktop và Documents hay bị máy Mac chặn.

Làm xong cảnh này mới sang cảnh sau. Với **từng** cảnh, hỏi theo đúng thứ tự:

1. **Nội dung: "Cảnh N nói gì, hiện chữ gì?"** **Không điền sẵn.** Dùng công cụ hỏi có nút nếu có: họ gõ nội dung vào ô trả lời khác, còn các nút là "Bạn gợi ý giúp mình" và, ở cảnh đầu, "Chỉ là intro, không nói gì"; ở cảnh cuối, "Chỉ là outro, không nói gì". Giải thích ngắn hai thứ họ có thể nhập:
   - **Lời nói**: câu được nói ra (hoặc chỉ hiện phụ đề nếu không có giọng). Dài bao nhiêu cũng được.
   - **Chữ nổi bật**: vài chữ to trên màn hình như tên món, giá, "MUA 1 TẶNG 1".

   Video không có lời thì chỉ hỏi chữ nổi bật. Giữ nguyên chữ của họ. Chỉ sửa lỗi chính tả rõ ràng, và nói lại đã sửa gì. Họ gõ một đoạn mà không rõ là lời hay chữ to thì hỏi lại một câu ngắn. Chữ nổi bật quá 8 chữ thì đưa một bản rút gọn để họ duyệt. Lời một cảnh quá 40 tiếng (hơn khoảng 12 giây) thì đề nghị tách làm hai cảnh, để họ quyết.
   Ở cảnh đầu tiên có lời, nhắc họ: câu đầu nên khiến người xem dừng lại trong 3 giây, như một câu hỏi, một con số hay ưu đãi. Chỉ nhắc, không viết thay.

   **Cảnh không lời (intro, outro):** không hỏi lời nữa, hỏi thẳng "Intro hiện gì?" (logo, tên tiệm, ảnh hay clip ngắn), rồi sang câu hỏi hình và độ dài như mọi cảnh. Chữ trên intro cũng do họ gõ.
   - Với intro, nhắc nhẹ một lần: người xem TikTok quyết định lướt hay ở lại trong 1 đến 3 giây đầu, intro chỉ có logo dễ làm họ lướt qua. Gợi ý giữ intro 1 đến 2 giây, hoặc thêm lên intro một dòng chữ hút mắt do họ tự viết. Họ vẫn muốn thì làm đúng ý họ.
   - Video **thu cả bài một lần**: cảnh không lời chỉ được ở đầu hoặc cuối video, giọng đọc tự bắt đầu sau intro. Họ muốn một cảnh không lời ở giữa thì giải thích máy không biết ngắt giọng chỗ nào, và để họ chọn: thêm lời cho cảnh đó, hoặc chuyển nó ra đầu hay cuối.
   - Logo đã nằm ở mọi cảnh mà intro hay outro cũng là logo thì tắt logo chung ở cảnh đó, cho khỏi trùng.
2. **Hình của cảnh: "Lấy hình ở đâu?"**
   - **Mình có ảnh hoặc video**: mở thư mục của cảnh đó bằng `open`, bảo họ kéo file vào rồi nhắn "xong". Kéo thẳng vào khung chat cũng được, khi đó bạn chép file vào thư mục.
   - **Mình sẽ quay**: đưa đúng câu họ vừa nhập và dặn: cầm điện thoại dọc, mặt quay về phía sáng, im lặng một giây trước và sau khi nói. Cảnh này chờ họ quay xong.
   - **Chỉ cần chữ trên nền màu**: không cần gì thêm.
   - **Nhờ AI vẽ** (tốn tiền): đọc phần "Cảnh do AI vẽ".

   Nếu ở Bước 1 họ muốn có ảnh sản phẩm, sticker hay logo, hỏi tiếp **"Thêm gì vào cảnh này không?"** với các nút "Không cần", "Ảnh sản phẩm", "Sticker, biểu tượng":
   - **Ảnh sản phẩm**: kéo ảnh vào thư mục cảnh. Ảnh chụp trên bàn, nền rối thì đề nghị tách nền để sản phẩm trông như sticker có viền trắng.
   - **Sticker, biểu tượng**: không cần file. Cho chọn 1 đến 2 biểu tượng cảm xúc (🔥 ưu đãi, ✨ làm đẹp, ❤️ cảm xúc, 👉 chỉ vào), hoặc họ kéo vào file PNG trong suốt hay GIF động của chính họ.
   - Rồi hỏi **đặt ở đâu**, với các nút: "Bạn chọn giúp mình", "Phía trên", "Góc trên bên phải", "Phía dưới". Họ có thể gõ kiểu "góc trái", "cạnh mặt", "to hơn", "nhỏ thôi". Chọn giúp thì đặt vào chỗ không che mặt người và không che sản phẩm chính, rồi cho hiện đúng lúc lời nhắc tới.
3. **Độ dài: "Cảnh này dài mấy giây?"** Chỉ hỏi khi cảnh **không có clip sẵn** (ảnh, nền màu, AI vẽ). Intro, outro gợi ý 1 đến 2 giây. Các nút là vài con số: một số lấy thời gian còn lại chia cho số cảnh còn lại, và không ngắn hơn thời gian đọc hết lời (khoảng 3,3 tiếng mỗi giây). Kèm một dòng "Đã dùng 18/60 giây".
   - Cảnh có clip: không hỏi, độ dài theo clip. Clip dài hơn nhiều so với dự kiến thì hỏi lấy đoạn nào.
   - Video **thu cả bài một lần**: cảnh có lời thì không hỏi, độ dài tự theo giọng đọc. Nói cho họ biết điều đó. Intro, outro vẫn hỏi.

Nhận file xong thì tự xem để biết trong đó có gì. Tạo ảnh thu nhỏ cho cả ảnh iPhone (HEIC) lẫn video bằng một lệnh: `mkdir -p "<thư mục video>/.xem" && qlmanage -t -s 700 -o "<thư mục video>/.xem" "<thư mục video>"/Cảnh*/*`, rồi đọc các file PNG trong đó. Ảnh mờ, quay ngang hay không khớp mô tả thì nói ngay và đề nghị cách xử lý.

Hết các cảnh:

- Video **thu cả bài một lần**: ghép lời các cảnh có lời, đúng thứ tự và giữ nguyên chữ, thành một bài để họ đọc (intro, outro không có trong bài). Báo độ dài ước tính (khoảng 3,5 tiếng mỗi giây), lệch nhiều so với dự kiến thì nói và để họ chọn có bớt lời không. Dặn: mở app Ghi âm trên iPhone, đọc chậm rãi, **ngừng một nhịp giữa các cảnh**, rồi AirDrop file sang máy và kéo vào thư mục video. Không cần cắt file, cảnh tự đổi theo lời. Bài họ đọc phải khớp chữ đã nhập; họ đọc khác thì sửa lại lời của cảnh đó cho khớp.
- Hỏi **nhạc**: có file nhạc thì kéo vào thư mục video, không thì để trống và chọn nhạc trong TikTok lúc đăng. Cách sau thường tốt hơn vì nhạc trong TikTok đã có bản quyền.

## Bước 3: Chốt rồi dựng

Tóm tắt bằng bảng: cảnh, số giây, hình, lời nói, chữ nổi bật, thứ thêm vào (sticker, ảnh sản phẩm) và chỗ đặt. Video nhiều lời thì cột lời chỉ ghi vài chữ đầu của đoạn. Hỏi "Mình dựng luôn nhé?". Nếu là lần đầu (chưa có `~/Library/Application Support/LamVideo/ffmpeg`), nói thêm trong chính câu hỏi đó: máy sẽ tải một công cụ ghép video miễn phí, khoảng 30 MB, chỉ một lần.

Khi họ đồng ý:

1. Chạy `bash "${CLAUDE_SKILL_DIR}/scripts/cai-dat.sh"`.
2. Đọc `${CLAUDE_SKILL_DIR}/references/kich-ban.md` rồi viết `kich-ban.json` trong thư mục video.
3. Chạy với thời gian chờ 10 phút: `osascript -l JavaScript "${CLAUDE_SKILL_DIR}/scripts/dung-video.js" "<thư mục video>/kich-ban.json"`. Kết quả bắt đầu bằng `OK` hoặc `LỖI`; lỗi thì tự sửa, chỉ hỏi người dùng khi thiếu file. Dòng `LƯU Ý` (vd ảnh không tách được nền) thì báo lại họ bằng lời thường và hỏi có muốn đổi ảnh không.
4. **Xem `xem-nhanh.jpg` trước khi đưa video.** Kiểm chữ và sticker có che mặt hay che sản phẩm không, có sai chính tả không, hình có đúng cảnh không, tổng thời gian có gần số giây họ muốn không. Video có giọng đọc chung thì xem kỹ chỗ đổi cảnh: hình phải đổi đúng lúc lời chuyển ý. Lệch thì sửa `say` của hai cảnh đó cho khớp đúng lời trong file ghi âm rồi dựng lại. Chưa ổn thì sửa và dựng lại.

## Bước 4: Đưa video và sửa

Gửi video bằng công cụ gửi file nếu có (`SendUserFile`), đồng thời mở bằng `open` để họ xem. Hỏi: "Bạn muốn sửa chỗ nào không?". Họ nói kiểu "chữ to quá", "cảnh 2 dài quá" thì sửa kịch bản và dựng lại, giữ nguyên phần họ không nhắc.

Khi họ ưng, đưa kèm một đoạn mô tả để dán lúc đăng với 3 đến 5 hashtag, và nói video nằm ở đâu. Cách chuyển sang điện thoại: bấm chuột phải vào file, chọn Chia sẻ, AirDrop.

## Khi họ bấm "Bạn gợi ý giúp mình"

Chỉ gợi ý cho đúng câu đang hỏi, dựa trên điều họ đã kể và vị trí của cảnh trong video. Giá, ưu đãi, công dụng không tự bịa: thiếu thì hỏi. Dàn ý tham khảo:

| Kiểu video | Dàn ý hay dùng |
|---|---|
| Mẹo, so sánh | Câu hỏi gây tò mò → mỗi ý một cảnh, có nhãn và ảnh sản phẩm → tên tiệm |
| Khuyến mãi | Nói ngay ưu đãi → từng món kèm giá, cắt nhanh 2 đến 3 giây → thời gian, địa chỉ |
| Giới thiệu sản phẩm | Vấn đề người xem gặp → sản phẩm → cách dùng, hợp với ai → mời ghé |
| Danh sách địa điểm, món ngon | Cảnh nền thật, chữ danh sách nằm trên |
| Kể chuyện | Khoảnh khắc đáng nhớ nhất trước → diễn biến → lời kết |

## Những điều cần giữ

- **Giá, khuyến mãi, công dụng, địa chỉ chỉ lấy từ lời người dùng.** Không tự thêm, vì video đăng lên là lời hứa của họ với khách.
- Với mỹ phẩm và thực phẩm chức năng, tránh "trị", "khỏi", "cam kết 100%", "tốt nhất"; luật quảng cáo cấm và TikTok hay gỡ. Dùng "hỗ trợ", "giúp da trông...". Thực phẩm chức năng cần dòng "Sản phẩm này không phải là thuốc, không có tác dụng thay thế thuốc chữa bệnh".
- Hình có mặt người khác hoặc lấy từ kênh khác thì nhắc họ xin phép trước. Sticker, logo của hãng khác tải trên mạng cũng vậy; biểu tượng cảm xúc thì dùng thoải mái.
- Giọng đọc "linh" có sẵn trong máy chỉ được Apple cho dùng cá nhân. Video bán hàng thì để họ tự thu giọng, hoặc dùng giọng đọc của TikTok lúc đăng.

## Cảnh do AI vẽ

Dịch vụ của Google, tính tiền vào tài khoản của người dùng, khoảng 0,07 USD (chừng 2.000 đồng) mỗi giây video. Chỉ gợi ý khi không có cách nào khác.

1. `osascript -l JavaScript "${CLAUDE_SKILL_DIR}/scripts/canh-ai.js" kiem-tra`. Chưa có mã thì hướng dẫn họ: vào aistudio.google.com/apikey, đăng nhập, bật thanh toán, bấm tạo mã, chép lại. Rồi chạy `... canh-ai.js" nhap-ma` để hiện ô dán mã. Dặn họ dán vào ô đó, **không dán vào khung chat**. Nếu họ lỡ dán vào chat, khuyên xoá mã đó và tạo mã mới.
2. Nói rõ số giây và số tiền của cảnh, **chờ họ đồng ý rồi mới chạy**, kể cả khi làm lại cảnh cũ, vì mỗi lần chạy là một lần trả tiền.
3. Viết mô tả bằng tiếng Anh vào `mo-ta.txt`: chủ thể, hành động, bối cảnh, ánh sáng, góc máy, "no text, no captions". Rồi chạy, chờ tối đa 10 phút: `... canh-ai.js" tao "<Cảnh N>/ai.mp4" <3-15 giây> "<mo-ta.txt>" ["<ảnh bắt đầu>"]`.
4. Không dùng AI để làm giả khách hàng, kết quả trước/sau, hay hình sản phẩm thật. Nhắc họ bật nhãn "Nội dung do AI tạo" khi đăng.
