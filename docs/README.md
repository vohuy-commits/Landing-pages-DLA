# Hướng Dẫn Sử Dụng Hệ Thống Tuyển Sinh DLA (CMS V4)

Chào mừng bạn đến với Hệ thống Quản trị Nội dung (CMS) dành cho Landing Page Tuyển sinh của Đại học Kinh Tế Công Nghiệp Long An (DLA).

Hệ thống này được thiết kế theo kiến trúc **Tự động hóa hoàn toàn**, giúp cán bộ Tuyển sinh và Marketing dễ dàng cập nhật thông tin trên Web mà KHÔNG cần biết lập trình.

---

## 🚀 1. Khởi động hệ thống (Dành cho Quản trị viên/IT)

Để sử dụng CMS và chỉnh sửa nội dung, bạn cần bật công cụ quản trị nội bộ lên trước.

**Bước 1: Khởi động CMS Server**
Mở Terminal (Command Prompt / PowerShell) và chạy lệnh sau:
```bash
python cms/app.py
```
> Khi thấy thông báo `Running on http://127.0.0.1:5000`, CMS đã sẵn sàng.

**Bước 2: Mở giao diện Quản trị CMS**
Mở trình duyệt (Chrome/Edge/Safari) và truy cập vào địa chỉ: 
👉 **http://localhost:5000**

---

## ✏️ 2. Hướng dẫn cập nhật nội dung (Dành cho Cán bộ)

1. Truy cập vào giao diện CMS (http://localhost:5000).
2. Tại màn hình chính, bạn sẽ thấy danh sách tất cả các **Hệ đào tạo** và **Chuyên ngành** hiện có (Ví dụ: Đại học chính quy -> Kế toán).
3. Bấm vào nút **Sửa** ở bên cạnh tên ngành mà bạn muốn thay đổi thông tin.
4. Giao diện chỉnh sửa sẽ hiện ra. Tại đây bạn có thể thay đổi:
   - Thông tin chung (Mã ngành, Mô tả ngắn).
   - Ảnh bìa (Hero Background).
   - Thống kê nổi bật (Ví dụ: 95% có việc làm).
   - Nội dung chương trình học, cơ hội nghề nghiệp.
   - Học phí, Học bổng và Tổ hợp xét tuyển.
5. Sau khi chỉnh sửa xong, cuộn xuống dưới cùng và nhấn nút **Lưu và Xuất bản (Build)**.
6. Hệ thống sẽ tự động cập nhật và sinh ra trang Web hoàn chỉnh chỉ trong 1-2 giây.

---

## 🌐 3. Xem trước trang Web thực tế (Preview)

Để xem trang Landing Page hiển thị thực tế trên mạng trông như thế nào sau khi xuất bản, bạn cần bật máy chủ web tĩnh:

**Bước 1: Khởi động Web Server**
Mở một cửa sổ Terminal MỚI (không tắt cửa sổ đang chạy CMS) và chạy:
```bash
python -m http.server 8080 -d landing-pages
```

**Bước 2: Truy cập trang Web**
Mở trình duyệt và truy cập vào (ví dụ ngành Kế toán hệ Chính quy):
👉 **http://localhost:8080/dai-hoc-chinh-quy/ke-toan/**

Mọi thay đổi bạn vừa thực hiện bên CMS sẽ hiển thị ngay lập tức tại đây, bao gồm cả thanh **Floating Navigator** (Thanh điều hướng nổi) ở góc phải màn hình.

---

## 🛠️ 4. Kiểm tra chất lượng tự động (Testing)

Nếu bạn muốn kiểm tra xem toàn bộ các trang đã được tạo ra có đạt chuẩn chất lượng (không bị lỗi kỹ thuật, chuẩn SEO, không sót chữ mẫu) hay chưa, bạn có thể chạy công cụ Kiểm thử Tự động:

```bash
python scripts/test.py
```

Hệ thống sẽ rà soát toàn bộ cấu trúc mã nguồn của hàng chục trang Web cùng lúc và báo cáo kết quả `[V] All checks passed` nếu mọi thứ đều hoàn hảo.

---

## 📁 5. Thông tin cấu trúc mã nguồn

Nếu bạn là Lập trình viên muốn tìm hiểu sâu về Kiến trúc Headless CMS và cơ chế Sinh trang tĩnh (SSG) của hệ thống, vui lòng tham khảo file:
👉 **`docs/README_CODE_STRUCTURE.md`**
