# Cấu trúc kich-ban.json

Đường dẫn file tính từ thư mục chứa `kich-ban.json`. Thời gian tính bằng giây, `at`/`until` đếm từ đầu **cảnh**.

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
      "products": [{ "files": ["Cảnh 1/kem-a.jpg", "Cảnh 1/kem-b.jpg"], "at": 3 }]
    }
  ]
}
```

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

`music.volume`: mặc định 0.12 khi có tiếng nói, 0.9 khi không.

## Kiểu chữ

| `style` | Dùng cho | Chỗ mặc định |
|---|---|---|
| `tieu-de` | Câu mở đầu, chữ đen nền trắng viền đỏ. 3 giây đầu | trên |
| `nhan` | Nhãn ngắn có dấu tích xanh: "Da dầu", tên tiệm | trên |
| `gia` | Giá, số lớn: "115K" | dưới |
| `khuyen-mai` | Chữ trắng nền đỏ: "MUA 1 TẶNG 1" | dưới |
| `danh-sach` | Nhiều dòng, dòng đầu màu vàng. Nên đặt `"pos": "giua"` | trên |

`pos`: `tren`, `giua`, `duoi`. Chữ và sản phẩm cùng chỗ, cùng lúc sẽ tự xếp chồng, sản phẩm nằm trên. Phụ đề có chỗ riêng.

## Để video dễ xem

- Tối đa hai thứ trên màn hình cùng lúc, ngoài phụ đề. Tiêu đề dưới 8 chữ.
- Cảnh chỉ có chữ trên nền màu thì đặt `"scale": 1.3` trở lên, không thì trông trống.
- Cho chữ và sản phẩm hiện đúng lúc nhắc tới, đừng hiện hết từ đầu cảnh.
- Người nói một mạch dài: cắt clip đó thành nhiều cảnh liên tiếp bằng `start` và `duration`, mỗi ý một cảnh.
- Clip có tiếng thì `say` phải đúng lời trong clip. Không rõ lời thì hỏi, đừng đoán. Không nghe được clip là chuyện bình thường, bạn chỉ xem được hình.
- Chưa biết clip quay gì: `"$HOME/Library/Application Support/LamVideo/ffmpeg" -y -i "<clip>" -vf "fps=1,scale=200:-2,tile=6x4" -frames:v 1 -update 1 "<ảnh tạm>.jpg"` rồi xem ảnh đó.
