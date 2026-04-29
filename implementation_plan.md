# Kế hoạch triển khai V4: Quản trị nội dung (CMS) cho Landing Pages

Bản kế hoạch này nhằm thực thi việc tách biệt lớp nội dung và lớp hiển thị, cung cấp công cụ cho phép nhân sự không chuyên IT cập nhật thông tin trên website tuyển sinh một cách dễ dàng, đúng với tinh thần của `implementation_plan_v4.md`.

## User Review Required

> [!WARNING]
> Có một sự **mâu thuẫn trong tài liệu `implementation_plan_v4.md`** cần bạn xác nhận trước khi thực hiện:
> 
> - Ở **Mục 4 và 5**, tài liệu đề xuất **tiến thẳng lên Mức 2: Xây dựng Admin Mini Portal (Headless CMS nhẹ)** bằng Node.js hoặc Python Flask do phương án Google Sheets có rủi ro.
> - Tuy nhiên, ở **Mục 9 (Cấu trúc kỹ thuật đề xuất trong codebase)**, cấu trúc thư mục vẫn đang hướng dẫn xây dựng các script đồng bộ từ Google Sheets (`sync_from_sheets.py`, `content-sync/`, `content-source/google_sheets_mapping.md`).
>
> **Lựa chọn của bạn là gì?**
> 1. Xây dựng một **Admin CMS (Web Portal)** hoàn chỉnh bằng Node.js / Python Flask (Phương án này sẽ mất nhiều thời gian hơn nhưng chuyên nghiệp và đúng với Mục 4, 5).
> 2. Hay xây dựng hệ thống **Đồng bộ qua Google Sheets** (Phương án này nhanh hơn, làm việc trực tiếp với Sheets theo Mục 9).

## Open Questions

> [!IMPORTANT]
> 1. Nếu chọn làm CMS Portal, chúng ta sẽ sử dụng công nghệ nào cho backend? (Đề xuất: Node.js + Express + SQLite/JSON files cho đơn giản, hoặc Python Flask).
> 2. Giao diện CMS Admin Portal sẽ tự code từ đầu hay dùng một framework/template có sẵn? (Tôi có thể tạo một giao diện quản trị HTML/CSS/JS đơn giản để thao tác).
> 3. Nếu chọn Google Sheets, bạn đã có sẵn file template Spreadsheets chưa để tôi bắt đầu viết mã đồng bộ?

## Proposed Changes (Giả định triển khai CMS Portal theo Mục 4 & 5)

Dưới đây là phương án triển khai dự kiến nếu chúng ta chọn xây dựng một CMS Admin Portal nhỏ.

### Admin CMS Backend (Node.js hoặc Python)

Sẽ tạo một ứng dụng server cục bộ / backend nhỏ để phục vụ giao diện quản trị và xử lý việc ghi file JSON.

#### [NEW] `cms/server.js` (hoặc `cms/app.py`)
Khởi tạo API Server để phục vụ Admin Portal. Có các endpoints:
- Đọc danh sách ngành từ `page-data.json`
- Cập nhật và lưu nội dung vào `page-data.json`
- Kích hoạt script build HTML (`build.py` hoặc `build-pages.js`)

#### [NEW] `cms/package.json`
Chứa các dependencies (ví dụ `express`, `cors` hoặc tương đương) cho hệ thống CMS.

---

### Admin CMS Frontend (Giao diện Quản trị)

Giao diện để cán bộ tuyển sinh đăng nhập và cập nhật dữ liệu.

#### [NEW] `cms/public/index.html`
Dashboard quản trị chung, liệt kê danh sách các ngành và chức năng quản lý.

#### [NEW] `cms/public/css/admin.css`
Giao diện (UI) hiện đại, sạch sẽ và dễ dùng cho CMS.

#### [NEW] `cms/public/js/admin.js`
Logic gọi API để tải dữ liệu, hiển thị trong các form nhập liệu trực quan (Rich Text, Input field) và lưu thay đổi.

---

### Tự động hóa Build System (Automation Bridge)

Tích hợp chức năng gọi tiến trình build khi người dùng nhấn "Xuất bản".

#### [MODIFY] `cms/server.js`
Thêm hàm gọi `child_process` để chạy lệnh `python scripts/build.py` tự động sau khi cập nhật JSON.

## Verification Plan

### Manual Verification
- Chạy server CMS. Mở trình duyệt truy cập Admin Portal.
- Thử sửa một thông tin ngành học (ví dụ: học phí, mô tả).
- Bấm "Xuất bản".
- Kiểm tra xem file `page-data.json` của ngành đó có được cập nhật không.
- Kiểm tra xem file `index.html` của trang tĩnh có được cập nhật tự động nhờ build script không.
- Load lại trang web tuyển sinh tĩnh để xác nhận nội dung đã thay đổi thành công.
