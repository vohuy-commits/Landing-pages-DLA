# KẾ HOẠCH TRIỂN KHAI V5: TỐI ƯU HÓA CHUYỂN ĐỔI (CRO) & HỆ THỐNG LEAD TRACKING

Mục tiêu của **Phase V5** là hoàn thiện bộ Component chuyên biệt nhằm tối ưu hóa tỷ lệ chuyển đổi (CRO) và nâng cao trải nghiệm người dùng trên các Landing Page. Đồng thời, xây dựng hệ thống theo dõi Lead (khách hàng tiềm năng) từ lúc đăng ký đến lúc quản lý.

## 1. Hiện trạng các Component (Kiểm kê)

Dựa trên danh sách các Component bạn đề xuất, một số tính năng đã được chúng ta triển khai thành công ở các Phase trước. Cụ thể:

| Component | Trạng thái hiện tại | Kế hoạch trong V5 |
| :--- | :--- | :--- |
| **Anchor Navigation** | ✅ Đã hoàn thành | Đã có Floating Navigator (Thanh bên phải màn hình). Hoạt động tốt. |
| **FAQ Accordion** | ✅ Đã hoàn thành | Đã có CSS/HTML chuẩn (`faq-section`). Sẽ duy trì và mở rộng nội dung CMS nếu cần. |
| **Form Đăng ký Tư vấn** | ⏳ Đang hoàn thiện | Đã có giao diện form (`contact-section`). **Cần nâng cấp** gửi dữ liệu về Lead Tracking API thay vì reload trang. |
| **Block Học bổng** | ✅ Đã hoàn thành | Đã có giao diện bảng học phí và học bổng. |
| **Block Phụ huynh quan tâm**| ✅ Đã hoàn thành | Đã có khối UI riêng (`parent-box`). |

---

## 2. Các Component cần PHÁT TRIỂN MỚI trong V5

### 2.1. Sticky CTA Mobile (Thanh nút gọi/đăng ký nổi trên điện thoại)
- **Mục đích:** Giúp thí sinh gọi điện hoặc nhấn mở form đăng ký tư vấn nhanh chóng khi lướt web trên thiết bị di động, không cần phải cuộn màn hình lên/xuống để tìm nút.
- **Thiết kế & Giải pháp:**
  - Áp dụng CSS `position: fixed; bottom: 0;` (chỉ hiển thị khi `max-width: 768px`).
  - Gồm 2 nút bấm chính: **"Gọi Hotline"** (màu nền xanh lá) và **"Đăng ký ngay"** (màu nền xanh dương/đỏ).
  - Có thể tích hợp thêm các icon chat (Zalo/Messenger) dạng pop-up tròn nhỏ.

### 2.2. Quick Info Bar (Thanh tóm tắt thông tin nhanh)
- **Mục đích:** Giúp người xem nắm bắt ngay các thông tin thiết yếu nhất của ngành học mà không cần phải đọc lướt quá nhiều khối nội dung.
- **Thiết kế & Giải pháp:**
  - Đặt ngay bên dưới Hero Banner (sau màn hình đầu tiên).
  - Thiết kế dạng thanh ngang (Horizontal flex) hoặc Card chứa 4 ô thông tin nổi bật: `Mã ngành`, `Học phí (ước tính)`, `Tổ hợp xét tuyển`, `Thời gian đào tạo`.
  - Responsive: Chuyển thành dạng Grid 2x2 gọn gàng trên mobile.

### 2.3. Related Programs (Gợi ý Ngành liên quan)
- **Mục đích:** Tăng thời gian on-site, giữ chân người dùng nếu họ cảm thấy ngành đang xem chưa thực sự phù hợp nhưng vẫn quan tâm đến nhóm ngành tương tự.
- **Thiết kế & Giải pháp:**
  - Thêm một section cuối trang (trước Footer).
  - Trong quá trình build, `build.py` sẽ tự động quét thư mục để gợi ý ngẫu nhiên 3 ngành thuộc cùng hệ đào tạo (Ví dụ: Đang xem *Kế toán*, gợi ý *Quản trị kinh doanh*, *Kinh doanh quốc tế*, *Luật kinh tế*).

### 2.4. Hệ thống Lead Tracking & Dashboard (Thu thập và Theo dõi)
- **Mục đích:** Ghi nhận nguồn gốc, ngành đăng ký, lưu trữ dữ liệu thí sinh vào một nơi tập trung để Cán bộ theo dõi hiệu quả.
- **Thiết kế & Giải pháp:**
  - **Frontend (Thu thập):**
    - Viết script JS bắt thông tin `UTM tags` (source, medium, campaign) từ URL và lưu vào LocalStorage/SessionStorage.
    - Gắn thêm Hidden fields vào Form đăng ký để gửi kèm UTM tags và `Tên ngành đăng ký`.
  - **Backend API (Xử lý):**
    - Thêm một route POST `/api/leads` trên `cms/app.py` để nhận dữ liệu JSON từ Form gửi về.
    - Lưu dữ liệu đăng ký vào file `data/leads.json` (hoặc cơ sở dữ liệu SQLite mini).
  - **CMS Admin Portal (Quản lý):**
    - Thêm 1 Tab **"Quản lý Lead"** vào giao diện Admin (`http://localhost:5000`).
    - Tại đây Cán bộ Tuyển sinh có thể xem bảng danh sách các thí sinh đăng ký, hiển thị: Tên, SĐT, Ngành quan tâm, Nguồn đăng ký (UTM), Thời gian.
    - Bổ sung nút **Export to Excel / CSV** để tải dữ liệu về chạy Telesale.

---

## 3. Lộ trình Triển khai (Execution Plan)

- **Bước 1 (UI Components):**
  - Cập nhật `_template/index.html` và `_shared/css/components.css` để thêm mã HTML/CSS cho **Sticky CTA Mobile** và **Quick Info Bar**.
- **Bước 2 (Automation & Data):**
  - Sửa script `build.py` để tự động render khối **Related Programs** thông minh dựa vào thư mục anh em cùng cấp.
- **Bước 3 (Lead Backend):**
  - Phát triển API `/api/leads` trong `cms/app.py`. Khởi tạo hệ thống lưu trữ tĩnh an toàn.
- **Bước 4 (Lead Frontend & Dashboard):**
  - Lập trình JS trên file Landing Page (như `main.js`) để call API khi submit Form.
  - Lập trình giao diện Dashboard Quản lý Lead trong thư mục `cms/public/`.
- **Bước 5 (Testing & Bàn giao):**
  - Chạy thử toàn trình (End-to-End Test): Đóng giả thí sinh truy cập từ link có mã UTM, điền form, và vào CMS kiểm tra xem Lead có đổ về thành công kèm thông tin theo dõi nguồn hay không.
