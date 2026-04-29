# KẾ HOẠCH TRIỂN KHAI V4
## Mục tiêu: tổ chức hệ thống landing page và nội dung tuyển sinh theo hướng người không rành IT cũng có thể cập nhật dễ dàng

---

## 1. Bối cảnh

Ở giai đoạn trước, hướng tổ chức lại landing page tập trung vào việc gom phần giao diện và nội dung dùng chung vào `shared`, còn phần riêng của từng ngành thì giữ riêng để giảm sửa lặp.

Tuy nhiên, nếu chỉ dừng ở mức đó thì việc cập nhật thực tế vẫn còn phụ thuộc vào team kỹ thuật, vì các nội dung như:

- thông tin ngành
- điều kiện nhập học
- thông báo tuyển sinh
- thông báo công bố danh sách trúng tuyển
- lịch tuyển sinh
- học phí
- đối tượng tuyển sinh
- FAQ
- CTA, form, đầu mối liên hệ

vẫn có thể đang nằm trong file code, file JSON, hoặc cấu trúc mà nhân sự không chuyên IT khó thao tác.

Do đó, phiên bản V4 cần đi thêm một bước:

**không chỉ tách shared cho dev dễ bảo trì, mà còn phải tổ chức theo hướng có tầng quản trị nội dung để nhân sự không chuyên IT có thể cập nhật được.**

---

## 2. Mục tiêu của V4

V4 hướng đến 5 mục tiêu chính:

### 2.1. Người không chuyên IT vẫn cập nhật được
Cán bộ tuyển sinh, phòng đào tạo, truyền thông, thư ký khoa có thể cập nhật nội dung mà không cần sửa code.

### 2.2. Nội dung được quản lý tập trung
Không để thông tin nằm rải rác ở nhiều landing page hoặc nhiều file khó tìm.

### 2.3. Giao diện vẫn dùng chung
Phần hiển thị tiếp tục dùng template, section, component chung để giữ đồng bộ.

### 2.4. Có phân quyền và kiểm soát
Không phải ai cũng sửa được mọi thứ. Phải có người nhập, người duyệt, người công bố.

### 2.5. Dễ mở rộng lâu dài
Sau này thêm ngành mới, đợt tuyển sinh mới, phương thức tuyển sinh mới, hoặc danh sách trúng tuyển mới thì vẫn theo cùng một quy trình.

---

## 3. Quan điểm triển khai

## 3.1. Không để non-IT staff sửa file code
Đây là nguyên tắc quan trọng nhất.

Người không chuyên IT không nên phải:
- mở repo
- sửa HTML/JS/JSON trong source code
- push code
- deploy site

Nếu để họ làm như vậy thì sớm muộn cũng phát sinh lỗi.

## 3.2. Tách rõ 2 phần
### Phần 1: lớp hiển thị
Do dev quản lý:
- giao diện
- component
- template
- logic render
- SEO helper
- script build/sync

### Phần 2: lớp nội dung
Do các đơn vị nghiệp vụ cập nhật:
- thông tin ngành
- điều kiện nhập học
- thông báo tuyển sinh
- thông báo trúng tuyển
- FAQ
- lịch mốc tuyển sinh
- học phí
- tài liệu hướng dẫn
- file đính kèm

## 3.3. Dữ liệu phải đi qua một “nơi nhập liệu trung tâm”
Muốn non-IT staff cập nhật dễ thì phải có một nơi nhập liệu rõ ràng. Không sửa trực tiếp từng landing page.

---

## 4. Đề xuất hướng triển khai phù hợp nhất (Cập nhật cho Mức 2: CMS Admin Portal)

Với yêu cầu tổ chức lại hệ thống một cách bài bản, dễ dùng, có tính phân quyền cao và giảm thiểu tuyệt đối sai sót trong vận hành, phương án sử dụng Google Sheets có nhiều rủi ro về mặt bảo mật, sai lệch format dữ liệu và hạn chế tính năng upload hình ảnh/file.

Do đó, kiến trúc được đề xuất tiến thẳng lên **Mức 2: Xây dựng Admin Mini Portal (Headless CMS nhẹ)** chuyên dụng cho Tuyển sinh DLA.

Lý do chọn phương án CMS/Admin Portal:
- Chuyên biệt hóa: Có form nhập liệu (UI) thiết kế riêng cho từng loại nội dung (ví dụ: Textbox có định dạng, Upload ảnh bìa mượt mà).
- Kiểm soát & Validate: Bắt buộc điền đúng các trường thông tin (VD: Học phí phải là số), chống sai sót hiển thị frontend.
- Quy trình duyệt (Publish): Có chế độ xem trước (Preview) và chốt duyệt nội dung trước khi xuất bản ra trang web.
- Tự động hóa hoàn toàn: Nhấn "Lưu & Xuất bản" trên CMS sẽ trực tiếp sinh (build) ra file HTML mà IT không cần can thiệp bất cứ thao tác nào.

---

## 5. Kiến trúc V4 đề xuất (Dành cho Mô hình CMS)

Kiến trúc nên gồm 3 lớp chính:

### Lớp 1: Giao diện hiển thị tĩnh (SSG Frontend)
Chịu trách nhiệm hiển thị trang web tốc độ siêu cao:
- Được sinh ra từ Python (`scripts/build.py`).
- Cấu trúc thư mục được bảo toàn (`dai-hoc-chinh-quy/ke-toan`, v.v...).
- Tận dụng hệ thống `_template` và `_shared` layout.

### Lớp 2: Admin Portal / CMS (Lớp quản trị nội dung)
Hệ thống dành riêng cho cán bộ quản lý:
- Một ứng dụng Web nhẹ (sử dụng Node.js/Python Flask phục vụ Admin).
- Chứa các form nhập liệu trực quan (WYSIWYG editor).
- Quản lý trạng thái: Nháp / Đã Duyệt.
- Quản lý Media (Tải ảnh bìa, logo, file PDF đề cương).

### Lớp 3: Trạm Tự động hóa (Automation Bridge)
Khi Admin nhấn "Xuất bản":
- CMS tự động lưu dữ liệu vào các file `page-data.json` của ngành tương ứng.
- CMS chạy lệnh Command line `python scripts/build.py` tự động bằng tiến trình chạy ngầm.
- Web được cập nhật tức thì.

---

## 6. Tổ chức dữ liệu theo hướng non-IT dễ dùng

## 6.1. Không tổ chức theo file kỹ thuật
Non-IT staff không nên thấy các khái niệm như:
- component
- JSON schema
- import path
- build script

Họ chỉ nên thấy các nhóm dữ liệu quen thuộc, ví dụ:

- Danh mục ngành
- Thông tin tuyển sinh
- Điều kiện nhập học
- Học phí
- Thông báo tuyển sinh
- Danh sách trúng tuyển
- FAQ
- Liên hệ tư vấn
- Tài liệu đính kèm

## 6.2. Đề xuất các nhóm dữ liệu chính

### A. Danh mục ngành / chương trình
Mỗi dòng là một ngành hoặc một chương trình.

Các cột nên có:
- mã ngành/chương trình
- tên ngành
- bậc đào tạo
- hình thức đào tạo
- mô tả ngắn
- mô tả chi tiết
- học phần tiêu biểu
- cơ hội việc làm
- học phí
- thời gian đào tạo
- trạng thái hiển thị
- slug URL
- thứ tự hiển thị

### B. Điều kiện nhập học
Quản lý riêng theo từng đợt, từng hệ, từng phương thức.

Các cột nên có:
- mã đợt tuyển sinh
- ngành áp dụng
- phương thức xét tuyển
- điều kiện học lực
- hồ sơ cần nộp
- thời gian nhận hồ sơ
- ghi chú
- trạng thái công bố

### C. Thông báo tuyển sinh
Mỗi thông báo là một bản ghi riêng.

Các cột nên có:
- mã thông báo
- tiêu đề
- loại thông báo
- đợt tuyển sinh
- tóm tắt
- nội dung chi tiết
- file đính kèm
- ngày bắt đầu hiển thị
- ngày kết thúc hiển thị
- trạng thái

### D. Danh sách trúng tuyển
Đây là nhóm cần quản lý kỹ vì liên quan công bố công khai.

Các cột nên có:
- mã đợt tuyển sinh
- ngành/chương trình
- hình thức tuyển sinh
- tiêu đề công bố
- file danh sách đính kèm
- ngày công bố
- ghi chú
- trạng thái hiển thị

Lưu ý:
- nếu công bố danh sách có dữ liệu nhạy cảm thì cần quy định rõ chỉ công bố các trường thông tin được phép công khai
- nên ưu tiên mã hồ sơ/số báo danh thay vì đưa quá nhiều dữ liệu cá nhân

### E. FAQ tuyển sinh
Các cột:
- nhóm câu hỏi
- câu hỏi
- câu trả lời
- áp dụng chung hay theo ngành
- thứ tự hiển thị
- trạng thái

### F. Liên hệ và CTA
Các cột:
- tên CTA
- nội dung CTA
- nút bấm
- hotline
- email
- form áp dụng
- nơi hiển thị
- trạng thái

---

## 7. Mô hình vận hành đề xuất

## 7.1. Quy trình chuẩn
Quy trình cập nhật nên đi theo luồng:

**Nhập nội dung → Kiểm tra → Duyệt → Công bố**

### Bước 1: Nhập nội dung
Người phụ trách nghiệp vụ đăng nhập vào CMS Admin Portal để tạo bản nháp.

### Bước 2: Kiểm tra
Người đầu mối kiểm tra:
- đúng mẫu
- đúng ngành
- đúng đợt
- không thiếu trường bắt buộc
- không sai chính tả lớn
- không sai ngày tháng

### Bước 3: Duyệt
Lãnh đạo hoặc người có quyền duyệt đổi trạng thái từ:
- nháp
- chờ duyệt
- đã duyệt

### Bước 4: Công bố
Chỉ những bản ghi ở trạng thái “đã duyệt” mới được website lấy lên hiển thị.

## 7.2. Lợi ích của mô hình này
- non-IT staff vẫn cập nhật được
- nội dung không lên website ngay khi vừa nhập
- có chốt kiểm soát
- giảm sai sót
- dễ truy trách nhiệm khi có lỗi

---

## 8. Phân quyền đề xuất

| Vai trò | Quyền chính |
|---|---|
| Cán bộ nhập liệu | tạo mới, chỉnh sửa bản nháp |
| Đầu mối đơn vị | rà soát, kiểm tra nội dung |
| Người duyệt | duyệt công bố |
| Admin nội dung | quản trị danh mục, khóa/mở hiển thị |
| Dev/IT | quản lý hệ thống, template, sync, fix lỗi kỹ thuật |

## 8.1. Nguyên tắc phân quyền
- Không để toàn bộ staff cùng sửa mọi thứ
- Không để ai ngoài IT can thiệp template hoặc code
- Nội dung công bố chính thức phải có bước duyệt

---

## 9. Cấu trúc kỹ thuật đề xuất trong codebase (Dựa trên kiến trúc hiện tại)

Để đảm bảo việc chuyển đổi sang V4 giữ được tính nhất quán với cấu trúc SSG hiện có, cấu trúc thư mục sẽ được bổ sung thêm lớp Sync (đồng bộ) giữ nguyên cấu trúc hiển thị:

```bash
landing-pages/               # LỚP HIỂN THỊ (Frontend & Shared UI)
  _shared/
    css/
    img/
    sections/
  _template/
    index.html               # Master template chứa các placeholder

  dai-hoc-chinh-quy/         # Cấu trúc hệ đào tạo
    ke-toan/                 # Cấu trúc ngành
      page-data.json         # (Data sinh tự động từ Sync layer)
      index.html             # (HTML sinh tự động từ build.py)
    du-lich/
      ...

  dao-tao-tu-xa/
    ...

scripts/                     # CÔNG CỤ BUILD (Tạo HTML từ JSON)
  build.py                   # Đọc page-data.json -> Lấp vào _template/index.html

# --- PHẦN BỔ SUNG CHO V4 ---

content-sync/                # LỚP ĐỒNG BỘ DỮ LIỆU (Sync Layer)
  sync_from_sheets.py        # Script gọi Google Sheets API để tải dữ liệu mới nhất
  mappers/
    map_programs.py          # Script map các cột Spreadsheets vào định dạng page-data.json
  validators/
    validate_data.py         # Script kiểm tra rà soát dữ liệu (thiếu field, sai kiểu)

content-source/              # LỚP QUẢN TRỊ NỘI DUNG
  google_sheets_mapping.md   # Hướng dẫn chi tiết cấu trúc cột trên Google Sheets
```

---

## 10. Giai đoạn phát triển mở rộng (Roadmap khắc phục hạn chế Kiến trúc V4)

Dù mô hình V4 (CMS Frontend Static SSG) giải quyết triệt để tốc độ tải trang và tính bảo mật, nhưng về lâu dài khi dự án mở rộng với hàng nghìn bài viết và 50+ ngành học, chúng ta cần tính đến 4 bước nâng cấp tiếp theo:

### 10.1. Tích hợp Cơ sở dữ liệu tập trung (Centralized Database)
Dữ liệu sẽ không còn lưu vào 50 file `page-data.json` riêng lẻ. CMS sẽ lưu toàn bộ thông tin về PostgreSQL/MongoDB. Tại đây, ta có thể đánh Index và Query trực tiếp. Việc này khắc phục triệt để tình trạng một "Thông báo chung" bị lặp lại ở 50 file JSON khác nhau.

### 10.2. Nâng cấp Build System gộp (Incremental Build)
Thay vì khi CMS ấn "Publish" thì script `build.py` phải quét lại toàn bộ Landing Pages (rất tốn thời gian khi project lớn), ta sẽ code thêm Logic dò tìm sự thay đổi (Diff watcher). Chỉ những Page nào thực sự có JSON thay đổi mới được Build lại HTML, giúp tốc độ Publish bài viết xuống dưới `< 50ms`.

### 10.3. Xây dựng Kho Media Độc lập (Cloud Storage)
Gỡ bỏ hoàn toàn việc upload hình ảnh/PDF trực tiếp vào Folder CMS. Thay vào đó, tích hợp API upload thẳng lên các kho lưu trữ đám mây tốc độ cao (Cloudinary, AWS S3, BunnyCDN, Google Drive API). Website chỉ gọi links tĩnh (`https://cdn...`) giúp tiết kiệm dung lượng Server vô hạn.

### 10.4. Module API Realtime (Tính năng Động)
Với các cụm chức năng nặng tính tra cứu như "Tra cứu điểm chuẩn", "Tra cứu danh sách trúng tuyển theo mã hồ sơ", hay "Thanh tìm kiếm Full-text bằng AI", SSG thuần HTML sẽ không xử lý nổi. Phải xây dựng một Micro-API (Node.js/Flask backend), sau đó dùng Javascript (Fetch) gọi API này từ phía Client-side sau khi trang HTML tĩnh đã bốc tải xong (Hydration). 

*(Giai đoạn mở rộng này được lên lịch khi V4 bắt đầu đi vào vận hành và tải hệ thống tăng mạnh trong các dịp Tuyển Sinh).*
