# 🎄 Thiệp Giáng sinh 3D

Thiệp Giáng sinh 3D tự chạy, mở bằng một đường link. Người nhận chạm vào hộp quà 🎁, nắp hộp bật ra cùng một luồng sáng, nhạc to dần lên, rồi thiệp tự diễn:

1. Bụi sáng tuôn ra từ hộp quà và tụ thành **cây thông**. Cây có ngôi sao, quả châu, **dây đèn màu chạy đuổi** dọc dải ruy băng, và ảnh treo quanh cây.
2. Cây **bung ra thành dải thiên hà** xoắn.
3. **Trình chiếu từng ảnh**, kèm chú thích nếu có.
4. Thu về thành cây, **tuyết rơi dày và pháo hoa**.
5. Hạt sáng ghép thành **tên người nhận**. Tên dài sẽ tự xuống 2 dòng. Nếu không điền tên thì ghép thành tiêu đề.
6. Hạt sáng chuyển thành **trái tim**, **lời chúc** hiện từng chữ, rồi đến chữ ký.
7. Cuối cùng hiện nút **↻ Xem lại**. Khoảng 20 giây sau, nhạc nhỏ dần rồi tắt.

Trên điện thoại yếu, thiệp tự giảm độ phân giải và bớt hạt sáng để chạy mượt. Muốn xem ở chất lượng đầy đủ để so sánh, thêm `?full` vào cuối link, ví dụ `.../mau-thiep.html?full`.

Thiệp có 3 chủ đề màu: **Cổ điển** (xanh và vàng), **Hồng ngọt**, **Xanh băng**. Chạy được trên điện thoại và máy tính.

---

## Các file trong thư mục

| File | Dùng để |
|---|---|
| `index.html` | **Trang tạo thiệp**: điền tên, lời chúc, chọn ảnh và nhạc, xem thử, tải thiệp |
| `card-template.js` | Mẫu thiệp mà trang tạo thiệp dùng. Phải luôn nằm cạnh `index.html` |
| `mau-thiep.html` | Thiệp mẫu để giới thiệu cho khách |
| `src/card.html` | Mã nguồn của thiệp, chỉ sửa khi muốn đổi hiệu ứng |
| `tools/build.mjs` | Chạy lại sau khi sửa `src/card.html` |

Mỗi thiệp tạo ra là **một file `.html` duy nhất**, trong đó có sẵn ảnh, nhạc và lời chúc.

---

## Cài đặt (làm một lần)

1. Đăng nhập GitHub, bấm **＋ → New repository**. Đặt tên, ví dụ `thiep`, chọn **Public**, rồi bấm **Create repository**.
2. Trong repo mới, bấm **uploading an existing file**. Kéo toàn bộ file và thư mục ở đây vào, rồi bấm **Commit changes**.
3. Vào **Settings → Pages**. Ở mục *Source* chọn **Deploy from a branch**, chọn nhánh **main**, thư mục **/ (root)**, rồi bấm **Save**.
4. Đợi 1–2 phút. Các trang sẽ có địa chỉ:
   - Trang tạo thiệp: `https://<tên-github>.github.io/thiep/`
   - Thiệp mẫu: `https://<tên-github>.github.io/thiep/mau-thiep.html`

> Bạn cũng có thể dùng trang tạo thiệp ngay trên máy mà không cần mạng nội bộ hay server: nhấp đúp file `index.html` là được (vẫn cần có Internet để tải thư viện 3D và phông chữ).

---

## Làm thiệp cho một khách

1. Mở trang tạo thiệp.
2. Điền **Gửi đến**, **Lời chúc**, **Ký tên**, rồi chọn **màu chủ đạo**.
3. Bấm **＋ Thêm ảnh**. Ảnh được thu nhỏ tự động. Dùng **← →** để đổi thứ tự, gõ chú thích dưới ảnh nếu muốn.
4. Bấm **♫ Chọn file nhạc**. Nên dùng file `.mp3` dưới 6 MB.
5. Bấm **▶ Xem thử** để xem toàn bộ thiệp.
6. Bấm **⬇ Tải thiệp** để tải về một file, ví dụ `tho-trang-k3f9.html`.
7. Vào repo trên GitHub, bấm **Add file → Upload files**, kéo file vừa tải vào, rồi bấm **Commit changes**.
8. Đợi 1–2 phút rồi gửi link cho khách:
   `https://<tên-github>.github.io/thiep/tho-trang-k3f9.html`

### Sửa thiệp đã gửi

Trên trang tạo thiệp, bấm **📂 Mở file thiệp cũ** và chọn file `.html` của khách. Sửa xong thì bấm **Tải thiệp**, rồi upload đè lên file cũ trên GitHub. **Giữ nguyên tên file** để link khách đang có vẫn dùng được.

> Mẹo: lưu tất cả file thiệp đã tải trong một thư mục trên máy (ví dụ `Khach/`) để sau này sửa lại.

---

## Lưu ý

- **Ảnh và nhạc là công khai.** Repo public nên ai vào trang GitHub của bạn cũng xem được các file thiệp. Hãy báo trước cho khách. Muốn kín hơn thì dùng Cloudflare Pages hoặc Netlify, hai dịch vụ này lấy được từ repo **private**.
- **Trang tạo thiệp cũng công khai.** Ai có link cũng dùng được. Nếu không muốn vậy, đừng upload `index.html` và `card-template.js` lên. Chỉ upload các file thiệp, còn trang tạo thiệp thì mở trên máy bằng cách nhấp đúp `index.html`.
- **Nhạc:** chỉ dùng nhạc bạn có quyền sử dụng, ví dụ nhạc miễn phí bản quyền hoặc nhạc khách tự gửi.
- **Dung lượng:** thiệp có 10 ảnh và một bài nhạc khoảng 4 MB sẽ nặng khoảng 6–7 MB. Trên 4G sẽ tải mất vài giây.
- **GitHub Pages** không dành cho mục đích kinh doanh. Nếu làm thiệp thuê thường xuyên, nên chuyển sang Cloudflare Pages hoặc Netlify. Cách dùng tương tự và có gói miễn phí.

---

## Tuỳ chỉnh nâng cao

Mã nguồn của thiệp nằm trong `src/card.html`. Sau khi sửa, chạy lệnh dưới đây (cần cài [Node.js](https://nodejs.org)) để cập nhật `card-template.js` và `mau-thiep.html`:

```
node tools/build.mjs
```

- Thời lượng từng cảnh nằm trong `const T = { ... }` (tính bằng giây). `name` là thời gian ghép tên, `nameHold` là thời gian giữ tên trên màn hình.
- Màu của từng chủ đề nằm trong `const THEMES = { ... }`. Mỗi chủ đề có màu bóng đèn (`bulbs`), màu hộp quà (`box`) và màu ruy băng (`ribbon`).

Thư viện dùng: [three.js](https://threejs.org) (giấy phép MIT, tải từ CDN jsDelivr) và phông chữ Google Fonts.
