# Cấu trúc kich-ban.json

Đường dẫn file tính từ thư mục chứa `kich-ban.json`. Thời gian tính bằng giây, `at`/`until` đếm từ đầu **cảnh**.

`at`/`until` còn nhận **một cụm từ trong `say` của cảnh**: thứ đó hiện (hoặc tắt) đúng lúc cụm từ được nói. Cách này luôn khớp hơn đoán số giây, nhất là khi lời dài. Không phân biệt hoa thường và dấu câu, nhưng phải đúng chữ có dấu.

```json
{
  "output": "Kem chống nắng.mp4",
  "music": { "file": "nhac.mp3" },
  "scenes": [
    {
      "source": "Cảnh 1/IMG_0012.MOV",
      "start": 0.5,
      "duration": 5,
      "say": "Đúng câu người trong clip nói, để làm phụ đề.",
      "texts": [{ "text": "3 cách bôi kem\nchống nắng", "style": "tieu-de", "until": 3 }],
      "products": [{ "files": ["Cảnh 1/kem-a.jpg", "Cảnh 1/kem-b.jpg"], "at": 3 }],
      "stickers": [{ "emoji": "✨", "pos": "tren-phai", "at": "chống nắng" }]
    }
  ]
}
```

## Video nhiều lời: một giọng đọc cho cả video

```json
{
  "output": "Giới thiệu tiệm.mp4",
  "voice": "giong-doc.m4a",
  "stickers": [{ "file": "logo.png", "pos": "tren-trai", "size": 0.16 }],
  "scenes": [
    { "source": "Cảnh 1/tiem.jpg", "say": "Chào cả nhà, đây là tiệm hoa Nắng ở Lê Lợi." },
    { "source": "Cảnh 2/hoa.jpg", "say": "Hoa về mỗi sáng, bó nào cũng cắm trong ngày.",
      "stickers": [{ "emoji": "🌸", "pos": [0.75, 0.4], "float": true, "at": "mỗi sáng" }] }
  ]
}
```

- `voice` ở ngoài cùng: **một** file ghi âm cả bài (hoặc `"linh"`). Mỗi cảnh có `say` là đúng đoạn lời của cảnh đó, ghép lại theo thứ tự phải đúng nguyên bài đã đọc.
- Cảnh **không** có `say` chỉ được ở đầu (intro) hoặc cuối (outro), ở giữa sẽ báo lỗi. Đặt `duration` cho chúng (clip thì mặc định theo clip). Giọng đọc bắt đầu sau intro; tiếng gốc của clip intro, outro được giữ. Máy tự tìm chỗ ngừng trong file để đổi cảnh, tự tính độ dài từng cảnh và tự khớp phụ đề.
- Khi đó `duration` và `voice` của từng cảnh bị bỏ qua (có `voice` riêng sẽ báo lỗi), tiếng gốc của clip bị tắt.
- Một cảnh nên có 17 đến 35 tiếng lời. Ít hơn 0,5 giây sẽ báo lỗi, gộp với cảnh bên cạnh.
- Không có giọng đọc mà chỉ có `say` trên ảnh hoặc nền màu: cảnh tự dài đủ để đọc phụ đề, khoảng 3,3 tiếng mỗi giây, ít nhất 3 giây.

## Cảnh

| Khoá | Nghĩa |
|---|---|
| `source` | Ảnh (cả HEIC) hoặc video. Bỏ trống = nền màu chuyển |
| `colors` | Hai màu nền khi không có `source`, vd `["#1B2A6B", "#4C7BD9"]` |
| `start` | Cắt video từ giây này |
| `duration` | Bỏ trống = hết clip, hoặc theo độ dài giọng đọc, hoặc 4 giây với ảnh |
| `fit` | `"day"` cắt cho đầy khung, `"vua"` giữ trọn hình và làm mờ hai đầu. Mặc định tự chọn |
| `say` | Lời nói. Phụ đề tự chia cụm và tự canh theo tiếng |
| `subtitles` | `false` = không hiện phụ đề |
| `voice` | File ghi âm (m4a, mp3...) thay tiếng của clip, hoặc `"linh"` để máy đọc `say` |
| `mute` | `true` = tắt tiếng clip gốc |
| `texts` | Chữ trên màn hình: `text`, `style`, `at`, `until`, `pos`, `scale` (1.4 = to hơn 40%). `\n` để xuống dòng |
| `products` | Hàng 1 đến 4 ảnh sản phẩm, tự tách nền: `files`, `at`, `until`, `pos`. `"cutout": false` để giữ nền |
| `inserts` | Hình che toàn màn hình trong lúc người nói vẫn nói: `file`, `at`, `until`, `start` |
| `stickers` | Ảnh dán đặt tự do, xem dưới. Đặt ở ngoài cùng thì hiện ở **mọi** cảnh (logo tiệm) |
| `globalStickers` | `false` = cảnh này không hiện sticker chung, vd cảnh cuối đã có tên tiệm to |

`music.volume`: mặc định 0.12 khi có tiếng nói, 0.9 khi không.

## Kiểu chữ

| `style` | Dùng cho | Chỗ mặc định |
|---|---|---|
| `tieu-de` | Câu mở đầu, chữ đen nền trắng viền đỏ. 3 giây đầu | trên |
| `nhan` | Nhãn ngắn có dấu tích xanh: "Da dầu", tên tiệm | trên |
| `gia` | Giá, số lớn: "115K" | dưới |
| `khuyen-mai` | Chữ trắng nền đỏ: "MUA 1 TẶNG 1" | dưới |
| `danh-sach` | Nhiều dòng, dòng đầu màu vàng. Nên đặt `"pos": "giua"` | trên |

## Sticker

| Khoá | Nghĩa |
|---|---|
| `emoji` | Một biểu tượng cảm xúc, vd `"🔥"`. Không cần file |
| `file` | Ảnh (PNG trong suốt, JPG, HEIC...) hoặc GIF, video ngắn (lặp liên tục) |
| `pos` | Chỗ đặt, xem dưới. Mặc định `tren-phai` |
| `size` | Cạnh dài nhất, tính theo bề ngang khung: `0.15` nhỏ (logo, emoji), `0.3` vừa (mặc định), `0.45` lớn (sản phẩm chính) |
| `cutout` | `true` = tách nền ảnh chụp, thêm viền trắng như sticker cắt sẵn. Ảnh chụp cận kín khung thường không tách được, khi đó kết quả có dòng `LƯU Ý` |
| `border` | `true` = thêm viền trắng cho PNG trong suốt · `false` = bỏ viền của ảnh đã tách nền |
| `shadow` | `false` = bỏ bóng đổ |
| `float` | `true` = nhún nhẹ lên xuống, hợp với emoji |
| `at`, `until` | Như chữ: số giây hoặc cụm từ trong lời |

Ảnh JPG/HEIC không tách nền có khung trắng bo góc. Ảnh PNG đã trong suốt giữ nguyên hình, có bóng đổ.
Hàng ảnh sản phẩm đều nhau ở giữa thì dùng `products`; một ảnh đặt riêng một góc, hoặc to nhỏ khác nhau, thì dùng `stickers`.

## Vị trí

`pos` của chữ, sản phẩm và sticker: hàng `tren`, `giua`, `duoi`, có thể ghép thêm cột `trai`, `phai`: `tren-trai`, `tren-phai`, `giua-trai`, `duoi-phai`... Không ghi cột = giữa.
Muốn đặt chính xác (cạnh mặt, trên tay người cầm): `[x, y]` là tâm của nó, tính theo phần khung hình, `[0, 0]` góc trên trái, `[1, 1]` góc dưới phải. Xem ảnh thu nhỏ của cảnh để chọn số.

Đặt theo hàng thì máy tự tránh: thứ gì cùng lúc mà đè lên thứ đã đặt sẽ được dời lên hoặc xuống chỗ trống gần nhất, luôn nằm dưới thanh trên của TikTok và trên phụ đề. Cột phải chừa sẵn chỗ cho cột nút thích, bình luận. Đặt bằng `[x, y]` thì nằm đúng chỗ, không tự tránh. Thứ tự giữ chỗ: sản phẩm, chữ, sticker chung, sticker của cảnh.

## Để video dễ xem

- Tối đa hai thứ trên màn hình cùng lúc, ngoài phụ đề và logo. Tiêu đề dưới 8 chữ.
- Sticker là điểm nhấn: mỗi cảnh một hai cái, không che mặt người, không che sản phẩm.
- Cảnh chỉ có chữ trên nền màu thì đặt `"scale": 1.3` trở lên, không thì trông trống.
- Cho chữ, sản phẩm và sticker hiện đúng lúc nhắc tới (`"at": "<cụm từ>"`), đừng hiện hết từ đầu cảnh.
- Người nói một mạch dài: cắt clip đó thành nhiều cảnh liên tiếp bằng `start` và `duration`, mỗi ý một cảnh.
- Clip có tiếng thì `say` phải đúng lời trong clip. Không rõ lời thì hỏi, đừng đoán. Không nghe được clip là chuyện bình thường, bạn chỉ xem được hình.
- Chưa biết clip quay gì: `"$HOME/Library/Application Support/LamVideo/ffmpeg" -y -i "<clip>" -vf "fps=1,scale=200:-2,tile=6x4" -frames:v 1 -update 1 "<ảnh tạm>.jpg"` rồi xem ảnh đó.
