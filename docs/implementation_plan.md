# KẾ HOẠCH TRIỂN KHAI LANDING PAGE DLA 2026
## Phân theo 4 Nhóm Hệ Đào Tạo

> **Nguồn kế thừa:** Toàn bộ kế hoạch này dựa trên phân tích tại:
> `g:\My Drive\Antigravity\cai thien website truong\docs\phan tich thong tin nganh.md`
> **Phiên bản:** 2.0 — Cập nhật 22/04/2026

---

## TÓM TẮT DỰ ÁN

| Hạng mục | Chi tiết |
|---------|---------|
| **Mục tiêu** | Xây dựng hệ thống landing page theo 4 nhóm hệ đào tạo, tối ưu cho từng đối tượng tuyển sinh |
| **Số trang** | 4 trang tổng quan hệ × 9 ngành × biến thể = 36+ trang con |
| **Kiến trúc** | Mỗi ngành có 4 trang con theo hệ đào tạo, chia sẻ chung nội dung ngành |
| **Thời gian** | 14 tuần (3.5 tháng) |
| **P0 ngay** | Sửa 4 lỗi nghiêm trọng trên website hiện tại trước khi build |
| **KPI mục tiêu** | 80+ leads/tháng tổng 4 nhóm, bounce < 50%, thời gian trên trang 3+ phút |

---

## PHẦN 0: KIẾN TRÚC 4 NHÓM HỆ ĐÀO TẠO

### Ma Trận Trang — Tổng quan

```
landing-pages/
├── dai-hoc-chinh-quy/          ← Nhóm 1: Học sinh THPT 17-18 tuổi
│   ├── index.html              ← Tổng quan hệ chính quy (hub page)
│   ├── ke-toan/
│   ├── luat-kinh-te/
│   ├── quan-tri-kinh-doanh/
│   ├── cong-nghe-thong-tin/
│   ├── tai-chinh-ngan-hang/
│   ├── kinh-doanh-quoc-te/
│   ├── ngon-ngu-anh/
│   ├── du-lich/
│   └── kien-truc/
├── sau-dai-hoc/                ← Nhóm 2: Người đi làm có bằng ĐH
│   ├── index.html              ← Tổng quan hệ sau đại học
│   ├── quan-tri-kinh-doanh/    (MBA)
│   ├── ke-toan/                (ThS Kế toán)
│   └── luat-kinh-te/           (ThS Luật KT)
├── dao-tao-thuong-xuyen/       ← Nhóm 3: Người đi làm, liên thông, VB2
│   ├── index.html              ← Tổng quan hệ thường xuyên
│   ├── vlvh/                   ← Vừa làm vừa học
│   ├── lien-thong/             ← Liên thông
│   └── van-bang-2/             ← Văn bằng 2
└── dao-tao-tu-xa/              ← Nhóm 4: Người học từ xa, tỉnh lẻ
    ├── index.html              ← Tổng quan đào tạo từ xa
    ├── ke-toan/
    ├── quan-tri-kinh-doanh/
    └── [ngành áp dụng]
```

### Kiến Trúc URL Chuẩn

```
/[he-dao-tao]/[ten-nganh]/
Ví dụ:
  /dai-hoc-chinh-quy/luat-kinh-te/
  /sau-dai-hoc/quan-tri-kinh-doanh/
  /dao-tao-thuong-xuyen/lien-thong/ke-toan/
  /dao-tao-tu-xa/ke-toan/
```

---

## PHẦN 1: PHÂN TÍCH 4 NHÓM ĐỐI TƯỢNG TUYỂN SINH

### NHÓM 1: ĐẠI HỌC CHÍNH QUY

#### Đối Tượng Mục Tiêu
- **Chân dung chính:** Học sinh THPT lớp 12, 17-18 tuổi
- **Người ảnh hưởng:** Phụ huynh (đặc biệt quan trọng), thầy cô hướng nghiệp
- **Nỗi lo chính của học sinh:** "Ngành này có việc làm không?", "Học ở đâu thì tốt?"
- **Nỗi lo chính của phụ huynh:** "Học phí có đắt không?", "Trường có uy tín không?", "Con tôi ra trường có việc không?"
- **Kênh tìm kiếm:** Google "xét tuyển ĐH 2026", Zalo nhóm, Facebook

#### Tone of Voice
- **Học sinh:** Năng động, truyền cảm hứng, tập trung vào tương lai nghề nghiệp
- **Phụ huynh:** Đáng tin cậy, minh bạch về học phí, nhấn mạnh uy tín + kiểm định chất lượng
- Ngôn ngữ: Gần gũi, tránh thuật ngữ phức tạp

#### Hero Message Template
```
[Học sinh] Khởi đầu hành trình – Vững bước tương lai với ngành [X] tại DLA
[Phụ huynh section] An tâm đầu tư – Minh bạch học phí – Đảm bảo việc làm
```

#### Sections ĐẶC THÙ (Khác biệt so với các nhóm khác)

| Section | Nội dung | Lý do |
|---------|---------|-------|
| S1 Hero | Ảnh học sinh trẻ trung, năng động | Đồng cảm với độ tuổi |
| S2 Tại sao | Xu hướng thị trường, cơ hội việc làm HOT | Giải quyết lo lắng về nghề nghiệp |
| S5 Xét tuyển | Điểm chuẩn, tổ hợp, học bạ THPT | Thông tin cấp thiết nhất với nhóm này |
| S6 Học phí | Học phí/tín chỉ + so sánh học bổng tiết kiệm bao nhiêu | Giải quyết lo lắng phụ huynh |
| S7 Dành cho Phụ huynh | Box riêng: Kiểm định, pháp lý, cam kết | Dành riêng cho người ảnh hưởng |
| S10 Testimonial | Cựu SV trẻ đang làm tốt + SV đang học chia sẻ | Social proof phù hợp độ tuổi |
| S14 Form | Dropdown "Bạn là: Học sinh / Phụ huynh" | Phân loại leads |

#### CTA Chính
- **Học sinh:** "Đăng Ký Xét Tuyển Ngay 2026"
- **Phụ huynh:** "Nhận Tư Vấn Học Phí & Học Bổng"

---

### NHÓM 2: SAU ĐẠI HỌC (THẠC SĨ)

#### Đối Tượng Mục Tiêu
- **Chân dung:** Người đi làm 25-40 tuổi, đã có bằng đại học
- **Mục tiêu:** Thăng tiến lên quản lý, tăng lương, chuyển ngành chiến lược
- **Nỗi lo chính:** "Học khi đang đi làm có được không?", "Lịch học có linh hoạt không?", "Bằng ThS của DLA có được công nhận rộng rãi không?"
- **Nguồn tài chính:** Tự chi trả hoặc công ty hỗ trợ, sẵn sàng chi nhiều hơn nếu thấy giá trị
- **Kênh tìm kiếm:** Google "học thạc sĩ tại chức long an", LinkedIn, Facebook nhóm nghề nghiệp

#### Tone of Voice
- Chuyên nghiệp, peer-to-peer (nói chuyện người lớn với người lớn)
- Nhấn mạnh ROI (Return on Investment): đầu tư vào bản thân = thăng tiến
- Tránh tông giảng dạy từ trên xuống

#### Hero Message Template
```
Nâng Tầm Sự Nghiệp với Thạc Sĩ [Ngành] tại DLA
Học cuối tuần – Không gián đoạn công việc – Bằng được công nhận toàn quốc
```

#### Sections ĐẶC THÙ

| Section | Nội dung | Lý do |
|---------|---------|-------|
| S1 Hero | Ảnh chuyên gia trung niên trong môi trường công sở/giảng đường | Đồng cảm với độ tuổi |
| S2 Tại sao ThS | "ROI của tấm bằng ThS": mức lương tăng bao nhiêu%, vị trí thăng tiến | Người trưởng thành cần ROI cụ thể |
| S3 Chương trình | Lịch học cuối tuần, online/offline, thời gian 2 năm | Ưu tiên số 1: có học được không |
| S5 Điều kiện | Bằng ĐH + kinh nghiệm làm việc (nếu có), không cần thi đầu vào khó | Reduce barrier to entry |
| S6 Học phí | Học phí/tổng khóa + phân kỳ thanh toán + công ty có thể hỗ trợ? | Tổng chi phí rõ ràng |
| S7 Giảng viên | Nhấn mạnh: GV có kinh nghiệm thực tiễn doanh nghiệp, không chỉ giảng thuần lý thuyết | Người đi làm cần nội dung thực chiến |
| S9 Alumni network | Cựu học viên ThS đang ở vị trí nào, công ty nào | Proof of outcome |
| S10 Testimonial | Học viên ThS, trích dẫn kết quả sau tốt nghiệp (thăng chức, tăng lương) | Mạnh nhất với nhóm này |
| S14 Form | Thêm field "Vị trí công việc hiện tại", "Công ty hỗ trợ học phí?" | Phân loại và qualify leads |

#### CTA Chính
- "Xem Lịch Học Cuối Tuần 2026"
- "Đăng Ký Tư Vấn Chương Trình Thạc Sĩ"

#### Ngành Áp Dụng (có ThS)
- Thạc sĩ Quản trị Kinh doanh (MBA) — URL: `tuyensinh.daihoclongan.edu.vn/nganh-dao-tao/154-cao-hoc-quan-tri-kinh-doanh.html`
- Thạc sĩ các ngành khác (cần xác nhận với Phòng Sau Đại học)

---

### NHÓM 3: ĐÀO TẠO THƯỜNG XUYÊN (VLVH, LIÊN THÔNG, VĂN BẰNG 2)

#### Đối Tượng Mục Tiêu (3 phân nhóm)

**3A — Vừa làm vừa học (VLVH):**
- Người đi làm 22-35 tuổi, chưa có bằng ĐH hoặc muốn có thêm bằng
- Không thể học ban ngày do công việc
- Lịch học tối/cuối tuần là ưu tiên BẮT BUỘC

**3B — Liên thông:**
- Đã tốt nghiệp Cao đẳng/Trung cấp, muốn nâng lên ĐH
- Có thể được miễn một số môn học, học thời gian ngắn hơn
- Quan tâm: học thêm mấy năm nữa? Môn nào miễn?

**3C — Văn bằng 2:**
- Đã có bằng ĐH một ngành, muốn có thêm bằng ĐH ngành khác
- Thường là nhu cầu mở rộng nghề nghiệp hoặc chuyển hướng
- Quan tâm: học thêm bao lâu? Môn nào miễn?

#### Tone of Voice
- Thực tế, trực tiếp: "Học được ngay, không cần bỏ việc"
- Nhấn mạnh tính linh hoạt và tiết kiệm thời gian
- Giải quyết rào cản TRƯỚC KHI người dùng hỏi

#### Hero Message Template
```
[VLVH]      Vừa Đi Làm – Vừa Lấy Bằng Đại Học | Lịch Tối & Cuối Tuần
[Liên thông] Đã Có Bằng CĐ/TC? Lên Thẳng Đại Học – Học Thêm Chỉ 1.5-3 Năm
[VB2]        Muốn Có Thêm Bằng Đại Học? Học Song Song – Được Miễn Nhiều Môn
```

#### Sections ĐẶC THÙ

| Section | Nội dung | Lý do |
|---------|---------|-------|
| S1 Hero | 3 tab lựa chọn: VLVH / Liên thông / VB2 | Người dùng tự chọn con đường phù hợp |
| S2 Tại sao | Flexibility + Speed + Affordability | 3 giá trị cốt lõi của nhóm này |
| S3 Lộ trình | Bảng so sánh 3 hình thức: thời gian – điều kiện – môn miễn | Nhóm này cần so sánh rõ ràng |
| S4 Miễn giảm | "Bạn được miễn những môn nào?" – tư vấn xét miễn trừ | Unique selling point mạnh nhất |
| S5 Điều kiện | Điều kiện từng hình thức (VLVH/LT/VB2) rõ ràng | Tránh leads không đủ điều kiện |
| S6 Học phí | Học phí theo tín chỉ (rẻ hơn CQ vì học linh hoạt) + so sánh với học chính quy | Cost-conscious audience |
| S8 Lịch học | Hiển thị mẫu lịch học cụ thể một tuần | Giải quyết lo lắng số 1 |
| S10 Testimonial | Người đi làm đã tốt nghiệp, chia sẻ cân bằng học-làm | Relatable |
| S14 Form | Dropdown: Hình thức quan tâm (VLVH/LT/VB2) + Trình độ hiện tại | Phân loại để tư vấn đúng |

#### CTA Chính
- "Kiểm Tra Điều Kiện Nhập Học"
- "Xem Lịch Học Tối & Cuối Tuần"
- "Được Miễn Môn Gì? Hỏi Ngay"

#### Ngành Áp Dụng
Tất cả 9 ngành, phụ thuộc vào quyết định mở ngành VLVH của DLA
- URL hiện tại: `tuyensinh.daihoclongan.edu.vn/ttdttx/`

---

### NHÓM 4: ĐÀO TẠO TỪ XA (E-LEARNING)

#### Đối Tượng Mục Tiêu
- **Chân dung:** Người học ở tỉnh lẻ, vùng sâu, hoặc bận rộn không thể đến trường
- **Độ tuổi:** 22-45 tuổi, đa dạng
- **Nỗi lo chính:** "Học online có được công nhận bằng không?", "Chất lượng học online thế nào?", "Không đến trường thì thi cử ra sao?"
- **Lợi thế của DLA:** Có hệ E-Learning riêng (`elearning.dla.edu.vn`)

#### Tone of Voice
- Minh bạch và trấn an về tính pháp lý của bằng
- Nhấn mạnh công nghệ và sự linh hoạt tuyệt đối
- "Học mọi lúc, mọi nơi – Bằng thật, chất lượng thật"

#### Hero Message Template
```
Đại Học DLA Ngay Tại Nhà Bạn
Học online – Lịch linh hoạt 24/7 – Bằng chính quy được Bộ GD&ĐT công nhận
```

#### Sections ĐẶC THÙ

| Section | Nội dung | Lý do |
|---------|---------|-------|
| S1 Hero | Ảnh người học trên laptop/máy tính bảng tại nhà | Minh họa đúng trải nghiệm |
| S2 Thắc mắc thường gặp về học online | "Bằng có giá trị không?" – Trả lời NGAY trong S2 | Đây là rào cản lớn nhất cần xử lý sớm |
| S3 Nền tảng E-learning | Demo platform: elearning.dla.edu.vn | Show, don't tell |
| S4 Quy trình học | Timeline: Đăng ký → Nhận tài khoản → Học → Thi online/Tại trường → Nhận bằng | Xóa bỏ sự mơ hồ |
| S5 Thi cử | Thi thế nào? Có phải lên trường không? Bao nhiêu lần/năm? | Lo lắng lớn #2 |
| S6 Học phí | So sánh học phí từ xa vs học trực tiếp | Phải rẻ hơn hoặc ngang, justify |
| S8 Hỗ trợ kỹ thuật | Có hỗ trợ 24/7? Chat? Email? Hotline? | Người học online cần support tốt |
| S9 Điều kiện internet | Yêu cầu kết nối tối thiểu, thiết bị cần thiết | Practical info |
| S10 Testimonial | Người đã học từ xa ở tỉnh khác, học xong nhận bằng thật | Proof mạnh nhất |
| S14 Form | Thêm field "Tỉnh/TP sinh sống", "Thiết bị học: laptop/điện thoại" | Phân loại hỗ trợ kỹ thuật |

#### CTA Chính
- "Học Thử Miễn Phí 7 Ngày"
- "Xem Demo Nền Tảng E-Learning"
- "Đăng Ký Học Từ Xa Ngay"

---

## PHẦN 2: ĐIỀU CHỈNH BỘ KHUNG 15 SECTIONS THEO NHÓM

### Ma Trận Sections — Dùng / Điều Chỉnh / Bỏ

| Section | ĐH Chính Quy | Sau ĐH | Thường Xuyên | Từ Xa |
|---------|------------|--------|-------------|-------|
| S1 Hero Banner | ✅ Học sinh trẻ | ✅ Chuyên gia | ✅ 3-tab VLVH/LT/VB2 | ✅ Học tại nhà |
| S2 Tại sao chọn | ✅ Xu hướng nghề | ✅ ROI/Thăng tiến | ✅ Linh hoạt+Tốc độ | ✅ FAQ pháp lý ngay |
| S3 Chương trình ĐT | ✅ Timeline 3.5 năm | ✅ Lịch CuốiTuần/2năm | ✅ Bảng so sánh 3 hình thức | ✅ Quy trình học online |
| S4 Cơ hội nghề nghiệp | ✅ Đầy đủ | ✅ Nhấn vào thăng tiến | ✅ Nâng cấp vị trí hiện tại | ✅ Không thay đổi nghề vẫn học |
| S5 Xét tuyển/ĐK | ✅ Tổ hợp, điểm chuẩn | ✅ Điều kiện dự tuyển ThS | ✅ ĐK từng hình thức + Môn miễn | ✅ ĐK trực tuyến, không cần nộp hồ sơ tại trường |
| S6 Học phí & HB | ✅ HB tân SV nhiều | ✅ HB người đi làm | ✅ HB liên thông ưu đãi | ✅ Học phí từ xa ưu đãi |
| S7 Giảng viên | ✅ Học hàm, học vị | ✅ Kinh nghiệm thực tiễn | ✅ Giữ nguyên | ✅ Có hỗ trợ online |
| S8 Campus/Học tập | ✅ Campus ảnh | ✅ Phòng học CuốiTuần | ✅ Lịch học mẫu | 🔄 → Platform demo |
| S9 Thống kê | ✅ SV hiện tại, cựu SV | ✅ Alumni ThS thành công | ✅ Số lượng VLVH/LT/VB2 | ✅ Số học viên từ xa |
| S10 Testimonial | ✅ Học sinh + Phụ huynh | ✅ Học viên ThS | ✅ Người vừa làm vừa học | ✅ Người học ở tỉnh xa |
| S11 Đối tác DN | ✅ Tuyển dụng | ✅ Đối tác hỗ trợ thăng tiến | ✅ Giữ | ❌ Bỏ (ít liên quan) |
| S12 Ngành liên quan | ✅ | ✅ | ✅ | ✅ |
| S13 FAQ | ✅ 8 câu SV+PH | ✅ 8 câu ThS | ✅ 8 câu VLVH/LT/VB2 | ✅ 8 câu học online |
| S14 Form tư vấn | ✅ SV/Phụ huynh | ✅ Vị trí, công ty | ✅ Hình thức + Trình độ | ✅ Tỉnh + Thiết bị |
| S15 Sticky CTA | ✅ "Đăng ký XTN" | ✅ "Xem lịch học ThS" | ✅ "Kiểm tra ĐK" | ✅ "Học thử miễn phí" |

**Ghi chú:** ✅ = Dùng | 🔄 = Điều chỉnh nội dung | ❌ = Bỏ

---

## PHẦN 3: CONTENT STRATEGY THEO NHÓM

### 3.1 FAQ Riêng Cho Từng Nhóm

#### FAQ Nhóm 1 — ĐH Chính Quy (8 câu bắt buộc)
1. Ngành [X] học những gì trong 3.5 năm?
2. Tốt nghiệp làm nghề gì? Mức lương trung bình?
3. Học phí bao nhiêu? Có học bổng không?
4. Điểm chuẩn và tổ hợp xét tuyển là gì?
5. Có xét học bạ THPT không?
6. Trường có ký túc xá không?
7. Sau tốt nghiệp có thể học tiếp Thạc sĩ không?
8. DLA có được kiểm định chất lượng không?

#### FAQ Nhóm 2 — Sau Đại Học (8 câu bắt buộc)
1. Điều kiện dự tuyển Thạc sĩ là gì?
2. Lịch học như thế nào? Có phải nghỉ làm không?
3. Học bao lâu thì tốt nghiệp?
4. Học phí toàn khóa là bao nhiêu? Có phân kỳ không?
5. Bằng Thạc sĩ DLA có được nhà nước công nhận không?
6. Luận văn thạc sĩ bảo vệ như thế nào?
7. Có thể học song song với chương trình khác không?
8. Công ty có thể hỗ trợ học phí cho nhân viên không?

#### FAQ Nhóm 3 — Đào Tạo Thường Xuyên (8 câu bắt buộc)
1. Điều kiện liên thông / vào VLVH / Văn bằng 2 là gì?
2. Tôi được miễn những môn nào?
3. Học thêm bao nhiêu năm nữa thì có bằng ĐH?
4. Lịch học có buổi tối và cuối tuần không?
5. Học phí VLVH/Liên thông có rẻ hơn chính quy không?
6. Bằng Liên thông / Vừa làm vừa học có giá trị như chính quy không?
7. Hồ sơ nhập học cần những gì?
8. Có thể vừa học VLVH vừa học online không?

#### FAQ Nhóm 4 — Đào Tạo Từ Xa (8 câu bắt buộc)
1. Học online tại DLA có được cấp bằng thật không?
2. Tôi cần thiết bị gì để học online?
3. Thi cử được thực hiện như thế nào?
4. Có cần lên trường lần nào không?
5. Học phí từ xa có rẻ hơn học trực tiếp không?
6. Nếu tôi bận, có xem lại bài giảng sau được không?
7. Có hỗ trợ kỹ thuật khi gặp lỗi trong quá trình học không?
8. Thời gian học tối thiểu mỗi tuần là bao nhiêu giờ?

### 3.2 Tone & Copywriting Guidelines

| Nhóm | Từ khóa nên dùng | Từ khóa tránh |
|------|----------------|--------------|
| ĐH CQ | "Khởi đầu tương lai", "Cơ hội việc làm", "Học bổng", "Bước vào đời" | "Học phí cao", "Khó thi vào" |
| Sau ĐH | "Thăng tiến", "ROI", "Mạng lưới chuyên nghiệp", "Nâng tầm" | "Học lại từ đầu", "Khó" |
| Thường Xuyên | "Linh hoạt", "Không bỏ việc", "Được miễn môn", "Nhanh hơn" | "Bằng thấp hơn", "Hạn chế" |
| Từ Xa | "Học mọi nơi", "Bằng thật", "24/7", "Không cần đến trường" | "Học online chất lượng thấp" |

---

## PHẦN 4: TECH STACK & CẤU TRÚC CODE

### 4.1 Tech Stack (Giữ nguyên từ v1.0)

```
Frontend:  HTML5 + Vanilla CSS + JavaScript (ES6+)
Icons:     Font Awesome 6
Fonts:     Google Fonts (Inter + Be Vietnam Pro)
Animation: CSS Animation + Intersection Observer API
Form:      Formspree / Google Forms → Phase 1; CRM → Phase 3
Hosting:   GitHub Pages (dev) → Server DLA (production)
Analytics: Google Analytics 4 + Google Tag Manager
```

### 4.2 Cấu Trúc Thư Mục Cập Nhật

```
cai thien website truong/
├── docs/
│   ├── phan tich thong tin nganh.md  ← Phân tích nguồn
│   └── implementation_plan.md        ← File này
├── landing-pages/
│   ├── _shared/                      ← Dùng chung
│   │   ├── css/
│   │   │   ├── design-system.css     ← Màu, font, spacing
│   │   │   └── components.css        ← Hero, cards, forms...
│   │   ├── js/
│   │   │   ├── main.js               ← Interactions chung
│   │   │   ├── form.js               ← Form handling
│   │   │   └── tracking.js           ← GA4 events
│   │   ├── header.html               ← Header navigation
│   │   └── footer.html
│   ├── _templates/
│   │   ├── chinh-quy-template.html   ← Template Nhóm 1
│   │   ├── sau-dh-template.html      ← Template Nhóm 2
│   │   ├── thuong-xuyen-template.html← Template Nhóm 3
│   │   └── tu-xa-template.html       ← Template Nhóm 4
│   ├── dai-hoc-chinh-quy/            ← NHÓM 1
│   │   ├── index.html                ← Hub page nhóm 1
│   │   ├── ke-toan/index.html
│   │   ├── luat-kinh-te/index.html   ← Build đầu tiên (mẫu)
│   │   ├── quan-tri-kinh-doanh/
│   │   ├── cong-nghe-thong-tin/
│   │   ├── tai-chinh-ngan-hang/
│   │   ├── kinh-doanh-quoc-te/
│   │   ├── ngon-ngu-anh/
│   │   ├── du-lich/
│   │   └── kien-truc/
│   ├── sau-dai-hoc/                  ← NHÓM 2
│   │   ├── index.html
│   │   └── quan-tri-kinh-doanh/      ← MBA (đầu tiên)
│   ├── dao-tao-thuong-xuyen/         ← NHÓM 3
│   │   ├── index.html                ← Hub 3 hình thức
│   │   ├── vlvh/
│   │   ├── lien-thong/
│   │   └── van-bang-2/
│   └── dao-tao-tu-xa/                ← NHÓM 4
│       ├── index.html
│       ├── ke-toan/
│       └── quan-tri-kinh-doanh/
├── shared-data/
│   ├── nganh.json                    ← Data ngành (dùng chung 4 nhóm)
│   ├── hoc-bong.json
│   └── hoc-phi.json
└── tests/
    ├── tc-chung.md                   ← Test case áp dụng tất cả nhóm
    ├── tc-chinh-quy.md               ← Test case riêng Nhóm 1
    ├── tc-sau-dh.md                  ← Test case riêng Nhóm 2
    ├── tc-thuong-xuyen.md            ← Test case riêng Nhóm 3
    └── tc-tu-xa.md                   ← Test case riêng Nhóm 4
```

### 4.3 Data Schema JSON Mở Rộng (4 nhóm)

```json
{
  "nganh": {
    "ten": "Luật Kinh tế",
    "ma_nganh": "7380107",
    "slug": "luat-kinh-te",
    "bang_co_ban": "Cử nhân Luật",
    "thoi_gian_chinh_quy": "3.5 năm",
    "nghe_nghiep": ["Tư vấn pháp lý", "Luật sư", "Pháp chế"],
    "to_hop_xet_tuyen": ["C00", "C03", "D01"],
    "he": {
      "chinh_quy": {
        "hero_headline": "Luật Kinh tế – Nền Tảng Pháp Lý Vững Chắc",
        "hoc_phi_tin_chi": 450000,
        "hoc_bong_ap_dung": ["tan_sv", "hoc_sinh_gioi", "chinh_sach"],
        "url_xet_tuyen": "http://tuyensinh.daihoclongan.edu.vn/xettuyen/",
        "primary_cta": "Đăng Ký Xét Tuyển Ngay 2026"
      },
      "sau_dh": {
        "hero_headline": "Thạc Sĩ Luật – Nâng Tầm Sự Nghiệp Pháp Lý",
        "dieu_kien": "Bằng ĐH chuyên ngành liên quan",
        "lich_hoc": "Tối thứ 2,4,6 + Thứ 7 sáng",
        "thoi_gian": "2 năm",
        "hoc_phi_tong": 45000000,
        "primary_cta": "Xem Lịch Học & Đăng Ký"
      },
      "thuong_xuyen": {
        "hero_headline": "Bằng Luật Kinh Tế – Học Tối & Cuối Tuần",
        "hinh_thuc": ["vlvh", "lien_thong", "van_bang_2"],
        "thoi_gian_lien_thong": "1.5-3 năm",
        "lich_hoc": "Tối 7-9pm + Thứ 7,CN",
        "primary_cta": "Kiểm Tra Điều Kiện Nhập Học"
      },
      "tu_xa": {
        "hero_headline": "Học Luật từ Nhà – Bằng Chính Quy Được Công Nhận",
        "platform": "elearning.dla.edu.vn",
        "can_len_truong": "Chỉ thi cuối kỳ (1-2 lần/năm)",
        "primary_cta": "Đăng Ký Học Từ Xa"
      }
    }
  }
}
```

---

## PHẦN 5: KẾ HOẠCH TRIỂN KHAI (5 GIAI ĐOẠN)

### GIAI ĐOẠN 0: SỬA LỖI KHẨN CẤP (Tuần 1)

> Phải hoàn thành trước khi tiến hành các giai đoạn tiếp theo.

| Task | Mô tả | Ai làm | Ngày |
|------|-------|--------|------|
| FIX-01 | Sửa nội dung sai trang Kế toán | Webmaster | Ngày 1 |
| FIX-02 | Tạo meta description riêng cho 9 trang ngành hiện tại | Content | Ngày 2-3 |
| FIX-03 | Quyết định & đồng nhất tên ngành CNTT | BGH + Phòng TS | Ngày 1 |
| FIX-04 | Kiểm tra và sửa địa chỉ footer trên toàn site | Webmaster | Ngày 1 |

---

### GIAI ĐOẠN 1: THU THẬP NỘI DUNG (Tuần 1-3)

#### 1A — Nội Dung Dùng Chung (Cho Cả 4 Nhóm)

| Task | Mô tả | Nguồn | Output |
|------|-------|-------|--------|
| C-01 | Viết giới thiệu ngành gốc (dùng cho cả 4 nhóm) | Bộ môn | 9 bản mô tả |
| C-02 | Cơ hội nghề nghiệp + mức lương tham khảo | Bộ môn + QHDN | 9 danh sách 6-8 vị trí |
| C-03 | Học phí tất cả hình thức (CQ, ThS, VLVH, TuXa) | Phòng Kế toán-TC | Bảng 4 cột |
| C-04 | 10 loại học bổng + điều kiện cụ thể + số tiền | Phòng TS | 1 bảng đầy đủ |
| C-05 | Logo + tên doanh nghiệp đối tác | Phòng QHDN | 10+ files |

#### 1B — Nội Dung Riêng Từng Nhóm

| Task | Nội dung | Nhóm | Nguồn |
|------|---------|------|-------|
| C-06 | Điểm chuẩn 2024-2025 + tổ hợp xét tuyển | CQ | Phòng QL ĐT |
| C-07 | Điều kiện dự tuyển ThS + lịch học mẫu 1 tuần | ThS | Phòng SĐH |
| C-08 | Điều kiện VLVH/LT/VB2 + danh sách môn miễn từng ngành | TXuyên | Phòng TTĐTTX |
| C-09 | Thông tin nền tảng e-learning + quy trình thi online | TXa | TT CNTT/E-learning |
| C-10 | Testimonial SV theo từng nhóm (mỗi nhóm 3-5 người) | Tất cả | SV + Cựu SV |

#### 1C — Design Assets

| Task | Mô tả | Số lượng | Spec |
|------|-------|---------|------|
| D-01 | Hero Banner: học sinh THPT | 9 ảnh | 1920×1080px |
| D-02 | Hero Banner: chuyên gia/người đi làm | 3 ảnh | 1920×1080px |
| D-03 | Hero Banner: người học online tại nhà | 1-2 ảnh | 1920×1080px |
| D-04 | Ảnh lớp học, phòng máy, campus | 30+ ảnh | 800×600px |
| D-05 | Ảnh chân dung GV | 3-5/ngành | 400×400px |
| D-06 | Ảnh học viên testimonial | 20+ ảnh | 200×200px |

---

### GIAI ĐOẠN 2: THIẾT KẾ 4 TEMPLATE (Tuần 3-5)

| Sprint | Hành động | Output | Tuần |
|--------|----------|--------|------|
| DS-01 | Design System chung (màu, font, spacing, components) | `design-system.css` | 3 |
| DS-02 | Wireframe Nhóm 1 — ĐH Chính Quy | Mockup CQ | 3 |
| DS-03 | Wireframe Nhóm 2 — Sau ĐH | Mockup SĐH | 4 |
| DS-04 | Wireframe Nhóm 3 — Thường Xuyên (3 tab) | Mockup VHTX | 4 |
| DS-05 | Wireframe Nhóm 4 — Từ Xa | Mockup TXa | 4 |
| DS-06 | Review & phê duyệt tất cả wireframe với BGH/Phòng TS | Sign-off | 5 |

---

### GIAI ĐOẠN 3: BUILD TEMPLATE MẪU (Tuần 5-8)

Mỗi nhóm build 1 trang mẫu đầu tiên, test toàn bộ, sau đó nhân bản.

| Tuần | Trang Build | Ghi chú |
|------|------------|---------|
| 5-6 | CQ: Luật Kinh Tế (nội dung đầy đủ nhất) | Mẫu Nhóm 1 |
| 6 | SĐH: ThS QTKD (có nhiều thông tin nhất) | Mẫu Nhóm 2 |
| 7 | TXuyên: Hub page (3 tab VLVH/LT/VB2) | Mẫu Nhóm 3 |
| 7-8 | TXa: Kế toán (ngành phổ biến nhất từ xa) | Mẫu Nhóm 4 |

**Task List Build (mỗi template):**

| Task | Ưu tiên | Effort |
|------|---------|--------|
| HTML structure + section IDs | P0 | 3h |
| CSS Design System bind | P0 | 2h |
| Hero Banner + CTA button | P0 | 3h |
| Responsive mobile | P0 | 5h |
| Sections content (S2-S13) | P0-P2 | 8h |
| Form + validation JS | P0 | 4h |
| Sticky CTA bar | P0 | 2h |
| SEO meta/OG/Schema | P0 | 2h |
| GA4 tracking events | P1 | 2h |
| Cross-browser test | P0 | 2h |

**Tổng effort mỗi template:** ~33h ≈ 4 ngày × 4 template = ~16 ngày

---

### GIAI ĐOẠN 4: NHÂN BẢN (Tuần 8-12)

#### Thứ Tự Nhân Bản — Nhóm 1 (ĐH Chính Quy)

| Đợt | Ngành | Lý do | Tuần |
|-----|-------|-------|------|
| Đợt 1 | Kế toán, QTKD, CNTT | Flagship + có lỗi cần sửa gấp | 8-9 |
| Đợt 2 | TCNH, Ngôn ngữ Anh | Nhu cầu cao | 9-10 |
| Đợt 3 | Du lịch, KDQT | Đang phát triển | 10-11 |
| Đợt 4 | Kiến trúc | Cần xác nhận liên kết đào tạo | 11-12 |

#### Nhóm 2, 3, 4 — Nhân Bản Song Song

| Nhóm | Trang nhân bản | Tuần |
|------|---------------|------|
| Nhóm 2 (SĐH) | Hub + QTKD ThS + Kế toán ThS | 9-10 |
| Nhóm 3 (TXuyên) | Hub + VLVH tất cả ngành + LT + VB2 | 10-12 |
| Nhóm 4 (Từ Xa) | Hub + Kế toán + QTKD + các ngành áp dụng | 11-12 |

---

### GIAI ĐOẠN 5: LAUNCH & TRACKING (Tuần 12-14)

| Task | Mô tả |
|------|-------|
| L-01 | Setup GA4: custom dimensions "he_dao_tao", "nganh" |
| L-02 | GTM: tags cho CTA clicks, form submits, scroll depth |
| L-03 | Search Console: submit sitemap phân cấp |
| L-04 | Deploy tất cả lên production theo thứ tự: CQ → SĐH → TXuyên → TXa |
| L-05 | 301 Redirects: trang cũ → trang mới tương ứng |
| L-06 | Internal linking: hub pages kết nối các trang ngành |
| L-07 | Announce: Facebook + email + nhóm tuyển sinh |
| L-08 | Week-1 monitoring: 404s, form errors, slow pages |

---

## PHẦN 6: BỘ TEST CASE ĐẦY ĐỦ

### 6.1 TEST CHUNG — Áp Dụng Tất Cả Nhóm

| TC-ID | Test Case | Expected |
|-------|-----------|----------|
| TC-C01 | Tên ngành/hệ nhất quán trong title, H1, breadcrumb | Không mâu thuẫn |
| TC-C02 | Meta description unique mỗi trang (khác nhóm + khác ngành) | Không trùng lặp |
| TC-C03 | Không có placeholder text | Không tìm thấy [X], Lorem ipsum |
| TC-C04 | Tất cả links hoạt động | Không 404, không redirect sai |
| TC-C05 | Hotline 0917 241 544 click-to-call | Quay số được trên mobile |
| TC-C06 | Form submit hoạt động; data nhận được | Nhận đủ fields |
| TC-U01 | CTA hero visible above fold | Không cần scroll |
| TC-U02 | Sticky CTA bar ở đáy mobile | Xuất hiện sau scroll 200px |
| TC-U03 | FAQ accordion mở/đóng | Smooth animation |
| TC-S01 | Title ≤ 60 ký tự, có tên ngành + hệ + năm | Đúng format |
| TC-S02 | H1 duy nhất | Đúng 1 H1/trang |
| TC-P01 | PageSpeed Mobile ≥ 70 | Pass |
| TC-R04 | Mobile 375px không vỡ layout | Pass |
| TC-V01 | GA4 ghi nhận pageview với dimension ngành + hệ | Event đúng |

### 6.2 TEST RIÊNG — NHÓM 1 (ĐH Chính Quy)

| TC-ID | Test Case | Expected |
|-------|-----------|----------|
| TC-CQ01 | Tổ hợp xét tuyển hiển thị đầy đủ | Tối thiểu 3 tổ hợp |
| TC-CQ02 | Section "Dành cho Phụ huynh" tồn tại | Visible trên trang |
| TC-CQ03 | Dropdown form có "Học sinh" và "Phụ huynh" | Cả 2 options |
| TC-CQ04 | Học bổng tân SV được highlight | Visible, có số tiền |
| TC-CQ05 | Hero ảnh phù hợp độ tuổi 17-18 | Không dùng ảnh người lớn |

### 6.3 TEST RIÊNG — NHÓM 2 (Sau Đại Học)

| TC-ID | Test Case | Expected |
|-------|-----------|----------|
| TC-SĐH01 | Lịch học cuối tuần hiển thị rõ | Có ngày, giờ cụ thể |
| TC-SĐH02 | Điều kiện dự tuyển ThS rõ ràng | Bằng ĐH loại gì? Kinh nghiệm? |
| TC-SĐH03 | Tổng học phí toàn khóa hiển thị | Không chỉ "liên hệ" |
| TC-SĐH04 | Form có field "Vị trí công việc" | Visible trong form |
| TC-SĐH05 | CTA nhấn mạnh "không cần nghỉ làm" | Có trong hero hoặc S2 |

### 6.4 TEST RIÊNG — NHÓM 3 (Thường Xuyên)

| TC-ID | Test Case | Expected |
|-------|-----------|----------|
| TC-TX01 | 3 tab VLVH/Liên thông/VB2 hoạt động | Switch content đúng |
| TC-TX02 | Bảng so sánh 3 hình thức đầy đủ | ≥ 4 tiêu chí so sánh |
| TC-TX03 | Thông tin môn miễn được đề cập | "Xét miễn trừ" visible |
| TC-TX04 | Lịch học mẫu (tối/cuối tuần) hiển thị | Có ít nhất 1 lịch mẫu |
| TC-TX05 | Form có dropdown "Hình thức quan tâm" | Đủ 3 options |
| TC-TX06 | CTA "Kiểm tra điều kiện" hoạt động | Link đến form hoặc trang điều kiện |

### 6.5 TEST RIÊNG — NHÓM 4 (Từ Xa)

| TC-ID | Test Case | Expected |
|-------|-----------|----------|
| TC-TXA01 | Câu hỏi "Bằng có giá trị không?" được trả lời ở S2 | Visible trước fold thứ 2 |
| TC-TXA02 | Link demo E-learning hoạt động | elearning.dla.edu.vn mở được |
| TC-TXA03 | Thông tin "Có phải lên trường không?" rõ ràng | Có trả lời cụ thể |
| TC-TXA04 | Form có field "Tỉnh/TP sinh sống" | Visible trong form |
| TC-TXA05 | CTA "Học thử miễn phí" hoặc "Học từ xa" | Khác biệt với nhóm khác |
| TC-TXA06 | Yêu cầu kỹ thuật (máy tính/internet) được đề cập | Có trong S9 hoặc FAQ |

### 6.6 TEST NAVIGATION (Cross-Group)

| TC-ID | Test Case | Expected |
|-------|-----------|----------|
| TC-NAV01 | Menu navigation dẫn đến đúng hub page mỗi nhóm | 4 links hoạt động |
| TC-NAV02 | Từ trang ngành CQ có link đến hệ khác cùng ngành | "Xem thêm: Học ThS / VLVH" |
| TC-NAV03 | Breadcrumb hiển thị đúng: Trang chủ > [Hệ] > [Ngành] | Đủ 3 cấp |
| TC-NAV04 | Hub page của mỗi nhóm link đến tất cả ngành trong nhóm | Không thiếu ngành |

---

## PHẦN 7: QUY TRÌNH KIỂM DUYỆT

### Ma Trận Phê Duyệt

```
Dev viết → Bộ môn review (3 ngày) → Phòng TS review (2 ngày)
                                           ↓
                              BGH phê duyệt (1 ngày) → Deploy staging
                                                          ↓
                                                 Test 2 ngày → Production
```

### Checklist Phê Duyệt Bổ Sung (So Với v1.0)

**Phòng Sau Đại Học (Nhóm 2):**
- [ ] Điều kiện dự tuyển ThS chính xác
- [ ] Lịch học không xung đột với giảng đường
- [ ] Học phí ThS theo thông báo mới nhất
- [ ] Chương trình ThS được cơ quan có thẩm quyền phê duyệt

**Trung Tâm ĐT Thường Xuyên (Nhóm 3):**
- [ ] Điều kiện từng hình thức (VLVH/LT/VB2) chính xác
- [ ] Danh sách môn miễn đã được Phòng QL ĐT xác nhận
- [ ] Lịch học tối/cuối tuần theo kế hoạch thực tế

**Trung Tâm E-Learning (Nhóm 4):**
- [ ] Platform elearning.dla.edu.vn hoạt động và SV có thể đăng ký
- [ ] Quy trình thi online/tại trường được xác nhận
- [ ] Bằng cấp đào tạo từ xa hợp lệ về pháp lý

---

## PHẦN 8: LAUNCH CHECKLIST

### Pre-Launch — Mỗi Trang (Áp Dụng Tất Cả Nhóm)

**Content:**
- [ ] Hero message đúng với đối tượng của nhóm
- [ ] Không có placeholder text
- [ ] FAQ đủ 8 câu hỏi đặc thù của nhóm
- [ ] Testimonial phù hợp đối tượng nhóm
- [ ] CTA text phù hợp với intent của nhóm

**Technical:**
- [ ] TC-C01 đến TC-C06: PASS
- [ ] TC-U01 đến TC-U03: PASS
- [ ] TC-S01, TC-S02: PASS
- [ ] TC-P01 Mobile ≥ 70: PASS
- [ ] TC-R04 Mobile 375px: PASS
- [ ] TC-V01 GA4 tracking: PASS
- [ ] Test riêng của nhóm: TẤT CẢ PASS

**Nhóm-specific:**
- [ ] Test riêng nhóm (TC-CQ/TC-SĐH/TC-TX/TC-TXA): PASS
- [ ] TC-NAV01, TC-NAV03: PASS (breadcrumb đúng)

---

## PHẦN 9: KPIS THEO NHÓM

| KPI | CQ | Sau ĐH | TXuyên | Từ Xa | Tổng |
|-----|-----|-------|--------|-------|------|
| Leads/tháng (Mục tiêu 3 tháng) | 40 | 15 | 15 | 10 | **80** |
| Bounce rate mục tiêu | < 50% | < 45% | < 50% | < 55% | |
| Thời gian trên trang | 3+ phút | 4+ phút | 3+ phút | 3+ phút | |
| Form submit rate | 5% | 8% | 6% | 5% | |

### Dashboard Theo Dõi Hàng Tuần

Báo cáo ngắn 1 trang bao gồm:
1. Leads từng nhóm + từng ngành (bảng 4×9)
2. Trang nào có CTR cao nhất từ Google Search
3. CTA nào được click nhiều nhất (so sánh 4 nhóm)
4. Tỷ lệ mobile vs desktop từng nhóm
5. Funnel: Pageview → CTA click → Form submit

---

## PHẦN 10: TIMELINE TỔNG THỂ (14 TUẦN)

```
Tuần  1: ████ Fix P0 lỗi website hiện tại
Tuần  2: ████████ Thu thập content + design assets
Tuần  3: ░░░░████████ Thu thập content + Wireframe CQ
Tuần  4: ░░░░░░░░████████ Wireframe SĐH, TXuyên, TXa
Tuần  5: ░░░░░░░░░░░░████ Duyệt wireframe + Build CQ: Luật KT (mẫu)
Tuần  6: ░░░░░░░░░░░░░░░░████ Build SĐH: ThS QTKD (mẫu)
Tuần  7: ░░░░░░░░░░░░░░░░░░░░████ Build TXuyên + TXa (mẫu)
Tuần  8: ░░░░░░░░░░░░░░░░░░░░░░░░████ Test 4 templates → nhân bản CQ Đợt 1
Tuần  9: ░░░░░░░░░░░░░░░░░░░░░░░░░░░░████ Nhân bản CQ Đợt 2 + SĐH
Tuần 10: ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░████ Nhân bản CQ Đợt 3 + TXuyên
Tuần 11: ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░████ Nhân bản CQ Đợt 4 + TXa
Tuần 12: ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░████ QA tổng thể
Tuần 13: ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░████ Deploy production
Tuần 14: ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░████ Monitor + Fix
```

---

## PHẦN 11: RỦI RO & DỰ PHÒNG

| Rủi ro | Nhóm ảnh hưởng | Mức | Biện pháp |
|--------|---------------|-----|----------|
| Phòng SĐH chậm xác nhận điều kiện ThS | Nhóm 2 | Cao | Tạm ghi "Liên hệ Phòng Sau ĐH: ..." |
| TTĐTTX không cung cấp danh sách môn miễn | Nhóm 3 | Cao | Ghi "Được xét miễn theo từng trường hợp – Liên hệ tư vấn" |
| E-learning platform không stablee | Nhóm 4 | Rất cao | Delay deploy Nhóm 4 cho đến khi platform ổn định |
| Không có ảnh phù hợp từng nhóm | Tất cả | Trung bình | Dùng ảnh stock (Unsplash, Pexels) tạm |
| Build 4 templates song song bị delay | Tất cả | Cao | Ưu tiên CQ → SĐH → TXuyên → TXa (có thể cắt TXa ra Phase 2) |
| BGH/Phòng TS review chậm | Tất cả | Cao | Set deadline cứng + escalation nếu quá 5 ngày |

---

*Kế hoạch kế thừa phân tích từ:* `g:\My Drive\Antigravity\cai thien website truong\docs\phan tich thong tin nganh.md`
*Cập nhật: 22/04/2026 | Phiên bản: 2.0*

---

## TÀI LIỆU BỔ SUNG

Các nội dung chuyên sâu được tách thành file riêng để dễ sử dụng độc lập:

| Tài liệu | Đường dẫn | Nội dung |
|---------|----------|---------|
| **Testing Plan** | `docs/testing_plan.md` | 8 phần: Test Strategy, Môi trường, Test Cycles, 80+ Test Cases, 5 User Journeys, Regression Matrix, Bug Tracking, Lịch kiểm thử |
| **SEO & Performance Plan** | `docs/SEO optimisation_plan.md` | 4 phần: Technical SEO (11 mục), Performance Optimization (10 kỹ thuật), Monitoring Tools, Deploy Checklist |
| **Phân tích nguồn** | `docs/phan tich thong tin nganh.md` | Audit website hiện tại + Bộ khung 15-section landing page |

