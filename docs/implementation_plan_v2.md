# KẾ HOẠCH TRIỂN KHAI WEBSITE TUYỂN SINH (IMPLEMENTATION PLAN V2.0)

## 1. MỤC TIÊU
- Chuẩn hóa cấu trúc và giao diện cho toàn bộ 36+ trang ngành thuộc 4 hệ đào tạo (Chính quy, Sau Đại học, Thường xuyên, Từ xa).
- Nâng cao tỷ lệ chuyển đổi (Conversion Rate) thông qua nội dung thực tế, giao diện hiện đại và các CTA (Call-to-Action) tối ưu.
- Bổ sung các thông tin tăng độ tin cậy (Học phần, Giảng viên, Thông báo cập nhật).
- Đồng bộ quy trình làm việc giữa team Dev và team Content, rõ ràng về đầu ra và trách nhiệm.

## 2. PHẠM VI TRIỂN KHAI
- **Áp dụng cho:** Tất cả các landing page ngành học.
- **Yêu cầu kỹ thuật:** Code thuần HTML/CSS/JS (vanilla) dựa trên Design System hiện có, tối ưu PageSpeed, tích hợp GA4 tracking.
- **Yêu cầu nội dung:** Chuyên nghiệp, đúng format chuẩn SEO, tập trung vào điểm chạm (pain points) và thông tin thực tế mà người học quan tâm.

## 3. CẤU TRÚC TRANG NGÀNH MỞ RỘNG (IMPLEMENTATION CONTENT)

Bên cạnh các section cốt lõi (Hero, Tổng quan, Cơ hội việc làm, Học phí, FAQ...), phiên bản V2.0 yêu cầu tích hợp thêm 3 khu vực nội dung bắt buộc sau vào mỗi trang ngành:

### 3.1. Một số học phần tiêu biểu (Featured Modules)
*Mục đích:* Giúp người học/phụ huynh hình dung rõ giá trị thực tế của chương trình đào tạo, tránh liệt kê các môn học đại cương khô khan.
- **Nội dung (Team Content):** Chọn 4 - 6 học phần mang tính ứng dụng hoặc chuyên ngành cao nhất.
- **Cách viết:** 
  - Tên học phần (VD: *Pháp luật Thương mại điện tử*).
  - Mô tả (1-2 câu): Trình bày lợi ích, gắn với kỹ năng đầu ra hoặc công việc thực tế. (VD: *"Trang bị kỹ năng giải quyết tranh chấp trong kinh doanh online và bảo vệ quyền sở hữu trí tuệ trên không gian mạng."*)
- **Giao diện (Team Dev):** Thiết kế dạng Grid Card (Lưới) hoặc Timeline. Cần có icon minh họa tương ứng với từng nhóm kiến thức để tăng tính trực quan.

### 3.2. Đội ngũ Giảng viên (Faculty & Experts)
*Mục đích:* Xây dựng sự tin cậy (Trust) về chất lượng chuyên môn, uy tín của nhà trường và mối liên kết với doanh nghiệp.
- **Nội dung (Team Content):** Chọn lọc ít nhất 2-4 giảng viên tiêu biểu (Trưởng khoa, Giảng viên doanh nhân, Tiến sĩ/Chuyên gia đầu ngành).
- **Cách viết:**
  - Ảnh chân dung chuyên nghiệp, rõ nét.
  - Họ tên đầy đủ & Học hàm/Học vị.
  - Chuyên môn & Kinh nghiệm thực tiễn (VD: *"10 năm kinh nghiệm xử lý án Dân sự tại Tòa án", "Cố vấn chiến lược cho Tập đoàn Vingroup"*).
- **Giao diện (Team Dev):** Bố cục dạng Slider (nếu nhiều GV) hoặc Profile Cards ngang. Hình ảnh cắt theo tỷ lệ chuẩn, thiết kế card bo góc mượt mà (có thể dùng hiệu ứng hover nổi bật). Có gắn kèm logo/icon các doanh nghiệp mà giảng viên từng công tác để tăng độ uy tín.

### 3.3. Bảng Tin & Thông báo chuyên ngành (Announcements)
*Mục đích:* Tạo cảm giác "sống động" cho trang web, cập nhật thông tin kịp thời để tạo tính khan hiếm và giục giã hành động (Urgency).
- **Nội dung (Team Content):** Lịch xét tuyển đợt gần nhất, hạn chót nhận hồ sơ, thông tin học bổng độc quyền của ngành, sự kiện tư vấn, seminar chuyên đề sắp diễn ra.
- **Cách viết:** Tiêu đề ngắn gọn, có gán nhãn (tag) phân loại rõ ràng (VD: `<Hot>`, `[Tuyển sinh đợt 1]`, `[Seminar]`, `[Học bổng]`).
- **Giao diện (Team Dev):** 
  - Đề xuất bố trí dạng "Notice Board" hoặc Sidebar dính (Sticky) đặt cạnh Khu vực Form đăng ký xét tuyển. Hoặc dạng thanh "News Ticker" chạy ngang ở dưới Hero section.
  - Giao diện cần đơn giản để Content dễ dàng cập nhật mã HTML text mà không làm vỡ layout. Có nút "Xem chi tiết" nếu cần link ra ngoài.

## 4. QUY TRÌNH & PHÂN CÔNG (WORKFLOW & ASSIGNMENT)

| Giai đoạn | Team Content | Team Dev | Tiêu chuẩn hoàn thành (DoD) |
|-----------|--------------|----------|---------------------------|
| **1. Template (Mẫu)** | Cung cấp file Word/Sheet chứa data 3 phần mới (Học phần, Giảng viên, Thông báo) cho 1 ngành mẫu (VD: Luật Kinh Tế). | Dựng component UI cho 3 section mới (Modules, Faculty, Notice Board) trên CSS/HTML. | Component hiển thị chuẩn trên Mobile & Desktop. Hoạt động mượt mà. |
| **2. Tích hợp (Integrate)** | Review lại câu chữ, tối ưu SEO (chèn keyword vào tên/mô tả học phần). | Tích hợp component vào file `index.html` của ngành mẫu. | Không vỡ layout. Pass các bài kiểm tra UI/UX (TC-R01 đến TC-R07). |
| **3. Scale (Nhân bản)** | Tổng hợp data đồng loạt cho 35+ ngành còn lại trên Google Sheet. | Thay thế nội dung HTML hoặc chạy script generate cho các trang còn lại. | Đúng số liệu, đúng ảnh, không nhầm lẫn data giữa các ngành. |
| **4. Bàn giao (Handover)** | Xác nhận nội dung trực tiếp trên Staging. | Chạy Automation Test (`test.py`). Fix lỗi và Deploy production. | 100% test cases Pass. Lỗi hệ thống = 0. |

## 5. THỨ TỰ ƯU TIÊN (PRIORITIES)
1. **P0 (Cao nhất):** Hoàn thiện thiết kế và nội dung cho 1 ngành mẫu thuộc hệ Đại học Chính quy (Luật Kinh Tế) với đầy đủ 3 section mới. Chốt giao diện với Stakeholders.
2. **P1:** Triển khai nội dung Giảng viên và Học phần cho top các ngành "hot" (CNTT, QTKD, Kế toán, Ngôn ngữ Anh).
3. **P2:** Lên khung khu vực Thông báo động (Bao gồm logic đổi màu tag trạng thái thông báo).
4. **P3:** Nhân rộng format này cho các trang thuộc hệ Đào tạo Từ xa và Thường xuyên.

---
*Văn bản này nhằm đảm bảo sự phối hợp trơn tru, dứt khoát giữa Content, Design và Development trong lộ trình đưa website đi vào hoạt động thực tế.*
