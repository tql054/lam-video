# Viết short.html

Trang chỉ cần phần thân. Bộ dựng tự chèn bộ khung (`assets/short.css`) và bộ chạy hiệu ứng (`assets/short-runtime.js`), rồi chụp từng khung 1080x1920 ở 30 khung mỗi giây. **Không** viết CSS animation, `@keyframes`, `transition` hay `setTimeout`: chúng không khớp với cách chụp từng khung. Mọi chuyển động khai bằng thuộc tính `data-*` bên dưới. Được thêm `<style>` riêng cho bố cục, màu, cỡ chữ.

Ảnh, nhạc dùng đường dẫn tương đối, nằm cùng thư mục với `short.html`.

## Khung

```html
<div class="khung nen-may" data-thoi-luong="15" style="--mau:#e2457a; --mau-2:#ff7aa8; --nen-1:#fff4f8; --nen-2:#ffd3e4">
  <img class="logo" src="logo.png" data-vao="0" data-hieu-ung="xuong">
  <section class="phan" data-tu="0" data-den="4" data-zoom> ... </section>
  <section class="phan" data-tu="4" data-den="8"> ... </section>
</div>
```

| Thuộc tính của `.khung` | Ý nghĩa |
|---|---|
| `data-thoi-luong` | Tổng số giây. Bỏ trống thì lấy theo màn kết thúc muộn nhất. |
| `data-ra` | Tên file video, mặc định trùng tên trang (`short.mp4`). |
| `data-nhac` | File nhạc, tự lặp nếu ngắn, nhỏ dần ở 1,2 giây cuối. Không có thì video im lặng. |
| lớp `nen-may` | Vẽ mây ở đáy, hai góc trên và tim bay lơ lửng (kiểu quảng cáo sáng, dễ thương). |
| lớp `nen-toi` | Nền tối, chữ sáng, chữ `<b>` màu vàng. Hợp công nghệ, giờ vàng, sự kiện đêm. |
| biến màu | `--mau` màu chính (tiêu đề, nút, dấu tích), `--mau-2` màu sáng hơn cho dải chuyển màu, `--nen-1` và `--nen-2` màu nền trên và dưới. |

Logo đặt ngoài các màn thì hiện suốt video, ở giữa phía trên. Không có file logo thì dùng `<div class="logo-chu">TÊN TIỆM</div>`. Nếu logo đã nằm suốt video thì màn mở không cần lặp lại tên tiệm.

## Màn

`<section class="phan" data-tu="a" data-den="b">`: hiện từ giây a đến trước giây b. Màn sau nên bắt đầu đúng lúc màn trước kết thúc. Nội dung xếp dọc, căn giữa màn hình; thêm lớp `tren` để dồn lên trên. Khung đã chừa vùng trên cho logo, vùng dưới (400px) và bên phải (140px) cho nút của TikTok, đừng ghi đè `padding` của `.phan`.

`data-zoom` làm cả màn phóng to rất chậm (5%), để màn hình không đứng im. Hợp với màn mở và màn có ảnh.

## Hiệu ứng của từng phần tử

| Thuộc tính | Ý nghĩa |
|---|---|
| `data-vao` | Giây bắt đầu hiện, **tính từ đầu màn**. Phần tử không có thuộc tính này thì hiện ngay khi màn hiện. |
| `data-hieu-ung` | `len` (mặc định, trồi lên), `xuong`, `trai` (trượt từ trái), `phai`, `phong` (phóng to bật nảy), `mo` (hiện dần), `dem` (chạy số), `go` (gõ từng chữ), `ve` (vẽ nét SVG), `cot` (cột mọc lên). |
| `data-dai` | Số giây của hiệu ứng, mặc định 0,6 (chạy số và vẽ 1,2; cột 0,9; gõ chữ theo độ dài câu). |
| `data-ra` | Giây biến mất sớm, tính từ đầu màn. Mặc định mọi thứ mờ đi cùng lúc trong 0,35 giây cuối màn. |
| `data-nhun` | Nhún lên xuống nhẹ sau khi hiện. Hợp với biểu tượng, ảnh sản phẩm, nút. |

Nhịp tốt: tiêu đề vào ở 0 đến 0,2; mỗi phần tử sau cách nhau 0,25 đến 0,4 giây; phần tử cuối vào trước khi màn hết ít nhất 1,5 giây để người xem kịp đọc.

- `dem`: số đích lấy từ `data-so` (hoặc từ chữ bên trong), `data-truoc` và `data-sau` là chữ đứng trước, sau số, vd `<span class="so-lon" data-hieu-ung="dem" data-so="300" data-sau="K">0</span>`. Số được viết kiểu Việt Nam (1.000).
- `go`, `dem`: chỉ dùng cho chữ thuần, không lồng `<b>` hay thẻ khác bên trong (chúng bị thay mất khi chạy).
- `cot`: phần tử phải có `style="height:..%"` (hoặc px); cột mọc từ 0 tới chiều cao đó.
- `ve`: chỉ cho `path`, `line`, `circle` trong `<svg>`, vd đường giao hàng vẽ dần trên bản đồ. Nét đứt sẽ thành nét liền trong lúc vẽ.

## Các khối có sẵn

| Lớp | Dùng cho |
|---|---|
| `tieu-de` (`h1`), thêm `nho` | Tiêu đề to chữ chuyển màu, viền trắng. Xuống dòng bằng `<br>` cho cân. |
| `phu` | Dòng phụ dưới tiêu đề. |
| `<b>` | Tô màu chính cho chữ quan trọng (giá, phần trăm). |
| `nhan`, thêm `trang` | Nhãn hình viên thuốc, vd `<div class="nhan"><span class="bt">⭐</span> Tích điểm mỗi đơn</div>`. |
| `the`, thêm `giua` | Thẻ trắng bo góc chứa các dòng. |
| `dong` | Một dòng trong thẻ, có dấu tích tròn. `data-icon="🎁"` để thay dấu tích bằng biểu tượng; lớp `so` để đánh số 1, 2, 3. |
| `ghi-chu` | Khung vàng cho điều kiện, lưu ý: `<div class="ghi-chu"><span class="bt">💡</span> Áp dụng đơn từ 300K</div>`. |
| `icon`, thêm `vua` hoặc `nho` | Biểu tượng cảm xúc rất to có bóng (230px, 160px, 100px). |
| `anh` | Ảnh chụp có khung bo góc. Dùng cho ảnh có nền. |
| `anh-noi` | Ảnh PNG nền trong suốt, nổi với bóng đổ. |
| `hang` | Xếp ngang các phần tử con (vd ba biểu tượng). |
| `so-lon` | Con số rất to màu chính. |
| `gia`, `gia-cu`, `giam` | Giá mới màu đỏ, giá cũ gạch ngang, tem giảm giá nghiêng. |
| `bieu-do` > `cot-o` > `cot` + `cot-ten` | Biểu đồ cột; `cot` thêm `vang` hoặc `bac` để đổi màu. Số bên trong cột, `<small>` cho đơn vị. |
| `nut` | Nút kêu gọi to, vd "Nhắn tin đặt ngay 👉". |
| `nho-chu` | Chữ nhỏ cuối màn (thời gian áp dụng, địa chỉ). |

Cỡ chữ đã hợp với màn hình điện thoại. Một màn không nên quá 5 khối; thẻ không quá 4 dòng; mỗi dòng nên vừa một hàng.

## Ví dụ: chương trình thành viên, 12 giây

```html
<div class="khung nen-may" data-thoi-luong="12">
  <div class="logo-chu" data-vao="0" data-hieu-ung="xuong">LYO</div>
  <section class="phan" data-tu="0" data-den="4" data-zoom>
    <div class="icon" data-vao="0.2" data-hieu-ung="phong" data-nhun>🎁</div>
    <h1 class="tieu-de" data-vao="0.5">Chương trình<br>khách hàng thân thiết</h1>
    <div class="nhan" data-vao="1.1" data-hieu-ung="phong"><span class="bt">⭐</span> Tích điểm mỗi đơn</div>
  </section>
  <section class="phan" data-tu="4" data-den="8">
    <h1 class="tieu-de nho">Quyền lợi thành viên</h1>
    <div class="the" data-vao="0.3">
      <div class="dong" data-vao="0.5" data-hieu-ung="trai">Giảm <b>10%</b> mọi đơn hàng</div>
      <div class="dong" data-vao="0.8" data-hieu-ung="trai">Quà sinh nhật mỗi năm</div>
      <div class="dong" data-vao="1.1" data-hieu-ung="trai">Miễn phí giao hàng từ 300K</div>
    </div>
    <div class="ghi-chu" data-vao="1.6" data-hieu-ung="phong"><span class="bt">💡</span> Đăng ký chỉ mất 30 giây</div>
  </section>
  <section class="phan" data-tu="8" data-den="12">
    <h1 class="tieu-de nho">Điểm càng nhiều<br>quà càng lớn</h1>
    <div class="bieu-do">
      <div class="cot-o"><div class="cot bac" style="height:25%" data-vao="0.3" data-hieu-ung="cot"><span data-vao="0.3" data-hieu-ung="dem" data-so="20">0</span></div><div class="cot-ten">Bạc</div></div>
      <div class="cot-o"><div class="cot" style="height:55%" data-vao="0.6" data-hieu-ung="cot"><span data-vao="0.6" data-hieu-ung="dem" data-so="100">0</span></div><div class="cot-ten">Vàng</div></div>
      <div class="cot-o"><div class="cot vang" style="height:90%" data-vao="0.9" data-hieu-ung="cot"><span data-vao="0.9" data-hieu-ung="dem" data-so="200">0</span></div><div class="cot-ten">Kim cương</div></div>
    </div>
    <div class="nut" data-vao="1.6" data-hieu-ung="phong" data-nhun>Đăng ký ngay 👉</div>
  </section>
</div>
```

Các con số và quyền lợi trong ví dụ chỉ để minh hoạ cách viết. Khi làm thật, mọi con số lấy từ lời người dùng.
