# Hướng Dẫn Cài Đặt Và Sử Dụng (Dễ Dàng Cho Mọi Máy)

Ứng dụng **Gridify Slicer** (Cắt ảnh) được thiết kế là một web-app thuần túy, có thể chạy trực tiếp trên bất kỳ máy tính nào mà **không cần cài đặt phần mềm bên thứ 3** hay thiết lập phức tạp.

## Cách 1: Sử dụng trực tiếp (Đơn giản nhất)

1. **Copy thư mục** chứa ứng dụng (`Cut image`) sang máy tính khác (qua USB, Zalo, Google Drive, v.v.).
2. Giải nén (nếu đang ở dạng file `.zip`).
3. Mở thư mục `Cut image`, tìm file **`index.html`**.
4. **Nhấp đúp chuột** vào file `index.html` (hoặc chuột phải chọn _Open with -> Google Chrome / Microsoft Edge / Cốc Cốc_).
5. Ứng dụng sẽ mở lên trên trình duyệt và bạn có thể sử dụng ngay lập tức (Kéo thả ảnh và cắt).
   - _Mẹo: Bạn có thể click chuột phải vào file `index.html` -> chọn **Send to** -> **Desktop (create shortcut)** để tạo biểu tượng mở nhanh ngoài màn hình chính._

---

## Cách 2: Cài đặt như một Chrome Extension (Tiện ích mở rộng) 
*(Nếu bạn muốn mở nhanh từ góc phải trình duyệt Chrome)*

Hiện tại mã nguồn đang chạy dạng web, để biến nó thành Extension trên Chrome, bạn chỉ cần làm thêm 1 bước nhỏ:
**1. Tạo file manifest.json (Nếu chưa có)**
Tạo một file có tên `manifest.json` trong chính thư mục `Cut image` và copy nội dung sau vào:
```json
{
  "manifest_version": 3,
  "name": "Gridify Slicer - Cut Image",
  "version": "1.0",
  "description": "Slice your storyboards effortlessly.",
  "action": {
    "default_popup": "index.html"
  }
}
```
**2. Cài đặt vào Chrome:**
- Bật trình duyệt Google Chrome, truy cập vào đường dẫn: `chrome://extensions/`
- Nhìn lên góc trên bên phải, bật chế độ **"Developer mode"** (Chế độ cho nhà phát triển).
- Nhấn nút **"Load unpacked"** (Tải tiện ích đã giải nén).
- Chọn đến thư mục `Cut image` của bạn.
- Xong! Giờ bạn có thể ghim ứng dụng này trên thanh công cụ của Chrome để mở nhanh bất cứ lúc nào.

## Ghi chú
- File cắt ra sẽ được tải xuống hoàn toàn tự động theo số thứ tự: `1.png`, `2.png`, `3.png`... (Từ trái qua phải, từ trên xuống dưới).
- Nút **"Download ZIP"** sẽ nén toàn bộ các ảnh đã cắt thành một file `.zip` tiện lợi.
