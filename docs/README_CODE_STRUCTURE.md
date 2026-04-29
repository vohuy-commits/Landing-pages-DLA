# HƯỚNG DẪN CẤU TRÚC CODE (CODE STRUCTURE GUIDE)

Tài liệu này dành cho Developer, Content Editor, và những người chịu trách nhiệm phát triển, bảo trì hệ thống Landing Page tuyển sinh của trường Đại học Kinh Tế Công Nghiệp Long An (DLA).

Bắt đầu từ phiên bản **V3**, dự án áp dụng mô hình sinh trang tĩnh (**Static Site Generator** - SSG) bằng Python. Mô hình này được ra đời để tách biệt hoàn toàn phần thiết kế (HTML/CSS) với phần nội dung (JSON), giúp cập nhật hàng loạt nhanh chóng, tránh sai sót đóng/mở thẻ HTML và dễ dàng nhân rộng ra các chuyên ngành khác.

---

## 1. TỔNG QUAN KIẾN TRÚC TOÀN BỘ LANDING PAGE 

Thư mục gốc của hệ thống là `landing-pages/`. Cấu trúc được chia làm 3 nhóm chính: **Template dùng chung**, **Dữ liệu riêng của từng ngành**, và **Công cụ Build**.

```bash
/cai_thien_website_truong/
├── cms/                         # [Bổ sung V4] Ứng dụng CMS Admin Portal (Python Flask).
│   ├── app.py                   # Server API & Trạm Tự động hóa gọi scripts/build.py.
│   └── public/                  # Giao diện Admin UI (HTML/CSS/JS).
├── scripts/
│   ├── build.py                   # Script Python cốt lõi sinh HTML tĩnh từ JSON.
│   ├── test.py                    # Script kiểm thử tự động UI/UX và cấu trúc thẻ HTML.
│   └── generate_missing_pages.py  # Script tự động khởi tạo dữ liệu cho các ngành mới.
│
├── landing-pages/
│   ├── _template/                 
│   │   └── index.html             # [Template] Khung sườn HTML chung chứa UI dùng chung (VD: Floating Navigator) và các placeholder như {{HERO_SECTION}}. Không sửa data ở đây.
│   │
│   ├── _shared/ 
│   │   ├── css/                   # Design system, CSS dùng chung toàn site (bao gồm cả components như Floating Navigator).
│   │   ├── img/                   # Tài nguyên ảnh, logo, icon dùng chung.
│   │   └── sections/              # Chứa các component xử lý giao diện.
│   │
│   ├── index.html                 # Trang chủ cổng tuyển sinh chính thức (chứa tổng hợp các hướng rẽ).
│   │
│   ├── dai-hoc-chinh-quy/         # [Hệ Đào Tạo] Phân vùng các ngành học đại học chính quy
│   │   ├── ke-toan/               # [Ngành Học] Mỗi ngành có thư mục riêng
│   │   │   ├── page-data.json     # TRÁI TIM CỦA TRANG NGÀNH: Chỉ chứa Dữ liệu, text, URL ảnh.
│   │   │   └── index.html         # File này được TỰ ĐỘNG SINH RA từ _template và page-data.json. 
│   │   ├── du-lich/
│   │   └── ...
│   │
│   └── dao-tao-tu-xa/             # [Hệ Đào Tạo] Nhóm các ngành học từ xa
│       ├── ke-toan/
│       ├── luat-kinh-te/
│       └── ...
└── docs/                          # Tài liệu dự án
```

---

## 2. HƯỚNG DẪN CẬP NHẬT, CHỈNH SỬA THÔNG TIN MỘT NGÀNH

> **QUY TẮC CỐT LÕI:** Cán bộ Tuyển sinh và Marketing **tuyệt đối không** chỉnh sửa thủ công vào file `index.html` hay `page-data.json` bên trong thư mục code. Mọi thay đổi về chữ, ảnh, link, danh sách thông báo được thực hiện bằng giao diện trực quan thông qua **CMS Admin Portal**.

### Ví dụ 1: Cập nhật thông tin/số liệu chung của một chuyên ngành
Giả sử chuyên ngành **Kế toán Hệ Chính quy** có sự thay đổi tỷ lệ sinh viên có việc làm từ "90%+" thành "95%+".

1. Đăng nhập vào hệ thống CMS Admin Portal của trường.
2. Tìm đến chuyên mục **Quản lý Trang Ngành** > Chọn **Kế toán (Hệ Chính Quy)**.
3. Ở Form nhập liệu mục "Thống kê nổi bật", sửa chữ tỷ lệ từ 90% thành 95%.
4. Nhấn **Lưu & Xuất bản**. CMS sẽ lập tức ghi đè cấu hình mới và gọi ngầm lệnh sinh giao diện. Web được update tức thì.

### Ví dụ 2: Thêm một Bảng Tin hay Thông Báo Tuyển Sinh
Nếu bạn muốn phòng Tuyển sinh gắn thêm một sự kiện "Thông báo nhập học đợt 3" cho ngành Kế toán.

1. Tại cửa sổ CMS, vào menu **Quản lý Thông báo Tuyển sinh**.
2. Bấm **Tạo mới thông báo**: Điền Tiêu đề, Ngày tháng, Nội dung và đính kèm Link PDF.
3. Ở khu vực phân loại, tick chọn hiển thị tại trang "Ngành Kế Toán".
4. Nhấn **Xuất bản bài viết**.

### Ví dụ 3: Cập nhật Hồ sơ Đội ngũ Giảng viên
1. Tại giao diện CMS Admin, tab **Đội ngũ Cán bộ / Giảng viên**.
2. Nhấn nút Thêm mới. Upload file ảnh vào phần Avatar, nhập Thông tin Học hàm - Học vị.
3. Nhấn Lưu lại để website nhận diện ảnh vừa tải lên.

---

## 3. QUY TRÌNH THÊM MỚI HOÀN TOÀN MỘT NGÀNH (E.g. Ngành Ngôn Ngữ Anh)

Việc mở mới một trang Landing Page cho ngành mới hoàn toàn tự động trên hệ thống, rút ngắn thời gian chuẩn bị từ vài ngày xuống còn vài phút:

1. **Khởi tạo:** Trong giao diện CMS Admin Portal, nhấn nút **Thêm Trang Landing Page Mới**.
2. **Khai báo cơ bản:** Điền tên ngành "Ngôn ngữ Anh", chọn Khối đào tạo "Hệ Chính quy". Hệ thống tự sinh cấu trúc thư mục chuẩn.
3. **Biên tập nội dung:** Upload các Background Banner đẹp mắt, điền danh sách các Môn học thú vị của ngành. Các format hiển thị được khóa cứng đúng chuẩn nhận diện thương hiệu DLA.
4. **Xuất bản:** Nhấn nút **Publish To Web**. Quá trình tự động hóa (Automation Bridge) sẽ sinh ra 1 file `index.html` ở trang đích, thân thiện với thiết bị di động, tốc độ chuẩn SEO. Khách truy cập có thể đăng ký ngành học ngay lập tức.

---

## 4. CÁC PLACEHOLDER ĐƯỢC SUPPORT TRONG `build.py` 

Khi có sự đổi mới về Kiến trúc HTML/Giao diện chung của cả trường, bạn sẽ vào file master `_template/index.html` để cập nhật. Ở đây có các từ khóa Placeholder. Khi script quét tới đây, nó sẽ chèn nội dung giao diện được biên dịch vào.

- `{{META_TITLE}}`: Nạp thẻ `<title>` SEO.
- `{{META_DESCRIPTION}}`: Nạp Meta Description SEO.
- `{{HERO_SECTION}}`: Render nguyên khối banner ảnh bìa, các logo badge điểm mạnh của ngành.
- `{{NEW_SECTIONS}}`: Một khối bọc tổ hợp 3 chức năng: **Học Phần**, **Giảng Viên**, và **Bảng Tin**.

> **Mẹo kỹ thuật (Dành riêng cho Lập trình viên):**
> Nếu muốn thêm một khối giao diện mới toanh (ví dụ: Cảm Nhận Phụ Huynh). 
> 1. Vào `scripts/build.py` viết một hàm `render_parent_reviews(data)`.
> 2. Đặt `{{PARENT_REVIEWS}}` vào thẻ `index.html` của thư mục `_template`.
> 3. Cập nhật `build.py` để tìm và gọi lệnh `.replace('{{PARENT_REVIEWS}}', render_parent_reviews(...))`

---

## 5. MÔI TRƯỜNG PHÁT TRIỂN / CHẠY THỬ (LOCAL TEST)

Sau khi chạy lệnh Build xong, bạn chỉ cần một Web Server nhẹ cơ bản (không cần Database hay hệ thống phức tạp) là chạy được web:

```bash
cd "cai thien website truong"
python -m http.server 8080 -d landing-pages
```
Sau đó mở trình duyệt: `http://localhost:8080/dai-hoc-chinh-quy/ke-toan/` sẽ lên giao diện đầy đủ.
*(Note: Nếu server báo occupied thì đổi 8080 thành 8081)*.
