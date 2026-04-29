# TESTING PLAN — LANDING PAGE DLA 2026

> **Tài liệu liên quan:**
> - Implementation Plan: `g:\My Drive\Antigravity\cai thien website truong\docs\implementation_plan.md`
> - SEO & Performance: `g:\My Drive\Antigravity\cai thien website truong\docs\SEO optimisation_plan.md`
> - Phân tích nguồn: `g:\My Drive\Antigravity\cai thien website truong\docs\phan tich thong tin nganh.md`
# TEST PLAN — LANDING PAGE DLA 2026

> **Phạm vi:** Áp dụng cho toàn bộ 36+ trang landing page thuộc 4 nhóm hệ đào tạo.
> **Phiên bản:** 1.0 | **Cập nhật:** 22/04/2026

---

## TP-PHẦN 1: CHIẾN LƯỢC KIỂM THỬ (TEST STRATEGY)

### 1.1 Mục Tiêu Kiểm Thử

| Mục tiêu | Mô tả | Tiêu chí đạt |
|---------|-------|-------------|
| **Đúng nội dung** | Không lặp lỗi từ audit (sai tên ngành, nội dung nhầm) | 0 lỗi nội dung nghiêm trọng (P0) |
| **Đúng đối tượng** | Mỗi nhóm hệ có tone/CTA/sections phù hợp đúng persona | Reviewer từng phòng xác nhận |
| **Chức năng ổn định** | Form, navigation, tracking hoạt động đúng | 0 lỗi P0, < 3 lỗi P1 |
| **Hiệu năng tốt** | Tải nhanh, mobile-first | PageSpeed Mobile ≥ 70 |
| **SEO chuẩn** | Không bị Google phạt, index đủ | 0 duplicate meta, schema valid |
| **Đo lường được** | GA4 ghi nhận đầy đủ events | 100% conversion events track |

### 1.2 Phân Loại Mức Độ Lỗi

| Mức | Ký hiệu | Định nghĩa | SLA xử lý |
|-----|---------|------------|----------|
| Blocker | 🔴 P0 | Không thể deploy, ảnh hưởng nghiêm trọng | Sửa ngay, trong 4h |
| Critical | 🟠 P1 | Ảnh hưởng lớn đến conversion, UX | Sửa trong 1 ngày |
| Major | 🟡 P2 | Ảnh hưởng một phần, có workaround | Sửa trong 3 ngày |
| Minor | 🟢 P3 | Lỗi nhỏ, không ảnh hưởng chức năng | Sửa trong sprint tiếp |
| Enhancement | ⚪ P4 | Đề xuất cải thiện, không phải lỗi | Backlog |

### 1.3 Phương Pháp Kiểm Thử

```
┌─────────────────────────────────────────────────────┐
│                 TEST APPROACH                       │
│                                                     │
│  Automated (30%)          Manual (70%)              │
│  ─────────────           ─────────────             │
│  • Link checker           • Content accuracy        │
│  • HTML validator         • UX/persona review       │
│  • Lighthouse CI          • Cross-browser visual    │
│  • GA4 event validator    • Form end-to-end         │
│                           • Accessibility walkthrough│
└─────────────────────────────────────────────────────┘
```

### 1.4 Phạm Vi Kiểm Thử

**Trong phạm vi (In-scope):**
- Tất cả 36+ trang landing page (4 nhóm × ngành)
- 4 hub pages (tổng quan mỗi nhóm)
- Form đăng ký tư vấn + tracking
- Navigation, breadcrumb, internal links

**Ngoài phạm vi (Out-of-scope):**
- Website DLA hiện tại (daihoclongan.edu.vn) — chỉ test trang mới
- Hệ thống CMS/backend DLA
- Trang tuyển sinh subdomain (chỉ test links trỏ đến)

---

## TP-PHẦN 2: MÔI TRƯỜNG KIỂM THỬ

### 2.1 Môi Trường & Luồng Deploy

```
DEV (local)  →  STAGING (GitHub Pages)  →  UAT (server DLA test)  →  PRODUCTION
     │                   │                          │
   Dev test          QA test                 Stakeholder + UX test
   (tự review)      (checklist đầy đủ)      (Phòng TS, BGH mock review)
```

### 2.2 Thiết Bị Kiểm Thử Bắt Buộc

| Loại | Thiết bị / Trình duyệt | Viewport | Ưu tiên |
|------|----------------------|---------|---------|
| Desktop | Chrome (latest) | 1440px | P0 |
| Desktop | Firefox (latest) | 1440px | P0 |
| Desktop | Edge (latest) | 1440px | P1 |
| Desktop | Safari macOS | 1440px | P1 |
| Mobile | Chrome Android (Samsung S series) | 360px | P0 |
| Mobile | Safari iOS (iPhone 13/14) | 390px | P0 |
| Mobile | Chrome iOS | 390px | P1 |
| Tablet | iPad Air (Safari) | 820px | P1 |
| Small mobile | Chrome (iPhone SE) | 375px | P0 |
| Large desktop | Chrome | 1920px | P2 |

### 2.3 Tốc Độ Mạng Kiểm Thử

| Scenario | Tool | Kỳ vọng |
|---------|------|---------|
| Fast 4G (20Mbps) | Chrome DevTools Throttle | LCP < 2.5s |
| Slow 3G (1.5Mbps) | Chrome DevTools Throttle | LCP < 5s |
| Offline | Service Worker (nếu có) | Hiện thông báo offline |

---

## TP-PHẦN 3: TEST CYCLES (CHU KỲ KIỂM THỬ)

### Cycle 1 — Dev Review (tự kiểm tra, cuối mỗi ngày build)

**Người thực hiện:** Developer
**Thời gian:** 30 phút/trang

Checklist nhanh:
- [ ] Trang load được, không console errors
- [ ] Mobile 375px không vỡ layout
- [ ] Form submit hoạt động (test với data mẫu)
- [ ] Không có placeholder text
- [ ] Tất cả links click được

---

### Cycle 2 — QA Full Test (sau khi build xong mỗi template)

**Người thực hiện:** QA / Content team
**Thời gian:** 4-6 giờ/trang

Chạy toàn bộ test cases theo nhóm:
- TC-CHUNG (áp dụng tất cả)
- TC-[NHÓM] riêng (CQ / SĐH / TX / TXA)
- TC-NAV (navigation cross-group)

**Output:** Báo cáo lỗi có ảnh chụp màn hình + severity level

---

### Cycle 3 — UAT (User Acceptance Test)

**Người thực hiện:** Phòng Tuyển sinh + đại diện BGH
**Thời gian:** 1-2 ngày/nhóm
**Môi trường:** Staging server, link nội bộ

**Kịch bản UAT theo nhóm (xem TP-Phần 5)**

---

### Cycle 4 — Regression Test (Trước Production Deploy)

**Người thực hiện:** Dev + QA
**Thời gian:** 2 giờ tổng

Chạy lại test cases P0 cho tất cả trang sau khi có bất kỳ thay đổi nào:
- Tất cả TC đánh dấu P0 trong bảng test suite
- Smoke test navigation toàn site
- Form submission end-to-end

---

### Cycle 5 — Post-Launch Monitoring (7 ngày sau production)

**Người thực hiện:** Dev + Content
**Tần suất:** Check hàng ngày trong 7 ngày đầu

- [ ] Google Search Console: 404 errors, crawl errors
- [ ] GA4: Pageviews, form submissions, bounce rate
- [ ] Form data: Nhận leads thực tế, không bị spam
- [ ] PageSpeed: Score không thấp hơn staging
- [ ] Hotline: Có nhận cuộc gọi từ trang không

---

## TP-PHẦN 4: TEST CASES CHI TIẾT (ĐẦY ĐỦ)

### TP-4.1 NHÓM TC-C: CONTENT ACCURACY

> **Áp dụng:** Tất cả 4 nhóm hệ

| TC-ID | Mức | Hành động | Dữ liệu vào | Kết quả mong đợi | Kết quả thực tế | Pass/Fail |
|-------|-----|-----------|------------|-----------------|----------------|----------|
| TC-C01 | 🔴 P0 | Kiểm tra tên ngành nhất quán | Đọc: Page title, H1, breadcrumb, bằng TN | Tất cả giống nhau, không mâu thuẫn | | |
| TC-C02 | 🔴 P0 | Meta description unique | So sánh 36+ trang | Không có 2 trang nào có meta desc giống | | |
| TC-C03 | 🔴 P0 | Mã ngành chính xác | Mã hiển thị trên trang vs danh sách Bộ GD&ĐT | Khớp hoàn toàn | | |
| TC-C04 | 🔴 P0 | Học phí chính xác | Số tiền trên trang vs văn bản thông báo | Khớp, có ghi chú "Học phí có thể thay đổi" | | |
| TC-C05 | 🟠 P1 | Tổ hợp xét tuyển hợp lệ | Tổ hợp hiển thị vs danh sách Bộ GD&ĐT | Nằm trong danh sách được phép | | |
| TC-C06 | 🟠 P1 | Vị trí nghề nghiệp phù hợp ngành | Đọc 6-8 vị trí trong S4 | Không viết vị trí chung cho mọi ngành | | |
| TC-C07 | 🟠 P1 | Thông tin giảng viên cập nhật | Tên, học vị, chức vụ | Khớp danh sách GV hiện tại của Khoa | | |
| TC-C08 | 🔴 P0 | Không có nội dung placeholder | Ctrl+F: "[X]", "[SỐ]", "Lorem", "TBD" | Không tìm thấy | | |
| TC-C09 | 🟠 P1 | FAQ đủ 8 câu hỏi bắt buộc | Đếm số FAQ items | ≥ 8 Q&A, đúng nhóm đối tượng | | |
| TC-C10 | 🟠 P1 | Testimonial có ảnh và đầy đủ | Xem S10 | Có ảnh + Tên + Khóa + Nơi làm việc | | |
| TC-C11 | 🔴 P0 | Hero section đúng tone của nhóm | Đọc H1 + sub-headline + CTA | Phù hợp đối tượng (CQ/SĐH/TXuyên/TXa) | | |
| TC-C12 | 🟡 P2 | Section S7 giảng viên: có ít nhất 2 GV | Xem S7 | Hiển thị ≥ 2 GV có ảnh + thông tin | | |

---

### TP-4.2 NHÓM TC-L: LINKS & NAVIGATION

| TC-ID | Mức | Hành động | Kết quả mong đợi | Pass/Fail |
|-------|-----|-----------|-----------------|----------|
| TC-L01 | 🔴 P0 | Click tất cả internal links | Không có 404, không redirect sai | |
| TC-L02 | 🔴 P0 | Click link đến tuyensinh.daihoclongan.edu.vn | Trang mở đúng | |
| TC-L03 | 🔴 P0 | Click link đến form xét tuyển | Mở được, đúng trang | |
| TC-L04 | 🟠 P1 | Click link Google Drive (đề cương) | File mở được, không lỗi permissions | |
| TC-L05 | 🔴 P0 | Breadcrumb links hoạt động | Click từng cấp → đúng trang | |
| TC-L06 | 🟠 P1 | Navigation hub → ngành | Click từ hub page → ngành con đúng | |
| TC-L07 | 🟠 P1 | Cross-group link (CQ → SĐH cùng ngành) | Link "Xem thêm hệ khác" hoạt động | |
| TC-L08 | 🔴 P0 | Hotline click-to-call | `tel:0917241544` quay số trên mobile | |
| TC-L09 | 🟠 P1 | Facebook link | Mở đúng fanpage DLA | |
| TC-L10 | 🟡 P2 | Email link | `mailto:` mở email client | |
| TC-L11 | 🟡 P2 | Anchor links trong nav (Học phí, Học bổng...) | Smooth scroll đúng section | |
| TC-L12 | 🟢 P3 | rel="noopener" trên external links | Tất cả links ra ngoài có thuộc tính | |

---

### TP-4.3 NHÓM TC-U: UI/UX & INTERACTIONS

| TC-ID | Mức | Test Case | Steps | Kết quả mong đợi | Pass/Fail |
|-------|-----|-----------|-------|-----------------|----------|
| TC-U01 | 🔴 P0 | Hero CTA above fold | Mở trang, không scroll | Button CTA chính visible, không bị che | |
| TC-U02 | 🔴 P0 | Sticky CTA bar mobile | Scroll xuống 300px trên 375px | Bar xuất hiện ở đáy, không che nội dung | |
| TC-U03 | 🟠 P1 | Sticky CTA bar desktop | Scroll xuống 300px trên 1440px | Floating button hoặc sidebar xuất hiện | |
| TC-U04 | 🟠 P1 | FAQ accordion expand | Click FAQ item đang đóng | Mở ra với animation, nội dung hiện ra | |
| TC-U05 | 🟠 P1 | FAQ accordion collapse | Click FAQ item đang mở | Đóng lại mượt mà | |
| TC-U06 | 🟠 P1 | FAQ chỉ mở 1 item cùng lúc | Mở item 1, click item 2 | Item 1 đóng, item 2 mở | |
| TC-U07 | 🟠 P1 | Testimonial slider next | Click nút next (→) | Chuyển sang testimonial tiếp theo | |
| TC-U08 | 🟠 P1 | Testimonial slider prev | Click nút prev (←) | Quay lại testimonial trước | |
| TC-U09 | 🟠 P1 | Stats counter animation | Scroll đến S9 | Counter đếm từ 0 lên đúng số | |
| TC-U10 | 🟡 P2 | Gallery ảnh lightbox | Click ảnh trong S8 | Mở lightbox, có nút đóng & điều hướng | |
| TC-U11 | 🟠 P1 | Mobile hamburger menu | Tap icon menu trên mobile | Menu mở/đóng, links hoạt động | |
| TC-U12 | 🟡 P2 | Hover effects buttons | Hover vào CTA button | Màu/shadow thay đổi rõ ràng | |
| TC-U13 | 🔴 P0 | Nhóm 3: Tab 3 hình thức | Click VLVH / Liên thông / VB2 tab | Content thay đổi đúng theo tab | |
| TC-U14 | 🔴 P0 | Nhóm 4: Link demo E-learning | Click "Xem Demo" | Mở elearning.dla.edu.vn | |

---

### TP-4.4 NHÓM TC-F: FORM (QUAN TRỌNG NHẤT CHO CONVERSION)

| TC-ID | Mức | Test Case | Input | Kết quả mong đợi | Pass/Fail |
|-------|-----|-----------|-------|-----------------|----------|
| TC-F01 | 🔴 P0 | Submit form thiếu Tên | Bỏ trống ô Họ Tên, submit | Error: "Vui lòng nhập họ và tên" | |
| TC-F02 | 🔴 P0 | Submit form thiếu SĐT | Bỏ trống SĐT, submit | Error: "Vui lòng nhập số điện thoại" | |
| TC-F03 | 🔴 P0 | SĐT sai định dạng | Nhập "abc123", submit | Error: "Số điện thoại không hợp lệ" | |
| TC-F04 | 🔴 P0 | SĐT thiếu số | Nhập "090", submit | Error: "Số điện thoại phải đủ 10 số" | |
| TC-F05 | 🔴 P0 | Form submit hợp lệ | Điền đủ * fields, submit | Success message hiển thị, không reload lạ | |
| TC-F06 | 🔴 P0 | Dữ liệu được nhận | Submit form, kiểm tra email/sheet | Nhận đủ thông tin người dùng | |
| TC-F07 | 🟠 P1 | Email sai định dạng | Nhập "abc@", submit | Error: "Email không hợp lệ" | |
| TC-F08 | 🟠 P1 | Dropdown ngành quan tâm | Kiểm tra tất cả options | Đủ 9 ngành + tùy chọn "Chưa xác định" | |
| TC-F09 | 🟠 P1 | Dropdown tỉnh/thành phố | Kiểm tra list | Đủ 63 tỉnh/thành Việt Nam | |
| TC-F10 | 🟠 P1 | Form nhóm 1: dropdown "Bạn là" | Kiểm tra options | Có "Học sinh" và "Phụ huynh" | |
| TC-F11 | 🟠 P1 | Form nhóm 2: field vị trí công việc | Nhập vị trí, submit | Field được lưu trong data nhận | |
| TC-F12 | 🟠 P1 | Form nhóm 3: dropdown hình thức | Kiểm tra options | Có VLVH / Liên thông / VB2 / Khác | |
| TC-F13 | 🟠 P1 | Form nhóm 4: field tỉnh sinh sống | Chọn tỉnh, submit | Lưu đúng trong data | |
| TC-F14 | 🟡 P2 | Double submit prevention | Click submit 2 lần nhanh | Chỉ submit 1 lần, button disabled sau click | |
| TC-F15 | 🟡 P2 | Form reset sau submit | Sau success, xem form | Các trường trống hoặc success state | |
| TC-F16 | 🟡 P2 | XSS prevention | Nhập `<script>alert(1)</script>` vào Tên | Không execute script | |
| TC-F17 | 🟡 P2 | UTM params trong form data | Mở URL ?utm_source=fb&utm_medium=cpc, submit | UTM parameters ghi vào data | |

---

### TP-4.5 NHÓM TC-S: SEO

| TC-ID | Mức | Test Case | Tool | Kết quả mong đợi | Pass/Fail |
|-------|-----|-----------|------|-----------------|----------|
| TC-S01 | 🔴 P0 | Title tag unique toàn site | Crawl tool / View source | Không có 2 trang nào giống title | |
| TC-S02 | 🔴 P0 | Title ≤ 60 ký tự | View source | Đếm ký tự, ≤ 60 hoặc ≤ 580px | |
| TC-S03 | 🔴 P0 | Title chứa tên ngành + hệ + trường | View source | Format chuẩn đã định nghĩa | |
| TC-S04 | 🔴 P0 | Meta description unique | Crawl tool | Không có 2 trang nào giống | |
| TC-S05 | 🟠 P1 | Meta description 150-160 ký tự | View source | Đếm ký tự, trong khoảng | |
| TC-S06 | 🔴 P0 | Đúng 1 H1 mỗi trang | DevTools: `document.querySelectorAll('h1').length` | Trả về 1 | |
| TC-S07 | 🟠 P1 | Heading hierarchy H1→H2→H3 | HeadingsMap extension hoặc DevTools | Không bỏ cấp | |
| TC-S08 | 🟠 P1 | Tất cả `<img>` có alt | DevTools: `document.querySelectorAll('img:not([alt])').length` | Trả về 0 | |
| TC-S09 | 🔴 P0 | URL slug chuẩn | Xem URL bar | Chữ thường, không dấu, dùng `-` | |
| TC-S10 | 🔴 P0 | Canonical URL tồn tại | View source: `<link rel="canonical">` | Trỏ đúng URL trang | |
| TC-S11 | 🟠 P1 | Open Graph tags đầy đủ | View source / Facebook Debugger | og:title, og:description, og:image, og:url | |
| TC-S12 | 🟠 P1 | Schema JSON-LD hợp lệ | Google Rich Results Test | EducationalOccupationalProgram schema valid | |
| TC-S13 | 🟠 P1 | `<html lang="vi">` | View source | lang attribute = "vi" | |
| TC-S14 | 🟡 P2 | Sitemap.xml cập nhật | Kiểm tra sitemap.xml | Tất cả 36+ URL xuất hiện | |
| TC-S15 | 🟡 P2 | robots.txt cho phép crawl | Kiểm tra robots.txt | Không block path /dai-hoc-chinh-quy/ ... | |
| TC-S16 | 🟡 P2 | Từ khóa ngành trong body | Ctrl+F tên ngành | Xuất hiện ≥ 5 lần, tự nhiên | |
| TC-S17 | 🟢 P3 | Image filenames descriptive | Xem Network tab | Không dùng img001.jpg, dùng ke-toan-sv.jpg | |

---

### TP-4.6 NHÓM TC-P: PERFORMANCE

| TC-ID | Mức | Test Case | Tool | Ngưỡng Pass |
|-------|-----|-----------|------|------------|
| TC-P01 | 🔴 P0 | PageSpeed Score Mobile | PageSpeed Insights | ≥ 70 |
| TC-P02 | 🟠 P1 | PageSpeed Score Desktop | PageSpeed Insights | ≥ 85 |
| TC-P03 | 🔴 P0 | LCP (Largest Contentful Paint) | PageSpeed / Lighthouse | < 2.5 giây |
| TC-P04 | 🟠 P1 | CLS (Cumulative Layout Shift) | PageSpeed | < 0.1 |
| TC-P05 | 🟠 P1 | FID / INP (Input Delay) | PageSpeed | < 100ms |
| TC-P06 | 🟠 P1 | TTFB (Time To First Byte) | Chrome DevTools | < 800ms |
| TC-P07 | 🟠 P1 | Kích thước ảnh tối ưu | DevTools Network | Không có ảnh đơn lẻ > 500KB |
| TC-P08 | 🟠 P1 | Tổng dung lượng trang | DevTools Network | < 3MB transfer |
| TC-P09 | 🟡 P2 | Lazy loading ảnh | Network tab + scroll | Ảnh ngoài viewport không load ngay |
| TC-P10 | 🟡 P2 | Font loading không block | Lighthouse | font-display: swap áp dụng |
| TC-P11 | 🟡 P2 | CSS/JS minified | View source | Files production được minify |
| TC-P12 | 🟢 P3 | Gzip/Brotli compression | DevTools Headers | Content-Encoding: gzip (hoặc br) |

**Tool sử dụng:** [PageSpeed Insights](https://pagespeed.web.dev/) | Chrome DevTools | [Lighthouse](https://chrome.google.com/webstore/detail/lighthouse)

---

### TP-4.7 NHÓM TC-R: RESPONSIVE & CROSS-BROWSER

**Điểm kiểm tra tại mỗi breakpoint:**

| Điểm kiểm tra | 375px | 768px | 1024px | 1440px |
|--------------|-------|-------|--------|--------|
| Hero không bị crop | ✓ | ✓ | ✓ | ✓ |
| CTA button đủ lớn (≥44px height) | ✓ | ✓ | ✓ | ✓ |
| Navigation thích hợp (hamburger/full) | hamburger | hamburger | full | full |
| Form không tràn màn hình | ✓ | ✓ | ✓ | ✓ |
| Grid ngành liên quan | 1 col | 2 col | 3 col | 4 col |
| Stats section | 1 col | 2 col | 4 col | 4 col |
| Testimonial | 1 slide | 1-2 | 2 | 3 |

| TC-ID | Mức | Trình duyệt / Thiết bị | Viewport | Điểm kiểm tra chính |
|-------|-----|----------------------|---------|--------------------| 
| TC-R01 | 🔴 P0 | Chrome Android | 360px | Sticky CTA, touch targets, form |
| TC-R02 | 🔴 P0 | Safari iOS | 390px | Input zoom (font-size≥16px), safe area |
| TC-R03 | 🔴 P0 | Chrome Desktop | 1440px | Full layout, hover states |
| TC-R04 | 🟠 P1 | Firefox Desktop | 1440px | Fonts, flexbox, animations |
| TC-R05 | 🟠 P1 | Safari macOS | 1440px | CSS variables, backdrop-filter |
| TC-R06 | 🟠 P1 | Chrome iPad | 820px | 2-col layout, nav bar |
| TC-R07 | 🔴 P0 | Chrome (iPhone SE) | 375px | Layout không vỡ, text readable |
| TC-R08 | 🟡 P2 | Edge Desktop | 1440px | Compatibility check |
| TC-R09 | 🟡 P2 | Chrome Desktop | 1920px | Max-width container centered |
| TC-R10 | 🟢 P3 | Chrome Desktop | 2560px | Không bị stretch vô hạn |

---

### TP-4.8 NHÓM TC-V: CONVERSION TRACKING (GA4)

| TC-ID | Mức | Event cần track | Trigger | Expected GA4 Event |
|-------|-----|----------------|---------|-------------------|
| TC-V01 | 🔴 P0 | Page View | Mở bất kỳ trang | `page_view` với `page_location`, `nganh`, `he_dao_tao` |
| TC-V02 | 🔴 P0 | Click CTA Hero | Click button đăng ký ở S1 | `cta_click` + `section: hero` + `label: register` |
| TC-V03 | 🔴 P0 | Form Submit | Submit form tư vấn | `form_submit` + `nganh` + `he` + `source_group` |
| TC-V04 | 🟠 P1 | Click Hotline | Click số điện thoại | `phone_click` + `phone_number: 0917241544` |
| TC-V05 | 🟠 P1 | Scroll Depth | Scroll 25/50/75/100% | `scroll` event với `percent_scrolled` |
| TC-V06 | 🟠 P1 | CTA Sticky bar click | Click CTA ở sticky bar mobile | `cta_click` + `section: sticky_bar` |
| TC-V07 | 🟡 P2 | FAQ expand | Click mở FAQ item | `faq_expand` + `question_index` |
| TC-V08 | 🟡 P2 | Facebook click | Click link Facebook | `social_click` + `platform: facebook` |
| TC-V09 | 🟡 P2 | Download đề cương | Click "Tải đề cương" | `file_download` + `file_name` |
| TC-V10 | 🟡 P2 | Testimonial slide | Click next/prev testimonial | `testimonial_slide` + `direction` |
| TC-V11 | 🟡 P2 | UTM preserved | Session với UTM params | UTM được ghi nhận trong GA4 acquisition |
| TC-V12 | 🟢 P3 | Demo e-learning click | Click "Xem demo" (Nhóm 4) | `elearning_demo_click` |

**Hướng dẫn verify GA4 events:**
1. Mở GA4 → Reports → Realtime
2. Thực hiện action trên trang staging
3. Confirm event xuất hiện trong vòng 30 giây

---

### TP-4.9 NHÓM TC-A: ACCESSIBILITY

| TC-ID | Mức | Test Case | Tool | Kết quả mong đợi |
|-------|-----|-----------|------|-----------------|
| TC-A01 | 🟠 P1 | Color contrast text thường | WAVE / axe | Ratio ≥ 4.5:1 |
| TC-A02 | 🟠 P1 | Color contrast text lớn/headings | WAVE / axe | Ratio ≥ 3:1 |
| TC-A03 | 🟠 P1 | Keyboard navigation | Tab key | Tất cả elements có focus visible |
| TC-A04 | 🟠 P1 | Skip to main content link | Tab lần đầu | Link ẩn xuất hiện khi focus |
| TC-A05 | 🟠 P1 | Form fields có label | axe / Inspect | Mỗi input có `<label for="">` | |
| TC-A06 | 🟡 P2 | Ảnh decorative có alt="" | axe | Ảnh không có nội dung có alt rỗng | |
| TC-A07 | 🟡 P2 | Lang attribute | View source | `<html lang="vi">` | |
| TC-A08 | 🟡 P2 | Button có accessible name | axe | Không có `<button>` trống | |
| TC-A09 | 🟢 P3 | Reduced motion | `prefers-reduced-motion` CSS | Animation tắt khi user chọn | |

---

## TP-PHẦN 5: KỊCH BẢN NGƯỜI DÙNG (USER JOURNEYS)

### UJ-01: Học sinh THPT — Nhóm 1 (ĐH Chính Quy)

```
Bối cảnh: Nguyễn Lan Anh, 18 tuổi, học sinh lớp 12, tìm hiểu ngành Luật
Thiết bị: Điện thoại Android, Chrome

1. Tìm kiếm Google: "học luật kinh tế long an 2026"
2. Click vào kết quả trang CQ/luat-kinh-te/
3. Đọc Hero section → thấy "85% có việc làm" → muốn biết thêm
4. Scroll xuống S4 (Cơ hội nghề nghiệp) → ảnh hưởng tích cực
5. Scroll đến S5 (Xét tuyển) → kiểm tra tổ hợp C00 — phù hợp
6. Scroll đến S6 (Học phí) → lo lắng vì xem số tiền
7. Thấy S6 có bảng học bổng → an tâm hơn
8. Scroll đến FAQ → đọc câu "Điểm chuẩn tối thiểu?"
9. Click sticky CTA "Đăng Ký Xét Tuyển"
```

**TC tương ứng cần pass:** TC-U01, TC-U02, TC-L08, TC-F05, TC-F10, TC-R01, TC-V01, TC-V02, TC-V03

---

### UJ-02: Phụ huynh — Nhóm 1 (ĐH Chính Quy)

```
Bối cảnh: Trần Văn Minh, 45 tuổi, phụ huynh, tìm trường cho con
Thiết bị: Laptop, Chrome

1. Con giới thiệu link, mở trên laptop
2. Đọc Hero → tìm section dành cho phụ huynh
3. Kéo xuống S6 (Học phí & Học bổng) → xem chi tiết từng khoản
4. Tìm kiếm "trường có kiểm định không" → thấy S9 stats + logo kiểm định
5. Đọc testimonial S10 → tìm phụ huynh đã cho con học
6. Click "Nhận Tư Vấn Học Phí"
7. Điền form: chọn "Phụ huynh" → nhập SĐT
```

**TC tương ứng cần pass:** TC-C04, TC-C11, TC-F10, TC-R03, TC-V03

---

### UJ-03: Người đi làm — Nhóm 2 (Sau Đại Học)

```
Bối cảnh: Lê Thị Mai, 32 tuổi, kế toán trưởng, muốn học ThS QTKD
Thiết bị: iPhone 14, Safari

1. Tìm kiếm: "học thạc sĩ quản trị kinh doanh long an cuối tuần"
2. Vào trang /sau-dai-hoc/quan-tri-kinh-doanh/
3. Đọc Hero: "Học cuối tuần – Không gián đoạn công việc" → quan tâm
4. Click anchor "Lịch học" → xem S3 lịch học cụ thể
5. Xem S6 học phí → tính phân kỳ thanh toán
6. Đọc S7 giảng viên → kiểm tra kinh nghiệm thực tiễn
7. Đọc testimonial S10 → tìm người có hoàn cảnh tương tự
8. Click "Đăng Ký Tư Vấn Chương Trình Thạc Sĩ"
9. Điền form: nhập vị trí "Kế toán trưởng"
```

**TC tương ứng cần pass:** TC-SĐH01, TC-SĐH02, TC-SĐH03, TC-SĐH04, TC-F11, TC-R02

---

### UJ-04: Người liên thông — Nhóm 3 (Thường Xuyên)

```
Bối cảnh: Nguyễn Hùng, 26 tuổi, CĐ Kế toán, đang đi làm, muốn liên thông ĐH
Thiết bị: Samsung Galaxy, Chrome

1. Tìm kiếm: "liên thông đại học kế toán long an"
2. Vào trang /dao-tao-thuong-xuyen/
3. Thấy 3 tab → click "Liên thông"
4. Xem bảng so sánh: liên thông học thêm 1.5 năm
5. Hỏi: "Tôi được miễn môn gì?" → click CTA "Được Miễn Môn Gì? Hỏi Ngay"
6. Xem lịch học mẫu → tối thứ 2,4,6 + thứ 7 sáng
7. Điền form: chọn "Liên thông" + trình độ "Cao đẳng"
```

**TC tương ứng cần pass:** TC-U13, TC-TX01, TC-TX02, TC-TX03, TC-TX04, TC-TX05, TC-F12

---

### UJ-05: Người học từ xa — Nhóm 4 (Từ Xa)

```
Bối cảnh: Phạm Văn Đức, 35 tuổi, ở Cà Mau, muốn học ĐH từ xa cho tiện
Thiết bị: Điện thoại Android, 4G

1. Tìm kiếm: "học đại học online bằng thật long an"
2. Vào trang /dao-tao-tu-xa/ke-toan/
3. Câu hỏi đầu tiên: "Bằng có thật không?" → thấy S2 trả lời ngay
4. Tìm "Thi cử thế nào?" → xem FAQ TC-TXA03
5. Hỏi "Có cần lên trường không?" → thấy "Chỉ thi cuối kỳ, 1-2 lần/năm"
6. Click "Xem Demo Nền Tảng E-Learning"
7. Quay lại → điền form: chọn tỉnh "Cà Mau" + thiết bị "Điện thoại"
```

**TC tương ứng cần pass:** TC-TXA01, TC-TXA02, TC-TXA03, TC-TXA04, TC-TXA05, TC-F13, TC-P01 (4G throttle)

---

## TP-PHẦN 6: REGRESSION TEST MATRIX

Mỗi lần có thay đổi code, chạy lại các TC sau (smoke test):

| # | TC-ID | Mô tả | Nhóm |
|---|-------|-------|------|
| 1 | TC-C08 | Không có placeholder text | Tất cả |
| 2 | TC-L01 | Không có broken links | Tất cả |
| 3 | TC-L08 | Hotline click-to-call | Tất cả |
| 4 | TC-U01 | Hero CTA above fold | Tất cả |
| 5 | TC-U02 | Sticky bar mobile | Tất cả |
| 6 | TC-F05 | Form submit thành công | Tất cả |
| 7 | TC-F06 | Data được nhận | Tất cả |
| 8 | TC-S01 | Title unique | Tất cả |
| 9 | TC-S06 | Đúng 1 H1 | Tất cả |
| 10 | TC-V01 | GA4 pageview track | Tất cả |
| 11 | TC-V03 | GA4 form submit track | Tất cả |
| 12 | TC-R01 | Chrome Android 360px | Tất cả |
| 13 | TC-R07 | Chrome 375px | Tất cả |
| 14 | TC-U13 | Tab 3 hình thức | Nhóm 3 |
| 15 | TC-TXA01 | Câu hỏi bằng hợp lệ trả lời S2 | Nhóm 4 |

---

## TP-PHẦN 7: BUG TRACKING & REPORTING

### 7.1 Template Báo Cáo Lỗi

```
BUG-[Số thứ tự]
─────────────────────────────────
Tiêu đề:     [Mô tả ngắn gọn lỗi]
TC-ID:        [TC-F05]
Mức độ:       [P0 / P1 / P2 / P3]
Nhóm/Trang:   [CQ / SĐH / TXuyên / TXa] – [Tên ngành]
Môi trường:   [Staging / Production]
Trình duyệt:  [Chrome 124 / Safari 17 / ...]
Thiết bị:     [iPhone 14 / Desktop Windows]

Mô tả lỗi:
[Mô tả chi tiết điều gì xảy ra]

Bước tái hiện:
1. Mở trang ...
2. Thực hiện ...
3. Kết quả thực tế: ...

Kết quả mong đợi:
[Điều gì lẽ ra phải xảy ra]

Ảnh chụp màn hình:
[Attach here]

Người báo cáo:  [Tên]
Ngày báo cáo:   [DD/MM/YYYY]
Assignee:       [Dev / Designer / Content]
Status:         [New / In Progress / Fixed / Closed]
```

### 7.2 Ngưỡng Go/No-Go Deploy Production

| Điều kiện | Ngưỡng | Go/Stop |
|----------|--------|---------|
| Lỗi P0 còn mở | = 0 | ✅ Go nếu 0 |
| Lỗi P1 còn mở | ≤ 3 | ✅ Go nếu ≤ 3 |
| Lỗi P2 còn mở | ≤ 10 | ✅ Go nếu ≤ 10 |
| PageSpeed Mobile | ≥ 70 | ✅ Go nếu đạt |
| Form submit hoạt động | Pass TC-F05, F06 | ✅ Go nếu PASS |
| GA4 tracking | Pass TC-V01, V03 | ✅ Go nếu PASS |
| Stakeholder sign-off | Phòng TS đã duyệt | ✅ Go nếu có |

### 7.3 Quy Trình Xử Lý Lỗi P0

```
Phát hiện P0
    ↓
Notify ngay Dev + Lead (Slack/Zalo)
    ↓
Dev reproduce trong 30 phút
    ↓
Fix trong 4 giờ
    ↓
Verify fix trên staging
    ↓
Re-run test case liên quan
    ↓
Close bug + ghi note nguyên nhân
    ↓
Update regression test nếu cần
```

---

## TP-PHẦN 8: LỊCH KIỂM THỬ TỔNG THỂ

| Giai đoạn | Hành động | Người thực hiện | Tuần |
|-----------|----------|----------------|------|
| Build CQ Luật KT | Cycle 1 (Dev Review) | Developer | 5-6 |
| Build CQ Luật KT | Cycle 2 (QA Full) | QA/Content | 6 |
| Build SĐH QTKD | Cycle 1+2 | Dev + QA | 6-7 |
| Build TXuyên + TXa | Cycle 1+2 | Dev + QA | 7-8 |
| 4 templates xong | Cycle 3 UAT tất cả | Phòng TS + BGH | 8 |
| Nhân bản CQ Đợt 1 | Cycle 1+2 | Dev + QA | 8-9 |
| Nhân bản CQ Đợt 2 | Cycle 1+2 | Dev + QA | 9-10 |
| Nhân bản tất cả nhóm | Cycle 1+2 | Dev + QA | 10-11 |
| Trước production | Cycle 4 Regression | Dev + QA | 12-13 |
| Production deploy | Theo dõi | Dev + Content | 13 |
| 7 ngày sau launch | Cycle 5 Post-Launch | Dev + Content | 13-14 |

---

*Test Plan này là một phần của Implementation Plan v2.0*
*Cập nhật: 22/04/2026 | Phiên bản Test Plan: 1.0*


